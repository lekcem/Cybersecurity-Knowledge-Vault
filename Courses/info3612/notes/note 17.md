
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
