
---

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

---

# Note 7: [[Week 1 - Security Operations Foundations]]

# #week01 #soc/foundations

## Core Concepts
- **3 Operational Pillars**: Continuous Monitoring, Threat Detection, Coordinated Incident Response.
- **Escalation Thresholds**: Triggers elevating alerts from triage to Tier 2/3 include unauthorized lateral movement, active data exfiltration, and host privilege compromise.
- **Legal Compliance**: Mandatory adherence to privacy regulations and organizational policy during log handling.

## Linked Nodes
- [[Domain 1 - SOC Ops & Threat Intelligence]], [[Lab 1 - SOC Tiered Operations]], [[SOC Tiers]]

---

# Note 8: [[Lab 1 - SOC Tiered Operations]]

# #lab01 #soc/triage

## Technical Summary
- **Tier 1 (Triage Analyst)**: Handles routine low-risk alerts, basic user issues, and standard playbook automation.
- **Tier 2 (Incident Responder)**: Handles active incident containment, administrative credential investigation, system isolation, and threat eradication.
- **Tier 3 (Threat Hunter & Specialist)**: Proactive threat hunting, long-term pattern analysis, advanced forensic telemetry, and IOC creation.

## Linked Nodes
- [[Week 1 - Security Operations Foundations]], [[SOC Tiers]], [[Incident Response Lifecycle]]

---

# Note 9: [[Week 2 - Threat Intelligence & SIEM]]

# #week02 #threat-intel #siem

## Core Concepts
- **Threat Intelligence Hierarchy**:
  - **Strategic**: High-level risk trends for executive leadership.
  - **Operational**: Adversary TTPs (Tactics, Techniques, Procedures) and motivations for SOC managers.
  - **Tactical**: Technical indicators (IP addresses, domain hashes, file signatures) for SOC analysts.
- **Detection Indicators**:
  - **Indicators of Compromise (IOCs)**: Reactive evidence of a past incident (e.g., file hashes, malicious C2 IPs).
  - **Indicators of Attack (IOAs)**: Proactive evidence of an attack in progress (e.g., execution behavior patterns).
- **Threat Frameworks**: Cyber Kill Chain, MITRE ATT&CK matrix, STRIDE threat modeling.

## Linked Nodes
- [[Domain 1 - SOC Ops & Threat Intelligence]], [[Lab 2 - Wazuh SIEM Deployment]], [[Wazuh Architecture]]

---

# Note 10: [[Lab 2 - Wazuh SIEM Deployment]]

# #lab02 #wazuh #siem

## Technical Summary
- **Wazuh Architecture**:
  - **Wazuh Agent**: Endpoint service gathering logs, auditing processes, and monitoring file integrity.
  - **Wazuh Server**: Evaluates incoming logs against active detection rulesets.
  - **Wazuh Indexer**: High-performance search engine indexing security alerts.
  - **Wazuh Dashboard**: Web visual console mapping alerts to MITRE ATT&CK tactics.
- **Installation Syntax**:
  ```bash
  curl -sO https://packages.wazuh.com/4.14/wazuh-install.sh && sudo bash ./wazuh-install.sh -a
  ```

## Linked Nodes
- [[Week 2 - Threat Intelligence & SIEM]], [[Wazuh Architecture]]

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

---

# Note 13: [[Search Engine Dorking]]

# #dorking #osint #google-dorks

## Core Search Operators
- `site:domain.com`: Restricts search results to a specific domain.
- `-site:sub.domain.com`: Excludes specific subdomains.
- `filetype:pdf`: Filters for specific document types (`pdf`, `config`, `log`, `txt`).
- `intitle:"keyword"`: Filters for words in the web page title.
- `inurl:"keyword"`: Searches within the URL path.
- `index of /`: Identifies open server directory listings.

## Practical Examples
- Finding Login Interfaces: `intitle:"login" site:target.edu`
- Finding Sensitive PDF Documents: `site:target.edu filetype:pdf`

