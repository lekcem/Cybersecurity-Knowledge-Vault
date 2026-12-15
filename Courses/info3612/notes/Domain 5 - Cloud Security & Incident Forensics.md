
#cloud-security #incident-response #digital-forensics #pcap #tcpdump #wireshark

## Related Domain Hubs
- [[Domain 1 - SOC Ops & Threat Intelligence]]
- [[Domain 2 - Reconnaissance & Active Scanning]]
- [[Domain 3 - Vulnerability Assessment & Security Reporting]]
- [[Domain 4 - System Hardening & Access Control]]

---

## 1. Cloud Security & Shared Responsibility Model
Cloud infrastructure shifts the security perimeter away from physical network firewalls toward **Identity as the Security Perimeter**.

### The Shared Responsibility Matrix
- **Infrastructure as a Service (IaaS)**: Cloud provider manages physical hardware and hypervisors; customer manages OS, middleware, runtime, data, and IAM.
- **Platform as a Service (PaaS)**: Provider manages hardware, virtualization, OS, and runtime; customer manages application code and data.
- **Software as a Service (SaaS)**: Provider manages the entire stack; customer manages user identity access and data governance.

### Top Cloud Risk Vectors & Mitigations
- **Storage Misconfigurations**: Publicly readable S3 buckets exposing sensitive data.
- **Over-Privileged IAM Roles**: Service accounts assigned full wildcard (`*`) administrative permissions.
- **Cloud Access Security Brokers (CASBs)**: Enforcement tools monitoring cloud traffic, data loss prevention (DLP), and compliance policies.

---

## 2. Incident Response Lifecycle (NIST SP 800-61)
Managing security breaches requires an integrated 6-stage lifecycle:

$$\text{Preparation} \longrightarrow \text{Detection \& Analysis} \longrightarrow \text{Containment} \longrightarrow \text{Eradication} \longrightarrow \text{Recovery} \longrightarrow \text{Post-Incident Review}$$

### Immediate First Responder Actions
1. **Network Isolation**: Unplug Ethernet cables / disconnect Wi-Fi immediately without powering off the machine (preserves volatile RAM).
2. **Containment**: Block malicious IP addresses at the perimeter firewall and revoke compromised user credentials.
3. **Blame-Free Post-Incident Review**: Conduct root cause analysis to transform past breaches into updated playbooks and controls.

---

## 3. Digital Forensics & Order of Volatility
Digital forensics collects legally admissible evidence following strict custody rules.

### Order of Volatility (Gathering Evidence)
Fragile, temporary data must be captured before it is lost or overwritten:
$$\text{RAM / Volatile Memory} \longrightarrow \text{Network State} \longrightarrow \text{Running Processes} \longrightarrow \text{System Logs} \longrightarrow \text{Static Disk Images}$$

### Cryptographic Evidence Integrity
To prove bit-for-bit identity in court, forensic examiners compute cryptographic hashes (**SHA-256**) of both the source physical drive and the acquired forensic disk image immediately after acquisition. Matching hashes prove evidence was unaltered.

---

## 4. Network Traffic Analysis (`tcpdump` & Wireshark)
Network packet captures (PCAPs) record raw traffic flows for forensic analysis.

```bash
# Inspect PCAP network traffic without resolving IP addresses or port names
tcpdump -nn -r forensics-lab.pcap
```

### 4 Key Forensic Traffic Questions
1. **Communication Endpoints**: What source and destination IP addresses and ports are involved?
2. **Event Timeline**: What is the exact sequence and timestamps of the packet capture?
3. **Data Flow & Volume**: How much data was transferred between endpoints?
4. **Protocol & Payload Analysis**: What application layer protocols are present?

### Forensic Limitations of Network Telemetry
- **Encrypted Traffic (HTTPS/TLS)**: Obscures message payload content, exposing only connection headers and sequence timing.
- **Attribution Limits**: Network captures prove IP endpoint communications but cannot definitively identify the specific human actor without endpoint telemetry.
