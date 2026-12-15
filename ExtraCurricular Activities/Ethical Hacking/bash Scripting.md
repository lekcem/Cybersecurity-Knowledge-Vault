[[Kali commands Basic]]


|                                                               |                            |     |
| ------------------------------------------------------------- | -------------------------- | --- |
| ping 192.168.4.41 -c 1                                        | ping once                  |     |
| ping 192.168.4.41 -c 1 >ip.txt                                | add to txt file            |     |
| cat ip.txt \| grep "64 bytes"                                 | output all with "64 bytes" |     |
| cat ip.txt \| grep "64 bytes" \| cut -d " " -f 4 \| tr -d ":" |                            |     |
| for ip in $(cat ips.txt); do nmap $ip & done                  |                            |     |


mousepad ipsweep.sh
```
#!/bin/bash

if ["$1" == ""]
then
echo "You forgot an IP address!"
echo "Suntax: ./ipsweep.sh.192.168.4"

else
for ip in `seq 1 254` ; do
ping -c 1 $1.$ip | grep "64 bytes" | cut -d " " -f 4 | tr -d ":" & 
done
fi

```
#run
chmod +x ipsweep.sh
./ipsweep.sh 192.168.4
./ipsweep/sh 192.168.4 >ips.txt
 
