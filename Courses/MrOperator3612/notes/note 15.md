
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
