---
aliases:
  - kalicmd
---

| #Tools    |
| --------- |
| Wireshark |
|           |

| #directory   |     |
| ------------ | --- |
| /etc/passwd  |     |
| /etc/shadow  |     |
| /etc/sudoers |     |

|   #ComCmd    |           purpose           |                    how to use                     |
| :----------: | :-------------------------: | :-----------------------------------------------: |
|     sudo     |         run as root         |                                                   |
|     cat      |         print file          |                 cat filename.txt                  |
|    cat >     | create and open text editor |                cat > filename.txt                 |
|    touch     |         create file         |                touch filename.txt                 |
|     nano     |      open text editor       |                 nano filename.txt                 |
|   mousepad   |       GUI text editor       |               mousepad newfile.txt                |
|     pwd      |        where you are        |                                                   |
|      cd      |      change directory       |                                                   |
|    cd ..     |      go back a folder       |                                                   |
|      ls      |  list folders in directory  |                                                   |
|    rmdir     |      remove directory       |                                                   |
|    mkdir     |       make directory        |                                                   |
|     -la      |   list all(hidden files)    |                      ls -la                       |
|     man      |           manual            |                      man ls                       |
|    --help    |                             |                     ls --help                     |
|     echo     |      print to terminal      |                     echo 'hi'                     |
|     echo     |   create and add to file    |               echo 'hi' > test.txt                |
|     echo     |                             |            echo 'hi again' >> test.txt            |
|    locate    |         locate file         |                  locate filename                  |
|   updatedb   |      update directory       |                                                   |
|    passwd    |       change password       |                                                   |
|    chmod     |         change mode         | chmod +rwx filename.txt or chmod 777 filename.txt |
| sudo adduser |                             |                 sudo adduser john                 |
|      su      |                             |                      su john                      |
|    clear     |                             |                                                   |
|     grep     |                             |              grep 'sudo' /etc/group               |

drwxr-xr-x

| type | owner permissions | group membership | all other users |
| :--: | :---------------: | :--------------: | :-------------: |
|  d   |        rwx        |       r-x        |       r-x       |

| chmod numbers |             |       |
| :-----------: | :---------: | :---: |
|    Number     | permissions | Total |
|       0       |     ---     | 0+0+0 |
|       1       |     --x     | 0+0+1 |
|       2       |     -w-     | 0+2+0 |
|       3       |     -wx     | 0+2+1 |
|       4       |     r--     | 4+0+0 |
|       5       |     r-x     | 4+0+1 |
|       6       |     rw-     | 4+2+0 |
|       7       |     rwx     | 4+2+1 |

| #networkCmd       | Description                      |              | how to use        |
| ----------------- | -------------------------------- | ------------ | ----------------- |
| ip a              | show ip information              |              |                   |
| ipconfig          | show ip information              |              |                   |
| iwconfig          | wireless ip information          |              |                   |
| ip n              | nieghbour                        |              |                   |
| arp -a            | IP map to MAC                    |              |                   |
| ip r              | routing of traffic               |              |                   |
| route             | routing of traffic(table format) |              |                   |
| ping              | send request                     | ICMP traffic | ping 192.168.1.24 |
| netstat           |                                  |              |                   |
| nmap -T4 -A -p-   |                                  |              |                   |
| nmap 192.168.4.29 |                                  |              |                   |


| Sta and Sto service        |                      |
| -------------------------- | -------------------- |
| sudo service apache2 start | start a server       |
| python3 -m http.server 80  | host up a web server |
| sudo systemctl enable ssh  |                      |
|                            |                      |



| UpdateCmd                      |     |
| ------------------------------ | --- |
| sudo apt update && apt upgrade |     |
| apt autoremove                 |     |
| sudo git clone 'repolink'      |     |
|                                |     |