## Linked Nodes
- [[Domain 2 - Reconnaissance & Active Scanning]], [[Lab 3 - Passive OSINT & Reconnaissance]]

---

# Note 14: [[Week 4 - Active Scanning & Nmap]]

# #week04 #nmap #scanning

## Core Concepts
- **Active Scanning**: Direct network interaction to uncover active hosts, open listening ports, and software versions.
- **Nmap Timing Templates**:
  - `-T0` (Paranoid) / `-T1` (Sneaky): Evasion mode for IDS/IPS.
  - `-T2` (Polite) / `-T3` (Normal): Standard balanced network scanning.
  - `-T4` (Aggressive) / `-T5` (Insane): High-rate scanning for fast local networks.

## Linked Nodes
- [[Domain 2 - Reconnaissance & Active Scanning]], [[Lab 4 - Advanced Nmap Scanning]], [[Lab 5 - Service Banner Inspection]]

---

# Note 15: [[Lab 4 - Advanced Nmap Scanning]]

# #lab04 #nmap/commands

## Technical Command Reference
- **Ping Sweep Host Discovery**: `nmap -sn 192.168.56.0/24`
- **TCP SYN Stealth Scan**: `sudo nmap -sS 192.168.56.101`
- **UDP Scan**: `sudo nmap -sU -p 53,69,123,161 192.168.56.101` (Returns `open|filtered` when no ICMP response is received due to lack of TCP 3-way handshake).
- **Service Version & OS Fingerprinting**: `sudo nmap -sV -O --osscan-guess 192.168.56.101`
- **NSE Script Enumeration**: `sudo nmap -sC --script=http-enum 192.168.56.101`
- **Exporting All Output Formats**: `sudo nmap -sS -sV -O -oA final-scan 192.168.56.101`

## Linked Nodes
- [[Week 4 - Active Scanning & Nmap]], [[Nmap Command Suite]]

---

# Note 16: [[Lab 5 - Service Banner Inspection]]

# #lab05 #enumeration #service-banners

## Technical Summary
- **Service Banner Inspection**: Interrogating open ports to capture initial service response headers and software version strings.
- **Key Methodologies**:
  - **cURL Headers**: `curl -I http://<target_ip>` or `curl -v http://<target_ip>`
  - **Netcat Connection**: `nc -nv <target_ip> 80`
  - **Python Automation**: Custom network socket inspection scripts.

## Linked Nodes
- [[Week 4 - Active Scanning & Nmap]], [[Lab 4 - Advanced Nmap Scanning]]

---

# Note 17: [[Week 5 - Vulnerability Management & CVSS]]

# #week05 #cvss #vulnerability-management

## Core Concepts
- **Vulnerability Lifecycle**: Identification $\longrightarrow$ Prioritization $\longrightarrow$ Remediation $\longrightarrow$ Verification.
- **CVSS v3.x Metric Weights**:
  - **Attack Vector (AV)**: Network (0.85), Adjacent (0.62), Local (0.55), Physical (0.20).
  - **Attack Complexity (AC)**: Low (0.77), High (0.44).
  - **Privileges Required (PR)**: None (0.85), Low (0.62), High (0.27).
  - **User Interaction (UI)**: None (0.85), Required (0.62).
  - **Impact Metrics**: Confidentiality (C), Integrity (I), Availability (A).
- *CVSS Score Calculation Rule*: Lower complexity (AC:L), Network vector (AV:N), Zero required privileges (PR:N), and No user interaction (UI:N) maximize the Exploitability sub-score.

## Linked Nodes
- [[Domain 3 - Vulnerability Assessment & Security Reporting]], [[Lab 6 - Vulnerability Assessment & Frameworks]], [[CVSS v3.x Metric Framework]]

---

# Note 18: [[Lab 6 - Vulnerability Assessment & Frameworks]]

# #lab06 #vulnerability-assessment

