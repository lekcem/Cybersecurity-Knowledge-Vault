#recon #osint #nmap #dorking #banner-grabbing #kali

## Related Domain Hubs
- [[Domain 1 - SOC Ops & Threat Intelligence]]
- [[Domain 3 - Vulnerability Assessment & Security Reporting]]
- [[Domain 4 - System Hardening & Access Control]]
- [[Domain 5 - Cloud Security & Incident Forensics]]

---

## 1. Penetration Testing Methodology & Legal Safeguards
Ethical security assessments follow a structured, phased approach to uncover vulnerabilities safely:

$$\text{Pre-Engagement} \longrightarrow \text{Reconnaissance} \longrightarrow \text{Scanning \& Enumeration} \longrightarrow \text{Exploitation} \longrightarrow \text{Post-Exploitation} \longrightarrow \text{Reporting}$$

### Assessment Types
- **Black Box**: Zero prior knowledge of target architecture (simulates external adversary).
- **Gray Box**: Partial knowledge provided (e.g., standard user credentials, basic network diagrams).
- **White Box**: Full architecture and source code access granted (comprehensive audit).
- **Red Team**: Stealthy, adversarial simulation testing organizational detection and response capabilities.

### Essential Legal & Ethical Safeguards
Before initiating technical probes, security professionals MUST establish:
1. **Scope Definition**: Explicit list of allowed target IP ranges, domains, and prohibited systems.
2. **Rules of Engagement (RoE)**: Agreed assessment windows, emergency contacts, and permitted attack vectors.
3. **Written Authorization**: Formal signed Letter of Authorization ("Get Out of Jail Free" card).

---

## 2. Passive OSINT & Web Enumeration Techniques
Passive reconnaissance harvests intelligence from publicly accessible resources without directly probing the target network.

### Search Engine Dorking Operators
Advanced operators leverage search engines to uncover exposed administrative assets and sensitive documents:
- `site:target.com`: Restricts query results strictly to the specified domain.
- `filetype:pdf` / `filetype:xls`: Filters exposed file extensions.
- `inurl:admin` / `inurl:login`: Searches for specific path strings in URLs.
- `intitle:"index of"`: Uncovers unindexed directory listings exposing server files.
- **Boolean Operators**: `AND`, `OR`, `NOT`, and `"`exact phrase`"`.

### OSINT Reconnaissance Toolkit
- `theHarvester`: Gathers target subdomains, employee email addresses, and virtual hosts (`theharvester -d target.com -b google`).
- `Wappalyzer` / `whatweb`: Inspects underlying web server technology stacks (`whatweb http://192.168.56.101`).
- `gobuster`: Brute-forces web server directories and hidden files (`gobuster dir -u http://192.168.56.101 -w /usr/share/wordlists/dirb/common.txt`).
- `Wayback Machine`: Interrogates historical web page snapshots to recover forgotten subdomains and legacy endpoints.

---

## 3. Active Scanning & Nmap Command Deep Dive
Active scanning directly probes target infrastructure using Nmap to map live hosts, listening ports, running services, and operating systems.

### Nmap Host Discovery & Port Scanning Flags
- `nmap -sn 192.168.56.0/24`: Host discovery ping sweep (ICMP + TCP ACK) without scanning ports.
- `sudo nmap -sS <target>`: **TCP SYN Stealth Scan**. Sends SYN packet; if target replies SYN/ACK, Nmap sends RST to close connection before completion. Fast, quiet, requires root/sudo.
- `sudo nmap -sU <target>`: **UDP Scan**. Probes UDP ports. Ports returning ICMP Port Unreachable are marked `closed`; ports receiving no response are marked `open|filtered` due to UDP's connectionless nature.
- `sudo nmap -sV --version-intensity 9 <target>`: Service version detection at maximum probe intensity (0–9 scale).
- `sudo nmap -O --osscan-guess <target>`: Aggressive OS fingerprinting.

### Nmap Scripting Engine (NSE) & Performance Tuning
- `sudo nmap -sC <target>`: Executes Nmap's default set of NSE information-gathering scripts.
- `sudo nmap --script=http-enum <target>`: Enumerates common web application directories and files.
- `sudo nmap --script=vuln <target>`: Scans target against known vulnerability databases.
- `sudo nmap -sS -sV -O -oA final-scan <target>`: Saves output in three standard formats (`.nmap`, `.gnmap`, `.xml`).

**Timing Templates (`-T0` to `-T5`)**:
- `-T0` (Paranoid) / `-T1` (Sneaky): Slow scanning for IDS/IPS evasion.
- `-T3` (Normal): Default balanced scan.
- `-T4` (Aggressive) / `-T5` (Insane): High-speed execution for reliable, high-bandwidth lab environments.

---

## 4. Service Banner Grabbing & Interrogation
Banner grabbing interrogates service ports to capture exact software names and version strings.

```bash
# 1. cURL HTTP Header Banner Grabbing
curl -I http://192.168.56.101
curl -v http://192.168.56.101 2>&1 | head -30

# 2. Netcat SMTP User Enumeration (Port 25)
nc -nv 192.168.56.101 25
# Command: VRFY root
# Response 250/252: User verified; Response 550: User invalid.

# 3. Nmap Automated Banner Scripting
sudo nmap --script=banner 192.168.56.101 -p 21,22,25,80

# 4. Custom Python Banner Grabber Execution
python3 banner_grabber.py 192.168.56.101 21
```
