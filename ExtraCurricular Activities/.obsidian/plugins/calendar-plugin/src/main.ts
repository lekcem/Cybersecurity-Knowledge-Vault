import { Plugin, App, TFile, Notice, WorkspaceLeaf, ItemView } from 'obsidian';
import { DEFAULT_SETTINGS, CalendarSettings, CalendarSettingTab } from './settings';

// View type constant
export const CALENDAR_VIEW_TYPE = 'calendar-tab-view';

// Calendar View Class
class CalendarTabView extends ItemView {
	private currentDate: Date;
	private selectedDate: Date | null = null;
	private events: Map<string, CalendarEvent[]> = new Map();
	private showAddEventForm: boolean = false;
	private plugin: CalendarPlugin;

	constructor(leaf: WorkspaceLeaf, plugin: CalendarPlugin) {
		super(leaf);
		this.plugin = plugin;
		this.currentDate = new Date();
		void this.loadEvents();
	}

	getViewType(): string {
		return CALENDAR_VIEW_TYPE;
	}

	getDisplayText(): string {
		return 'Calendar';
	}

	getIcon(): string {
		return 'calendar';
	}

	async onOpen() {
		void this.loadEvents();
	}

	async onClose() {
		// Clean up
	}

	async loadEvents(): Promise<void> {
		const calendarFile = this.app.vault.getAbstractFileByPath('calendar.md');
		
		if (!calendarFile || !(calendarFile instanceof TFile)) {
			await this.app.vault.create('calendar.md', '# Calendar Events\n\nAdd events below using format:\n`- YYYY-MM-DD: Event description`\n\n');
			this.events.clear();
			this.render();
			return;
		}

		const content = await this.app.vault.read(calendarFile);
		const lines = content.split('\n');
		
		this.events.clear();
		
		for (const line of lines) {
			const match = line.match(/^-\s*(\d{4}-\d{2}-\d{2}):?\s*(✅\s*)?(.+)$/);
			if (match) {
				const date = match[1];
				const completed = !!match[2];
				let description = match[3];
				
				if (date && description) {
					if (!this.events.has(date)) {
						this.events.set(date, []);
					}
					const eventsForDate = this.events.get(date);
					if (eventsForDate) {
						eventsForDate.push({
							description: description,
							date: date,
							completed: completed
						});
					}
				}
			}
		}
		
		this.render();
	}

	async saveEvent(date: string, description: string): Promise<void> {
		const calendarFile = this.app.vault.getAbstractFileByPath('calendar.md');
		if (!calendarFile || !(calendarFile instanceof TFile)) return;
		
		let content = await this.app.vault.read(calendarFile);
		const newEventLine = `- ${date}: ${description}`;
		
		if (!content.includes(newEventLine)) {
			const lines = content.split('\n');
			let insertIndex = lines.length;
			
			for (let i = 0; i < lines.length; i++) {
				const currentLine = lines[i];
				if (currentLine) {
					const lineMatch = currentLine.match(/^-\s*(\d{4}-\d{2}-\d{2})/);
					if (lineMatch && lineMatch[1] && lineMatch[1] > date) {
						insertIndex = i;
						break;
					}
				}
			}
			
			lines.splice(insertIndex, 0, newEventLine);
			content = lines.join('\n');
			
			await this.app.vault.modify(calendarFile, content);
			await this.loadEvents();
			new Notice(`Added event: ${description}`);
		} else {
			new Notice('Event already exists!');
		}
	}

	async deleteEvent(date: string, eventIndex: number): Promise<void> {
		const calendarFile = this.app.vault.getAbstractFileByPath('calendar.md');
		if (!calendarFile || !(calendarFile instanceof TFile)) return;
		
		const eventsForDate = this.events.get(date);
		if (!eventsForDate || !eventsForDate[eventIndex]) return;
		
		let content = await this.app.vault.read(calendarFile);
		const eventLine = `- ${date}: ${eventsForDate[eventIndex].description}`;
		const completedEventLine = `- ${date}: ✅ ${eventsForDate[eventIndex].description}`;
		
		const lines = content.split('\n');
		const lineIndex = lines.findIndex(line => line === eventLine || line === completedEventLine);
		if (lineIndex !== -1) {
			lines.splice(lineIndex, 1);
			await this.app.vault.modify(calendarFile, lines.join('\n'));
			await this.loadEvents();
			new Notice('Event deleted');
		}
	}