## Technical Command Reference
- **Service & Vulnerability Scan**: `sudo nmap -sV -sC --script vuln -oN scans/vuln_scan.txt <target_ip>`
- **Offline Vulnerability Database Lookup**: `searchsploit vsftpd 2.3.4` or `searchsploit Apache 2.2.8`
- **Metasploit Framework Execution (`msfconsole`)**:
  - Launch: `sudo msfconsole -q`
  - Search modules: `search vsftpd`
  - Configure target parameters: `set RHOSTS <target_ip>` and `set LHOST <attacker_ip>`
  - Execute testing module: `exploit`

## Linked Nodes
- [[Week 5 - Vulnerability Management & CVSS]], [[Week 6 - Security Assessment & Reporting]], [[Metasploit Framework]]

---

# Note 19: [[Week 6 - Security Assessment & Reporting]]

# #week06 #reporting #penetration-testing

## Core Concepts
- **Metasploitable Lab Target**: Intentionally vulnerable Linux VM used for ethical testing practice.
- **Security Report Requirements**: Scope & RoE verification, executive risk summary, CVSS scoring mapping, step-by-step technical evidence, and actionable remediation roadmaps.

## Linked Nodes
- [[Domain 3 - Vulnerability Assessment & Security Reporting]], [[Lab 6 - Vulnerability Assessment & Frameworks]], [[Lab 7 - Post-Assessment Procedures & Payloads]]

---

# Note 20: [[Lab 7 - Post-Assessment Procedures & Payloads]]

# #lab07 #post-assessment #meterpreter

## Technical Command Reference
- **Post-Assessment Shell Verification**:
  ```bash
  id
  whoami
  hostname
  uname -a
  ```
- **Payload Utility (`msfvenom`)**: Custom binary test payload generator.
- **Meterpreter Features**: Interactive remote management, privilege escalation auditing, and system memory enumeration.

## Linked Nodes
- [[Week 6 - Security Assessment & Reporting]], [[Post-Assessment Verification]]

---

# Note 21: [[Week 7 - System Hardening & Defense]]

# #week07 #hardening #defense-in-depth

## Core Defensive Pillars
1. **Reduce Attack Surface**: Disabling unused services, removing legacy packages, patching system software.
2. **Restrict Access**: Principle of Least Privilege, locking unused accounts, removing login shells on non-human users.
3. **Maintain Visibility**: Centralizing operational logs into SIEM/Wazuh platforms.
4. **Prevent Drift**: Enforcing standardized CIS benchmarks.

## Linked Nodes
- [[Domain 4 - System Hardening & Access Control]], [[Lab 8 - Host Hardening & Firewalling]], [[Attack Surface Reduction]]

---

# Note 22: [[Lab 8 - Host Hardening & Firewalling]]

# #lab08 #hardening/commands #ufw

## Technical Command Reference
- **Auditing Open Listening Ports**: `sudo ss -tulnp` or `ps aux`
- **Disabling Unneeded Samba Service**:
  ```bash
  sudo service samba stop
  sudo update-rc.d -f samba remove
  ```
- **Configuring Host Firewall (Default Deny)**:
  ```bash
  sudo ufw default deny incoming
  sudo ufw default allow outgoing
  sudo ufw allow 22/tcp
  sudo ufw enable
  ```
- **Connecting to Legacy SSH Servers**:
  ```bash
  ssh -oHostKeyAlgorithms=+ssh-rsa msfadmin@<target_ip>
  ```

## Linked Nodes
- [[Week 7 - System Hardening & Defense]], [[Host Firewall Configuration]]

---

# Note 23: [[Week 8 - Cloud Security Fundamentals]]

# #week08 #cloud-security #iam

## Core Concepts
- **Shared Responsibility Model**:
  - **IaaS**: Cloud provider manages physical hardware/hypervisor; Customer manages OS, network settings, application software, and data.
  - **PaaS**: Provider manages hardware, OS, and runtime; Customer manages code logic and data.
  - **SaaS**: Provider manages complete software stack; Customer manages identity access and data policy.
