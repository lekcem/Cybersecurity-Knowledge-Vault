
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