	async updateEventCompletion(date: string, eventIndex: number, completed: boolean): Promise<void> {
		const calendarFile = this.app.vault.getAbstractFileByPath('calendar.md');
		if (!calendarFile || !(calendarFile instanceof TFile)) return;
		
		const eventsForDate = this.events.get(date);
		if (!eventsForDate || !eventsForDate[eventIndex]) return;
		
		const event = eventsForDate[eventIndex];
		let content = await this.app.vault.read(calendarFile);
		const oldLine = event.completed ? `- ${date}: ✅ ${event.description}` : `- ${date}: ${event.description}`;
		const newLine = completed ? `- ${date}: ✅ ${event.description}` : `- ${date}: ${event.description}`;
		
		content = content.replace(oldLine, newLine);
		
		await this.app.vault.modify(calendarFile, content);
		await this.loadEvents();
	}

	renderAddEventForm(dateStr: string): void {
		const { contentEl } = this;
		
		contentEl.empty();
		
		const formDiv = contentEl.createDiv({ cls: 'event-form' });
		
		formDiv.createEl('h4', { text: `Add event for ${dateStr}` });
		
		const descInput = formDiv.createEl('input', {
			cls: 'event-input',
			placeholder: 'Event description...'
		});
		
		const buttonDiv = formDiv.createDiv({ cls: 'event-form-buttons' });
		
		const saveBtn = buttonDiv.createEl('button', { text: 'Save event' });
		saveBtn.addEventListener('click', async () => {
			const description = descInput.value.trim();
			if (description) {
				await this.saveEvent(dateStr, description);
				this.showAddEventForm = false;
				this.render();
			} else {
				new Notice('Please enter an event description');
			}
		});
		
		const cancelBtn = buttonDiv.createEl('button', { text: 'Cancel' });
		cancelBtn.addEventListener('click', () => {
			this.showAddEventForm = false;
			this.render();
		});
	}

	renderEventList(): void {
		const { contentEl } = this;
		
		if (!this.selectedDate) return;
		
		const dateStr = `${this.selectedDate.getFullYear()}-${String(this.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(this.selectedDate.getDate()).padStart(2, '0')}`;
		const events = this.events.get(dateStr) || [];
		
		const eventListDiv = contentEl.createDiv({ cls: 'calendar-event-list' });
		
		eventListDiv.createEl('h3', { text: `Events for ${this.selectedDate.toDateString()}` });
		
		if (events.length === 0) {
			eventListDiv.createEl('p', { text: 'No events for this day', cls: 'no-events' });
		} else {
			const list = eventListDiv.createEl('ul', { cls: 'event-list' });
			events.forEach((event, idx) => {
				const li = list.createEl('li');
				
				const checkbox = li.createEl('input', { type: 'checkbox' });
				checkbox.checked = event.completed;
				checkbox.addEventListener('change', async () => {
					await this.updateEventCompletion(dateStr, idx, checkbox.checked);
				});
				
				li.createSpan({ text: event.description, cls: 'event-text' });
				
				const deleteBtn = li.createEl('button', { text: 'Delete', cls: 'delete-event-btn' });
				deleteBtn.addEventListener('click', async () => {
					await this.deleteEvent(dateStr, idx);
				});
			});
		}
		
		const addEventBtn = eventListDiv.createEl('button', { 
			text: '+ Add event',
			cls: 'add-event-details-btn'
		});
		addEventBtn.addEventListener('click', () => {
			this.renderAddEventForm(dateStr);
		});
	}

