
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