- **Identity as the Perimeter**: Focus on IAM, Multi-Factor Authentication (MFA), Least Privilege, and Cloud Access Security Brokers (CASBs).

## Linked Nodes
- [[Domain 5 - Cloud Security & Incident Forensics]], [[Lab 9 - Windows Access Control & MIC]]

---

# Note 24: [[Lab 9 - Windows Access Control & MIC]]

# #lab09 #windows/mac #mic #dacls

## Technical Summary
- **Discretionary Access Control Lists (DACLs)**: Evaluates user Security Identifiers (SIDs) against Access Control Entries (ACEs). **Deny ACEs take precedence**.
- **Mandatory Integrity Control (MIC) Tiers**:
  1. **Low**: Web browsers, Windows Sandbox, untrusted execution.
  2. **Medium**: Standard authenticated user applications.
  3. **High**: Administrative processes.
  4. **System**: Windows Kernel and system services.
- **The "No Write Up" Rule**: Prevents a process at a lower integrity tier from modifying objects at a higher integrity tier regardless of DACL user permissions.
- **Setting Low Integrity Level (`icacls`)**:
  ```cmd
  copy C:\Windows\System32\cmd.exe C:\MAC_Lab\lowcmd.exe
  icacls C:\MAC_Lab\lowcmd.exe /setintegritylevel Low
  ```

## Linked Nodes
- [[Week 8 - Cloud Security Fundamentals]], [[Discretionary Access Control Lists (DACLs)]], [[Mandatory Integrity Control (MIC)]], [[The No Write Up Rule]]

---

# Note 25: [[Week 10 - Incident Response & Digital Forensics]]

# #week10 #incident-response #digital-forensics

## Core Concepts
- **Incident Response Lifecycle**:
  $$\text{Preparation} \longrightarrow \text{Detection \& Analysis} \longrightarrow \text{Containment} \longrightarrow \text{Eradication} \longrightarrow \text{Recovery} \longrightarrow \text{Post-Incident Review}$$
- **First Response Actions**: Network isolation (unplug Ethernet / disable Wi-Fi without powering down system), block malicious IPs, declare incident.
- **Order of Volatility**:
  $$\text{RAM / Volatile Memory} \longrightarrow \text{Network State} \longrightarrow \text{Running Processes} \longrightarrow \text{System Logs} \longrightarrow \text{Disk Image}$$
- **Evidence Integrity**: SHA-256 cryptographic hashing of the source drive and forensic copy to verify bit-for-bit identical status for court admissibility.

## Linked Nodes
- [[Domain 5 - Cloud Security & Incident Forensics]], [[Lab 10 - Network Forensics & PCAP Analysis]], [[Order of Volatility]], [[Cryptographic Evidence Hashing]]

---

# Note 26: [[Lab 10 - Network Forensics & PCAP Analysis]]

# #lab10 #tcpdump #wireshark #forensics

## Technical Command Reference
- **Packet Capture Analysis (`tcpdump`)**:
  ```bash
  # Inspect PCAP without resolving hostnames or ports (-nn)
  tcpdump -nn -r forensics-lab.pcap
  
  # Live interface capture to file
  tcpdump -i eth0 -w incident.pcap
  ```
- **Wireshark Display Filters**: `dns`, `tcp.port == 443`, `ip.src == <target_ip>`.
- **Forensic Limitations**:
  - Packet captures document connection endpoints, timestamps, packet sequence numbers, and byte volumes.
  - **Encrypted Traffic Limitation**: TLS/HTTPS hides packet payload content.
  - PCAPs alone cannot prove human actor identity without endpoint telemetry.

## Linked Nodes
- [[Week 10 - Incident Response & Digital Forensics]], [[Network Traffic Analysis with tcpdump & Wireshark]]