	render(): void {
		const { contentEl } = this;
		contentEl.empty();
		contentEl.addClass('calendar-tab-view');

		// Split layout: left side calendar, right side events
		const container = contentEl.createDiv({ cls: 'calendar-split-container' });
		
		// Left side - Calendar
		const calendarSide = container.createDiv({ cls: 'calendar-side' });
		
		// Header
		const header = calendarSide.createDiv({ cls: 'calendar-header' });
		
		const prevBtn = header.createEl('button', { text: '←' });
		prevBtn.addEventListener('click', () => {
			this.currentDate.setMonth(this.currentDate.getMonth() - 1);
			this.render();
		});

		const monthYear = header.createDiv({ cls: 'calendar-month-year' });
		monthYear.setText(this.currentDate.toLocaleString('default', { 
			month: 'long', 
			year: 'numeric' 
		}));

		const nextBtn = header.createEl('button', { text: '→' });
		nextBtn.addEventListener('click', () => {
			this.currentDate.setMonth(this.currentDate.getMonth() + 1);
			this.render();
		});

		const refreshBtn = header.createEl('button', { text: '↻' });
		refreshBtn.addClass('calendar-refresh');
		refreshBtn.addEventListener('click', async () => {
			await this.loadEvents();
			new Notice('Calendar refreshed');
		});

		// Weekday headers
		const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
		const weekdayRow = calendarSide.createDiv({ cls: 'calendar-weekdays' });
		weekdays.forEach(day => {
			weekdayRow.createDiv({ cls: 'calendar-weekday', text: day });
		});

		// Calendar grid
		const year = this.currentDate.getFullYear();
		const month = this.currentDate.getMonth();
		const firstDay = new Date(year, month, 1).getDay();
		const daysInMonth = new Date(year, month + 1, 0).getDate();

		const grid = calendarSide.createDiv({ cls: 'calendar-grid' });
		
		// Empty cells
		for (let i = 0; i < firstDay; i++) {
			grid.createDiv({ cls: 'calendar-day empty' });
		}

		// Days of month
		const today = new Date();
		today.setHours(0, 0, 0, 0);

		for (let d = 1; d <= daysInMonth; d++) {
			const dayDiv = grid.createDiv({ cls: 'calendar-day' });
			const date = new Date(year, month, d);
			const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
			date.setHours(0, 0, 0, 0);
			
			dayDiv.setText(d.toString());
			
			if (date.getTime() === today.getTime()) {
				dayDiv.addClass('today');
			}
			
			if (this.selectedDate && date.getTime() === this.selectedDate.getTime()) {
				dayDiv.addClass('selected');
			}
			
			// Show events for this date
			const events = this.events.get(dateStr);
			if (events && events.length > 0) {
				dayDiv.addClass('has-event');
				const eventIndicator = dayDiv.createDiv({ cls: 'event-indicator' });
				events.forEach((event) => {
					const dot = eventIndicator.createSpan({ 
						cls: `event-dot ${event.completed ? 'completed' : ''}`,
						text: '●'
					});
					dot.setAttribute('title', event.description);
				});
			}
			
			dayDiv.addEventListener('click', () => {
				// Update selected date and re-render
				this.selectedDate = date;
				this.render();
			});
		}

		// Today button
		const todayBtn = calendarSide.createEl('button', { text: 'Today', cls: 'today-button' });
		todayBtn.addEventListener('click', () => {
			this.currentDate = new Date();
			this.selectedDate = this.currentDate;
			this.render();
		});

		// Right side - Events list
		const eventsSide = container.createDiv({ cls: 'events-side' });
		
		if (this.selectedDate) {
			this.renderEventList();
		} else {
			eventsSide.createEl('p', { text: 'Click a date to view events', cls: 'select-date-prompt' });
		}
	}
}

interface CalendarEvent {
	description: string;
	date: string;
	completed: boolean;
}

export default class CalendarPlugin extends Plugin {
	settings!: CalendarSettings;

	async onload() {
		await this.loadSettings();

		// Register the calendar view
		this.registerView(
			CALENDAR_VIEW_TYPE,
			(leaf) => new CalendarTabView(leaf, this)
		);

		// Add ribbon icon to open calendar tab
		this.addRibbonIcon('calendar', 'Open calendar', () => {
			this.activateView();
		});

		// Add command to open calendar tab
		this.addCommand({
			id: 'open-calendar-tab',
			name: 'Open calendar tab',
			callback: () => {
				this.activateView();
			},
		});

		// Add settings tab
		this.addSettingTab(new CalendarSettingTab(this.app, this));
	}
async activateView() {
	const { workspace } = this.app;
	
	let leaf = workspace.getLeavesOfType(CALENDAR_VIEW_TYPE)[0];
	
	if (!leaf) {
		// Create new leaf on the right side
		const rightLeaf = workspace.getRightLeaf(false);
		if (rightLeaf) {
			await rightLeaf.setViewState({
				type: CALENDAR_VIEW_TYPE,
				active: true,
			});
			leaf = rightLeaf;
		}
	}
	
	// Reveal the leaf
	if (leaf) {
		workspace.revealLeaf(leaf);
	}
}

	onunload() {
		// Clean up views
		this.app.workspace.getLeavesOfType(CALENDAR_VIEW_TYPE).forEach(leaf => {
			leaf.detach();
		});
	}

	async loadSettings() {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings() {
		await this.saveData(this.settings);
	}
}