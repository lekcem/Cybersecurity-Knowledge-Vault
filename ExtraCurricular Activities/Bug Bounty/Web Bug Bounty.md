

#coursevid
Beginner Bug Bounty Course | Web Application Hacking
https://youtu.be/wMO_My5gsDI?list=PL-etaAGVffY9SjAI3eVVRHlitlet-gvGG


| #Tools    | Purpose                                  | [[Kali commands Basic\|kalicmd]]                                                     |     |     |
| --------- | ---------------------------------------- | ------------------------------------------------------------------------------------ | --- | --- |
| sublist3r | find subdomain                           | sublist3r -d www.yahoo.com                                                           |     |     |
| ffuf      | discovering hidden files and directories | ffuf -w /usr/share/wordlists/dirb/small.txt -u https://www.yahoo.com/FUZZ -fl 1 -p 2 |     |     |
|           |                                          |                                                                                      |     |     |


|                                         |                                                                                                   |                                                         |     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------- | --- |
| site:                                   | restrict to a certain domain                                                                      | site: example.com                                       |     |
| inurl:                                  | specific word in url                                                                              | inurl: login                                            |     |
| filetype:                               | specific type                                                                                     | filetype:pdf                                            |     |
| intitle:                                | specific word in title                                                                            | intitle:"login page"                                    |     |
| intext:                                 | specific content in page                                                                          | intext:"password"                                       |     |
| allintext:                              | searches for occcurrence of all the keyword give                                                  | allintext:"keyword"                                     |     |
| allinurl:                               | searches for occcurrence of all the keyword give                                                  | allinurl:"keyword"                                      |     |
| link                                    | Searches for external links to pages.                                                             | link:"keyword"<br>                                      |     |
| numrange                                | Used to locate specific numbers in your searches.                                                 | numrange:321-325<br>                                    |     |
| before/after                            | Used to search within a particular date range.                                                    | filetype:pdf & (before:2000-01-01 after:2001-01-01)<br> |     |
| allinanchor (and also inanchor)         | This shows sites which have the keyterms in links pointing to them, in order of the most links.   | inanchor:rat<br>                                        |     |
| allinpostauthor (and also inpostauthor) | Exclusive to blog search, this one picks out blog posts that are written by specific individuals. | allinpostauthor:"keyword"<br>                           |     |
| related                                 | List web pages that are “similar” to a specified web page.                                        | related:www.google.com<br>                              |     |
| cache                                   | Shows the version of the web page that Google has in its cache.                                   | cache:www.google.com<br>                                |     |
|                                         |                                                                                                   |                                                         |     |
|                                         |                                                                                                   |                                                         |     |


