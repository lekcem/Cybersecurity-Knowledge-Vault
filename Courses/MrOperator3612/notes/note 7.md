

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
