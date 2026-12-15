

#system-hardening #access-control #mac #dacl #mic #firewall #windows-security

## Related Domain Hubs
- [[Domain 1 - SOC Ops & Threat Intelligence]]
- [[Domain 2 - Reconnaissance & Active Scanning]]
- [[Domain 3 - Vulnerability Assessment & Security Reporting]]
- [[Domain 5 - Cloud Security & Incident Forensics]]

---

## 1. System Hardening & Attack Surface Reduction
System hardening minimizes target exposure by enforcing **Defense-in-Depth** and the **Principle of Least Privilege**.

### Key Hardening Operational Pillars
1. **Disabling Legacy Services**: Shutting down unnecessary background daemons to eliminate network listener endpoints.
2. **Account Hardening**: Auditing administrative groups, disabling guest/unused accounts, and removing interactive shell access (`/bin/false` or `/sbin/nologin`) from service accounts.
3. **Patch Management**: Maintaining firmware, OS, and software updates to mitigate known exploits.
4. **Auditing Listening Ports**: Inspecting active network sockets locally.

```bash
# Audit listening TCP/UDP sockets and associated processes
sudo ss -tulnp

# Stop Samba daemons immediately and purge boot startup links
sudo service samba stop
sudo update-rc.d -f samba remove
```

---

## 2. Host-Based Firewalls & Legacy Management
Implementing a **Default Deny** host firewall policy ensures that all incoming traffic is blocked by default, permitting only essential administrative channels.

```bash
# Allow SSH management on Port 22 while dropping all other incoming traffic
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp
sudo ufw enable

# Connect to legacy SSH servers from modern Kali systems (overrides RSA key restrictions)
ssh -oHostKeyAlgorithms=+ssh-rsa msfadmin@192.168.56.101
```

---

## 3. Windows Access Control Models (DAC vs. MAC)
Windows governs security via **Discretionary Access Control Lists (DACLs)** and **Mandatory Integrity Control (MIC)**.

### DACL Evaluation Logic (Security Reference Monitor - SRM)
When a process attempts to access an object:
1. The kernel builds an **Access Token** containing the user's SID, group SIDs, and privileges.
2. The SRM parses the object's **DACL** sequentially:
   - **Deny ACEs are evaluated FIRST**. If a Deny ACE matches the requested permission, access is denied immediately.
   - Allow ACEs accumulate until access is fully granted or the list ends (**Implicit Deny**).
3. An **Empty DACL** grants access to NO ONE; a **NULL DACL** grants FULL ACCESS to EVERYONE (dangerous misconfiguration).

---

## 4. Windows Mandatory Integrity Control (MIC) & "No Write Up"
MIC adds an independent isolation tier evaluating integrity levels regardless of user DACL permissions.

### Primary Windows Integrity Tiers
$$\text{Low (Sandboxed Web)} \longrightarrow \text{Medium (Standard User)} \longrightarrow \text{High (Elevated Admin)} \longrightarrow \text{System (Windows Kernel)}$$

### The "No Write Up" Rule
A process running at a lower integrity level (e.g., Low) is strictly prohibited from modifying, writing to, or injecting code into an object at a higher integrity level (e.g., Medium or High), even if the logged-in user has full DACL write permissions.

```cmd
:: Create a Low-Integrity Command Shell Demonstration
copy C:\Windows\System32\cmd.exe C:\MAC_Lab\lowcmd.exe
icacls C:\MAC_Lab\lowcmd.exe /setintegritylevel Low

:: Verify process integrity level inside lowcmd.exe
whoami /groups | findstr "Mandatory Label"
```
