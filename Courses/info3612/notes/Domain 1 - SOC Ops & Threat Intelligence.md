#soc #threat-intel #siem #wazuh #cyber-kill-chain #mitre-attack #stride

## Related Domain Hubs
- [[Domain 2 - Reconnaissance & Active Scanning]]
- [[Domain 3 - Vulnerability Assessment & Security Reporting]]
- [[Domain 4 - System Hardening & Access Control]]
- [[Domain 5 - Cloud Security & Incident Forensics]]

---

## 1. SOC Architecture & Operating Pillars
A modern Security Operations Center (SOC) operates on three foundational pillars designed to manage enterprise risk:
1. **Continuous Monitoring**: Round-the-clock observation of endpoint logs, network telemetry, and system events to establish an operational baseline of "normal" system behavior.
2. **Threat Detection**: The process of identifying malicious activity across two primary techniques:
   - *Signature-Based Detection*: Matching known patterns and hashes against static threat databases.
   - *Anomaly-Based Detection*: Identifying statistical deviations from established baseline behavior.
3. **Coordinated Incident Response**: Swift, playbook-driven actions taken to contain confirmed breaches, eradicate adversary presence, and safely restore systems.

---

## 2. SOC Tier Escalation Structure (NIST SP 800-61)
Modern SOC teams divide operational responsibilities into a 4-tier hierarchy to ensure efficient alert triage and resource allocation:

| Tier Level | Role Title | Key Operational Responsibilities | Escalation Triggers |
| :--- | :--- | :--- | :--- |
| **Tier 1** | Alert Analyst | Reviews incoming alerts, executes standard playbooks, validates legitimacy, and filters false positives. | Unidentified malware, repeated failed logins, suspicious execution. |
| **Tier 2** | Incident Responder | Conducts deep forensic investigations, executes network containment, isolates endpoints, and performs active threat eradication. | Confirmed lateral movement, active data exfiltration, host compromise. |
| **Tier 3** | Threat Hunter | Proactively hunts for hidden threats that evade static controls, analyzes raw traffic/memory, and develops custom IOCs/IOAs. | Advanced Persistent Threats (APTs), zero-day exploit indicators. |
| **Tier 4** | SOC Manager | Oversees operations, manages team personnel, leads executive strategy, and communicates risk to business leadership. | High-impact enterprise breaches, regulatory notifications. |

---

## 3. SOC Maturity Model (Levels 1–5)
Organizations evaluate their operational security posture across 5 maturity tiers:
- **Level 1 (Initial)**: Ad-hoc and purely reactive; no dedicated SOC infrastructure.
- **Level 2 (Emerging)**: Basic log aggregation in place; static alerts configured for known Indicators of Compromise (IOCs).
- **Level 3 (Defined)**: 24/7 continuous monitoring established; formal Incident Response (IR) plans and playbooks enforced.
- **Level 4 (Advanced)**: Proactive posture; active threat hunting, security orchestration (SOAR), and automated response workflows.
- **Level 5 (Optimized)**: Predictive state; continuous refinement using advanced analytics, machine learning, and automated intelligence feeds.

---

## 4. Threat Intelligence Frameworks & Models
Threat intelligence transforms raw data into actionable security posture improvements across strategic, operational, and tactical tiers.

### Indicators of Compromise (IOCs) vs. Indicators of Attack (IOAs)
- **IOCs (Reactive)**: Artifacts identifying past compromise (e.g., specific file hashes, malicious IP addresses, domain URLs).
- **IOAs (Proactive)**: Focus on adversary intent and behavioral execution regardless of tools used (e.g., unauthorized lateral movement, privilege elevation execution).

### The Cyber Kill Chain (Lockheed Martin)
A 7-stage linear framework mapping an attacker's sequential attack lifecycle:
$$\text{Reconnaissance} \longrightarrow \text{Weaponization} \longrightarrow \text{Delivery} \longrightarrow \text{Exploitation} \longrightarrow \text{Installation} \longrightarrow \text{Command \& Control (C2)} \longrightarrow \text{Actions on Objectives}$$

### MITRE ATT&CK & STRIDE Frameworks
- **MITRE ATT&CK**: Matrix categorizing real-world adversary Tactics, Techniques, and Procedures (TTPs) across post-compromise attack stages.
- **STRIDE Threat Model**: Used during system architecture design to identify threats across six categories:
  - **S**poofing (Identity theft)
  - **T**ampering (Data alteration)
  - **R**epudiation (Denying actions)
  - **I**nformation Disclosure (Data leaks)
  - **D**enial of Service (Service disruption)
  - **E**levation of Privilege (Unauthorized access elevation)

---

## 5. SIEM Architecture & Wazuh Deployment Tutorial
A Security Information and Event Management (SIEM) system centralizes log ingestion, correlation, and alerting.

### Wazuh Enterprise Architecture
Wazuh is an open-source SIEM and XDR platform composed of four core components:
1. **Wazuh Agent**: Installed on endpoints to collect system logs, monitor file integrity, and audit security configurations.
2. **Wazuh Server**: Analyzes incoming telemetry against detection rules and correlation engines.
3. **Wazuh Indexer**: Scalable engine that stores, indexes, and enables rapid search of alert logs.
4. **Wazuh Dashboard**: Web interface (default HTTPS Port 443) for alert visualization, threat investigation, and MITRE ATT&CK mapping.

### Wazuh Installation Assistant Syntax
```bash
# 1. Elevate to root privileges
sudo bash

# 2. Update package repositories and install curl
apt update && apt install -y curl

# 3. Download and execute the automated Wazuh installer
curl -sO https://packages.wazuh.com/4.14/wazuh-install.sh
sudo bash ./wazuh-install.sh -a -i
```

### SIEM Correlation Rules & Query Logic
SIEM engines evaluate correlation rules to detect multi-event attack patterns.

```text
# Example Threshold Correlation Logic (Brute Force Detection):
IF [Status = 'Failed Login'] count is > 100 
FROM [Single Source IP] 
WITHIN [5 Minute Window] 
THEN Trigger High-Severity Alert
```

**Common SIEM Query Operators**:
- `AND` / `OR`: Combines search conditions (`user='admin' AND fail=1`).
- `NOT`: Excludes specific parameters (`NOT src_ip='10.0.*'`).
- `*` Wildcard: Pattern matching (`process='cmd.exe*'`).
- `| stats`: Aggregates alert values (`| stats count by user`).
