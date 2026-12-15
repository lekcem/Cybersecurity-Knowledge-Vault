# Note 1: [[INFO 3612 Master Index]]

# #course/index #cybersecurity/master

## Course Overview
**INFO 3612: Cybersecurity Operations and Incident Management** covers defensive operations (SOC, SIEM, system hardening, cloud security, digital forensics) and ethical security evaluations (reconnaissance, active scanning, vulnerability management, security reporting).

## Core Knowledge Domains (Graph Hubs)
- [[Domain 1 - SOC Ops & Threat Intelligence]]
- [[Domain 2 - Reconnaissance & Active Scanning]]
- [[Domain 3 - Vulnerability Assessment & Security Reporting]]
- [[Domain 4 - System Hardening & Access Control]]
- [[Domain 5 - Cloud Security & Incident Forensics]]

## Curriculum Mapping (Weeks & Labs)
- **Week 1**: [[Week 1 - Security Operations Foundations]] | **Lab 1**: [[Lab 1 - SOC Tiered Operations]]
- **Week 2**: [[Week 2 - Threat Intelligence & SIEM]] | **Lab 2**: [[Lab 2 - Wazuh SIEM Deployment]]
- **Week 3**: [[Week 3 - Penetration Testing Foundations]] | **Lab 3**: [[Lab 3 - Passive OSINT & Reconnaissance]]
- **Week 4**: [[Week 4 - Active Scanning & Nmap]] | **Lab 4**: [[Lab 4 - Advanced Nmap Scanning]] | **Lab 5**: [[Lab 5 - Banner Grabbing & Scripting]]
- **Week 5**: [[Week 5 - Vulnerability Management & CVSS]] | **Lab 6**: [[Lab 6 - Vulnerability Assessment & Frameworks]]
- **Week 6**: [[Week 6 - Security Assessment & Reporting]] | **Lab 7**: [[Lab 7 - Post-Assessment Procedures & Payloads]]
- **Week 7**: [[Week 7 - System Hardening & Defense]] | **Lab 8**: [[Lab 8 - Host Hardening & Firewalling]]
- **Week 8**: [[Week 8 - Cloud Security Fundamentals]] | **Lab 9**: [[Lab 9 - Windows Access Control & MIC]]
- **Week 10**: [[Week 10 - Incident Response & Digital Forensics]] | **Lab 10**: [[Lab 10 - Network Forensics & PCAP Analysis]]
- **Special Topic**: [[Search Engine Dorking]]

---

# Note 2: [[Domain 1 - SOC Ops & Threat Intelligence]]

# #domain/soc #cybersecurity/threat-intel

## Overview
Focuses on Security Operations Center (SOC) structure, tiered incident triage, threat intelligence metrics, and enterprise SIEM log correlation using Wazuh.

## Connected Nodes
- [[Week 1 - Security Operations Foundations]]
- [[Week 2 - Threat Intelligence & SIEM]]
- [[Lab 1 - SOC Tiered Operations]]
- [[Lab 2 - Wazuh SIEM Deployment]]
- [[SOC Tiers]]
- [[Threat Intelligence Levels]]
- [[Wazuh Architecture]]
- [[Threat Frameworks]]

---

# Note 3: [[Domain 2 - Reconnaissance & Active Scanning]]

# #domain/recon #cybersecurity/scanning

## Overview
Covers information gathering across passive open-source intelligence (OSINT), search engine dorking, active network scanning, service version detection, and banner grabbing.

## Connected Nodes
- [[Week 3 - Penetration Testing Foundations]]
- [[Week 4 - Active Scanning & Nmap]]
- [[Lab 3 - Passive OSINT & Reconnaissance]]
- [[Lab 4 - Advanced Nmap Scanning]]
- [[Lab 5 - Banner Grabbing & Scripting]]
- [[Search Engine Dorking]]
- [[Pentesting 5 Phases]]
- [[Legal Authorization & Scope]]
- [[Nmap Command Suite]]
- [[Banner Grabbing Techniques]]

---

# Note 4: [[Domain 3 - Vulnerability Assessment & Security Reporting]]

# #domain/vulnerability #cybersecurity/pentesting

## Overview
Covers contextual vulnerability scoring using CVSS v3.x, searching local vulnerability databases, executing assessment modules against target virtual environments, post-assessment verification, and security reporting.

## Connected Nodes
- [[Week 5 - Vulnerability Management & CVSS]]
- [[Week 6 - Security Assessment & Reporting]]
- [[Lab 6 - Vulnerability Assessment & Frameworks]]
- [[Lab 7 - Post-Assessment Procedures & Payloads]]
- [[CVSS v3.x Metric Framework]]
- [[Searchsploit Workflow]]
- [[Metasploit Framework]]
- [[Post-Assessment Verification]]
- [[Security Reporting Standards]]

---

# Note 5: [[Domain 4 - System Hardening & Access Control]]

# #domain/hardening #cybersecurity/defense

## Overview
Covers defensive server locking, reducing attack surfaces, configuring default-deny host firewalls, auditing privileges, and Windows access control models (DACLs & MIC).

## Connected Nodes
- [[Week 7 - System Hardening & Defense]]
- [[Lab 8 - Host Hardening & Firewalling]]
- [[Lab 9 - Windows Access Control & MIC]]
- [[Attack Surface Reduction]]
- [[Host Firewall Configuration]]
- [[Discretionary Access Control Lists (DACLs)]]
- [[Mandatory Integrity Control (MIC)]]
- [[The No Write Up Rule]]

---

# Note 6: [[Domain 5 - Cloud Security & Incident Forensics]]

# #domain/forensics #cybersecurity/cloud-ir

## Overview
Explores cloud architecture boundaries under shared responsibility, incident response containment lifecycles, memory volatility order, evidence integrity hashing, and network packet analysis.

## Connected Nodes
- [[Week 8 - Cloud Security Fundamentals]]
- [[Week 10 - Incident Response & Digital Forensics]]
- [[Lab 10 - Network Forensics & PCAP Analysis]]
- [[Shared Responsibility Model]]
- [[Incident Response Lifecycle]]
- [[Order of Volatility]]
- [[Cryptographic Evidence Hashing]]
- [[Network Traffic Analysis with tcpdump & Wireshark]]
