
---

# Note 13: [[Search Engine Dorking]]

# #dorking #osint #google-dorks

## Core Search Operators
- `site:domain.com`: Restricts search results to a specific domain.
- `-site:sub.domain.com`: Excludes specific subdomains.
- `filetype:pdf`: Filters for specific document types (`pdf`, `config`, `log`, `txt`).
- `intitle:"keyword"`: Filters for words in the web page title.
- `inurl:"keyword"`: Searches within the URL path.
- `index of /`: Identifies open server directory listings.

## Practical Examples
- Finding Login Interfaces: `intitle:"login" site:target.edu`
- Finding Sensitive PDF Documents: `site:target.edu filetype:pdf`

## Linked Nodes
- [[Domain 2 - Reconnaissance & Active Scanning]], [[Lab 3 - Passive OSINT & Reconnaissance]]
