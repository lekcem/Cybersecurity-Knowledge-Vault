import { App, PluginSettingTab, Setting } from 'obsidian';
import CalendarPlugin from './main';

export interface CalendarSettings {
	showWeekNumbers: boolean;
	firstDayOfWeek: number;
}

export const DEFAULT_SETTINGS: CalendarSettings = {
	showWeekNumbers: false,
	firstDayOfWeek: 0, // 0 = Sunday, 1 = Monday
}

export class CalendarSettingTab extends PluginSettingTab {
	plugin: CalendarPlugin;

	constructor(app: App, plugin: CalendarPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		new Setting(containerEl)
			.setName('First day of week')
			.setDesc('Choose which day starts the week')
			.addDropdown(dropdown => dropdown
				.addOption('0', 'Sunday')
				.addOption('1', 'Monday')
				.setValue(String(this.plugin.settings.firstDayOfWeek))
				.onChange(async (value) => {
					this.plugin.settings.firstDayOfWeek = parseInt(value);
					await this.plugin.saveSettings();
				}));

		new Setting(containerEl)
			.setName('Show week numbers')
			.setDesc('Display week numbers in the calendar')
			.addToggle(toggle => toggle
				.setValue(this.plugin.settings.showWeekNumbers)
				.onChange(async (value) => {
					this.plugin.settings.showWeekNumbers = value;
					await this.plugin.saveSettings();
				}));
	}
}