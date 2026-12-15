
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
