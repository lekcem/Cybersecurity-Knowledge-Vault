

---

# Note 11: [[Week 3 - Penetration Testing Foundations]]

# #week03 #pentest/foundations

## Core Concepts
- **5 Phases of Penetration Testing**:
  1. Reconnaissance (Passive & Active)
  2. Scanning & Enumeration
  3. Exploitation
  4. Post-Exploitation
  5. Reporting
- **Assessment Classifications**:
  - **Black Box**: Zero prior architecture knowledge.
  - **Gray Box**: Partial knowledge (e.g., target IP subnets).
  - **White Box**: Full system knowledge and source code access.
  - **Red Team**: Multi-vector adversarial simulation under stealth constraints.
- **Authorization Documents**: Rules of Engagement (RoE), Scope Definition, Written Client Authorization, Emergency Contacts.

## Linked Nodes
- [[Domain 2 - Reconnaissance & Active Scanning]], [[Lab 3 - Passive OSINT & Reconnaissance]], [[Legal Authorization & Scope]]

---

# Note 12: [[Lab 3 - Passive OSINT & Reconnaissance]]

# #lab03 #osint #recon

## Technical Summary
- **Passive OSINT**: Gathering target intelligence without transmitting direct probe packets to the target network.
- **Primary OSINT Tools**:
  - `theHarvester`: Gathers subdomains, emails, and employee directories (`theharvester -d example.com -b google`).
  - `Wappalyzer`: Web technology and CMS stack identification.
  - `Wayback Machine`: Inspects historical website snapshots for exposed legacy files.

## Linked Nodes
- [[Week 3 - Penetration Testing Foundations]], [[Search Engine Dorking]]
