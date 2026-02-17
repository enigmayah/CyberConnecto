const resources = [
  { name: "Nmap", url: "https://nmap.org/", category: "Tools", description: "Network scanner for discovery and security auditing" },
  { name: "Wireshark", url: "https://www.wireshark.org/", category: "Tools", description: "Packet analyzer for network troubleshooting and analysis" },
  { name: "Metasploit", url: "https://www.metasploit.com/", category: "Tools", description: "Penetration testing framework and exploit development" },
  { name: "Burp Suite", url: "https://portswigger.net/burp", category: "Tools", description: "Web security testing suite for finding vulnerabilities" },
  { name: "OWASP ZAP", url: "https://www.zaproxy.org/", category: "Tools", description: "Web app security scanner maintained by OWASP" },
  { name: "Nikto", url: "https://github.com/sullo/nikto", category: "Tools", description: "Web server scanner for known vulnerabilities" },
  { name: "SQLMap", url: "https://sqlmap.org/", category: "Tools", description: "Automatic SQL injection and database takeover tool" },
  { name: "John the Ripper", url: "https://www.openwall.com/john/", category: "Tools", description: "Fast password cracker for offline attacks" },
  { name: "Hashcat", url: "https://hashcat.net/hashcat/", category: "Tools", description: "Advanced GPU-accelerated password recovery tool" },
  { name: "Aircrack-ng", url: "https://www.aircrack-ng.org/", category: "Tools", description: "Suite for Wi-Fi network auditing and cracking" },
  { name: "Gobuster", url: "https://github.com/OJ/gobuster", category: "Tools", description: "Directory, DNS, and VHost brute-forcing tool" },
  { name: "Amass", url: "https://owasp.org/www-project-amass/", category: "Tools", description: "In-depth attack surface mapping and asset discovery" },
  { name: "Sublist3r", url: "https://github.com/aboul3la/Sublist3r", category: "Tools", description: "Subdomain enumeration tool using OSINT" },
  { name: "dirsearch", url: "https://github.com/maurosoria/dirsearch", category: "Tools", description: "Web path scanner for hidden directories and files" },
  { name: "ffuf", url: "https://github.com/ffuf/ffuf", category: "Tools", description: "Fast web fuzzer for directories and parameters" },
  { name: "WhatWeb", url: "https://github.com/urbanadventurer/whatweb", category: "Tools", description: "Identify websites technologies and fingerprints" },
  { name: "Wappalyzer", url: "https://www.wappalyzer.com/", category: "Tools", description: "Detect web technologies powering websites" },
  { name: "SSL Labs Test", url: "https://www.ssllabs.com/ssltest/", category: "Tools", description: "Analyze HTTPS configuration and SSL/TLS security" },
  { name: "Shodan", url: "https://www.shodan.io/", category: "Tools", description: "Search engine for Internet-connected devices" },
  { name: "Censys", url: "https://censys.io/", category: "Tools", description: "Internet scanning and asset discovery platform" },
  { name: "ZoomEye", url: "https://www.zoomeye.org/", category: "Tools", description: "Cyberspace search engine for assets and services" },
  { name: "Ghidra", url: "https://ghidra-sre.org/", category: "Tools", description: "Software reverse engineering suite from NSA" },
  { name: "Radare2", url: "https://rada.re/r/", category: "Tools", description: "Open-source framework for reverse engineering" },
  { name: "IDA Free", url: "https://hex-rays.com/ida-free/", category: "Tools", description: "Free edition of IDA disassembler and debugger" },
  { name: "x64dbg", url: "https://x64dbg.com/", category: "Tools", description: "Open-source x64/x32 debugger for Windows" },
  { name: "PEStudio", url: "https://www.winitor.com/", category: "Tools", description: "Malware static analysis for PE files" },
  { name: "Volatility", url: "https://www.volatilityfoundation.org/", category: "Tools", description: "Memory forensics framework for incident response" },
  { name: "YARA", url: "https://virustotal.github.io/yara/", category: "Tools", description: "Malware pattern matching tool and rules" },
  { name: "ExifTool", url: "https://exiftool.org/", category: "Tools", description: "Read and write meta information in files" },
  { name: "Autopsy", url: "https://www.sleuthkit.org/autopsy/", category: "Tools", description: "Digital forensics platform powered by Sleuth Kit" },
  { name: "Rekall", url: "https://github.com/google/rekall", category: "Tools", description: "Memory forensics for incident response" },
  { name: "OWASP", url: "https://owasp.org/", category: "Helpful Sites", description: "Open community advancing software security" },
  { name: "Web Security Academy", url: "https://portswigger.net/web-security", category: "Labs & Practice", description: "Interactive labs for web application security" },
  { name: "Hack The Box", url: "https://www.hackthebox.com/", category: "Labs & Practice", description: "Pro labs and challenges for penetration testing" },
  { name: "TryHackMe", url: "https://tryhackme.com/", category: "Labs & Practice", description: "Hands-on cybersecurity learning playground" },
  { name: "OverTheWire", url: "https://overthewire.org/wargames/", category: "Labs & Practice", description: "Wargames to practice security concepts" },
  { name: "Root-Me", url: "https://www.root-me.org/", category: "Labs & Practice", description: "Challenges across many security topics" },
  { name: "VulnHub", url: "https://www.vulnhub.com/", category: "Labs & Practice", description: "Vulnerable VMs for offline practice" },
  { name: "PentesterLab", url: "https://pentesterlab.com/", category: "Labs & Practice", description: "Courses and badges for web pentesting" },
  { name: "AttackDefense", url: "https://attackdefense.com/", category: "Labs & Practice", description: "Hands-on labs for offensive security" },
  { name: "CyberSecLabs", url: "https://cyberseclabs.co.uk/", category: "Labs & Practice", description: "Windows and Linux boxes for pentesting" },
  { name: "RangeForce", url: "https://www.rangeforce.com/", category: "Labs & Practice", description: "Skills platform for cyber defense" },
  { name: "Immersive Labs", url: "https://www.immersivelabs.com/", category: "Labs & Practice", description: "Cyber workforce skill development" },
  { name: "OWASP WebGoat", url: "https://owasp.org/www-project-webgoat/", category: "Labs & Practice", description: "Deliberately insecure web app for training" },
  { name: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", category: "Labs & Practice", description: "Modern vulnerable web app for practice" },
  { name: "DVWA", url: "http://dvwa.co.uk/", category: "Labs & Practice", description: "Damn Vulnerable Web App for learning" },
  { name: "bWAPP", url: "http://www.itsecgames.com/", category: "Labs & Practice", description: "Buggy web application for security testing" },
  { name: "Metasploitable", url: "https://docs.rapid7.com/metasploit/metasploitable-2/", category: "Labs & Practice", description: "Intentionally vulnerable Linux VM" },
  { name: "picoCTF", url: "https://picoctf.org/", category: "CTFs", description: "Beginner-friendly capture the flag competition" },
  { name: "CTFtime", url: "https://ctftime.org/", category: "CTFs", description: "Calendar and rankings for CTFs worldwide" },
  { name: "Exploit Database", url: "https://www.exploit-db.com/", category: "Vulnerability Databases", description: "Public exploits and proof-of-concepts" },
  { name: "Packet Storm", url: "https://packetstormsecurity.com/", category: "Vulnerability Databases", description: "Exploits, advisories, and tools archive" },
  { name: "NVD", url: "https://nvd.nist.gov/", category: "Vulnerability Databases", description: "US National Vulnerability Database for CVEs" },
  { name: "CVE.org", url: "https://www.cve.org/", category: "Vulnerability Databases", description: "Official CVE Program by MITRE" },
  { name: "OSV", url: "https://osv.dev/", category: "Vulnerability Databases", description: "Open Source Vulnerability database" },
  { name: "CISA KEV", url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", category: "Vulnerability Databases", description: "Known exploited vulnerabilities catalog" },
  { name: "Rapid7 DB", url: "https://www.rapid7.com/db/", category: "Vulnerability Databases", description: "Rapid7 public vulnerability database" },
  { name: "MITRE CWE", url: "https://cwe.mitre.org/", category: "Standards & Frameworks", description: "Common Weakness Enumeration catalog" },
  { name: "MITRE CAPEC", url: "https://capec.mitre.org/", category: "Standards & Frameworks", description: "Common Attack Pattern Enumeration" },
  { name: "MITRE ATT&CK", url: "https://attack.mitre.org/", category: "Standards & Frameworks", description: "Adversary tactics and techniques knowledge base" },
  { name: "MITRE D3FEND", url: "https://d3fend.mitre.org/", category: "Standards & Frameworks", description: "Defensive techniques knowledge graph" },
  { name: "NIST 800-53", url: "https://csrc.nist.gov/publications/detail/sp/800-53/rev-5/final", category: "Standards & Frameworks", description: "Security and privacy controls for systems" },
  { name: "NIST 800-61", url: "https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final", category: "Standards & Frameworks", description: "Computer security incident handling guide" },
  { name: "NIST CSF", url: "https://www.nist.gov/cyberframework", category: "Standards & Frameworks", description: "Cybersecurity Framework for risk management" },
  { name: "CIS Controls", url: "https://www.cisecurity.org/controls/cis-controls-list", category: "Standards & Frameworks", description: "Best practices for securing systems and data" },
  { name: "CIS Benchmarks", url: "https://www.cisecurity.org/benchmarks", category: "Standards & Frameworks", description: "Security configuration guides for platforms" },
  { name: "AlienVault OTX", url: "https://otx.alienvault.com/", category: "Threat Intelligence", description: "Community threat intelligence platform" },
  { name: "Talos Intelligence", url: "https://talosintelligence.com/", category: "Threat Intelligence", description: "Cisco Talos threat research and reputation" },
  { name: "IBM X-Force Exchange", url: "https://exchange.xforce.ibmcloud.com/", category: "Threat Intelligence", description: "Threat intelligence sharing and research" },
  { name: "Feodo Tracker", url: "https://feodotracker.abuse.ch/", category: "Threat Intelligence", description: "Track Feodo/Emotet infrastructure" },
  { name: "MalwareBazaar", url: "https://bazaar.abuse.ch/", category: "Threat Intelligence", description: "Malware samples repository by abuse.ch" },
  { name: "ThreatFox", url: "https://threatfox.abuse.ch/", category: "Threat Intelligence", description: "IOC sharing platform for malware indicators" },
  { name: "PhishTank", url: "https://phishtank.com/", category: "Threat Intelligence", description: "Community-driven phishing verification" },
  { name: "OpenPhish", url: "https://openphish.com/", category: "Threat Intelligence", description: "Automated phishing detection service" },
  { name: "URLScan", url: "https://urlscan.io/", category: "Threat Intelligence", description: "Scan and analyze URLs for threats" },
  { name: "Spamhaus", url: "https://www.spamhaus.org/", category: "Threat Intelligence", description: "Spam and botnet threat intelligence" },
  { name: "GreyNoise", url: "https://www.greynoise.io/", category: "Threat Intelligence", description: "Noise vs. targeted internet scanning intelligence" },
  { name: "Pulsedive", url: "https://pulsedive.com/", category: "Threat Intelligence", description: "Threat intelligence platform and feed" },
  { name: "AbuseIPDB", url: "https://www.abuseipdb.com/", category: "Threat Intelligence", description: "IP reputation and abuse reporting" },
  { name: "VirusTotal", url: "https://www.virustotal.com/", category: "Threat Intelligence", description: "File and URL scanning across engines" },
  { name: "ANY.RUN", url: "https://any.run/", category: "Threat Intelligence", description: "Interactive malware analysis sandbox" },
  { name: "Triage", url: "https://tria.ge/", category: "Threat Intelligence", description: "Automated malware analysis sandbox" },
  { name: "Maltego", url: "https://www.maltego.com/", category: "OSINT", description: "Graph analytics for investigations and OSINT" },
  { name: "SpiderFoot", url: "https://www.spiderfoot.net/", category: "OSINT", description: "OSINT automation for footprinting" },
  { name: "Intelligence X", url: "https://intelx.io/", category: "OSINT", description: "Search leaked data and dark web content" },
  { name: "DNSDumpster", url: "https://dnsdumpster.com/", category: "OSINT", description: "DNS recon for domains and subdomains" },
  { name: "crt.sh", url: "https://crt.sh/", category: "OSINT", description: "Certificate transparency search" },
  { name: "SecurityTrails", url: "https://securitytrails.com/", category: "OSINT", description: "Historical DNS and asset intelligence" },
  { name: "DomainTools", url: "https://www.domaintools.com/", category: "OSINT", description: "WHOIS and domain intelligence services" },
  { name: "Hunter.io", url: "https://hunter.io/", category: "OSINT", description: "Find email addresses related to domains" },
  { name: "Have I Been Pwned", url: "https://haveibeenpwned.com/", category: "OSINT", description: "Check email addresses in data breaches" },
  { name: "EmailRep", url: "https://emailrep.io/", category: "OSINT", description: "Email reputation lookup service" },
  { name: "Onyphe", url: "https://www.onyphe.io/", category: "OSINT", description: "Cybersecurity search engine and API" },
  { name: "RiskIQ PassiveTotal", url: "https://community.riskiq.com/", category: "OSINT", description: "Passive DNS and threat research" },
  { name: "Riddler", url: "https://riddler.io/", category: "OSINT", description: "Internet-wide data search for assets" },
  { name: "PayloadsAllTheThings", url: "https://github.com/swisskyrepo/PayloadsAllTheThings", category: "Tips & Tricks", description: "Payloads and bypass techniques for pentesting" },
  { name: "HackTricks", url: "https://book.hacktricks.xyz/", category: "Tips & Tricks", description: "Comprehensive pentesting and escalation notes" },
  { name: "GTFOBins", url: "https://gtfobins.github.io/", category: "Tips & Tricks", description: "Unix binaries for privilege escalation" },
  { name: "LOLBAS", url: "https://lolbas-project.github.io/", category: "Tips & Tricks", description: "Living Off The Land Binaries and Scripts" },
  { name: "PentestMonkey", url: "http://pentestmonkey.net/", category: "Tips & Tricks", description: "Cheat sheets and payloads for pentesting" },
  { name: "Red Team Notes", url: "https://redteamnotes.com/", category: "Tips & Tricks", description: "Tactics, techniques, and procedures notes" },
  { name: "SecLists", url: "https://github.com/danielmiessler/SecLists", category: "Resources", description: "Lists for usernames, passwords, fuzzing, and more" },
  { name: "Awesome Security", url: "https://github.com/sbilly/awesome-security", category: "Resources", description: "Curated list of security resources" },
  { name: "Awesome Pentest", url: "https://github.com/enaqx/awesome-pentest", category: "Resources", description: "Curated list for penetration testing" },
  { name: "Awesome Infosec", url: "https://github.com/onlurking/awesome-infosec", category: "Resources", description: "Awesome list for information security" },
  { name: "Security StackExchange", url: "https://security.stackexchange.com/", category: "Helpful Sites", description: "Q&A community for security professionals" },
  { name: "r/netsec", url: "https://www.reddit.com/r/netsec/", category: "Helpful Sites", description: "News and technical discussion on security" },
  { name: "r/cybersecurity", url: "https://www.reddit.com/r/cybersecurity/", category: "Helpful Sites", description: "Cybersecurity topics and resources" },
  { name: "Krebs on Security", url: "https://krebsonsecurity.com/", category: "News", description: "In-depth security news and investigations" },
  { name: "Schneier on Security", url: "https://www.schneier.com/", category: "News", description: "Security blog by Bruce Schneier" },
  { name: "Darknet Diaries", url: "https://darknetdiaries.com/", category: "Resources", description: "Stories from the dark side of the internet" },
  { name: "The Hacker News", url: "https://thehackernews.com/", category: "News", description: "Daily cybersecurity news updates" },
  { name: "SecurityWeek", url: "https://www.securityweek.com/", category: "News", description: "Cybersecurity news and analysis" },
  { name: "BleepingComputer", url: "https://www.bleepingcomputer.com/", category: "News", description: "Tech support and security news" },
  { name: "Threatpost", url: "https://threatpost.com/", category: "News", description: "Cybersecurity news publication" },
  { name: "Ars Technica Security", url: "https://arstechnica.com/category/information-technology/security/", category: "News", description: "Security coverage and analysis" },
  { name: "Wired Security", url: "https://www.wired.com/tag/security/", category: "News", description: "Security stories and trends" },
  { name: "ZDNet Security", url: "https://www.zdnet.com/topic/security/", category: "News", description: "Enterprise security news and tips" },
  { name: "Dark Reading", url: "https://www.darkreading.com/", category: "News", description: "Cybersecurity insights and research" },
  { name: "HackerOne", url: "https://www.hackerone.com/", category: "Bug Bounty", description: "Vulnerability coordination and bug bounties" },
  { name: "Bugcrowd", url: "https://www.bugcrowd.com/", category: "Bug Bounty", description: "Crowdsourced security and bug bounties" },
  { name: "Intigriti", url: "https://www.intigriti.com/", category: "Bug Bounty", description: "European bug bounty platform" },
  { name: "YesWeHack", url: "https://www.yeswehack.com/", category: "Bug Bounty", description: "Global bug bounty community" },
  { name: "Synack", url: "https://www.synack.com/", category: "Bug Bounty", description: "Crowd security testing platform" },
  { name: "PortSwigger Research", url: "https://portswigger.net/research", category: "Helpful Sites", description: "Web security research and discoveries" },
  { name: "SANS ISC", url: "https://isc.sans.edu/", category: "Helpful Sites", description: "Internet Storm Center and diaries" },
  { name: "SANS NewsBites", url: "https://www.sans.org/newsletters/newsbites/", category: "News", description: "Weekly curated security news" },
  { name: "CISA", url: "https://www.cisa.gov/", category: "Helpful Sites", description: "Cybersecurity and Infrastructure Security Agency" },
  { name: "US-CERT", url: "https://www.cisa.gov/uscert", category: "Helpful Sites", description: "Computer Emergency Readiness Team advisories" },
  { name: "CERT-CC", url: "https://kb.cert.org/", category: "Helpful Sites", description: "Vulnerability notes and advisories" },
  { name: "GitHub Security Advisories", url: "https://github.com/advisories", category: "Vulnerability Databases", description: "Security advisories for open-source projects" },
  { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", category: "Standards & Frameworks", description: "Top 10 web application risks" },
  { name: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard/", category: "Standards & Frameworks", description: "Application Security Verification Standard" },
  { name: "OWASP Testing Guide", url: "https://owasp.org/www-project-web-security-testing-guide/", category: "Standards & Frameworks", description: "Comprehensive web security testing guide" },
  { name: "DEF CON", url: "https://defcon.org/", category: "Conferences", description: "Annual hacker conference in Las Vegas" },
  { name: "Black Hat", url: "https://www.blackhat.com/", category: "Conferences", description: "Security briefings and trainings" },
  { name: "RSA Conference", url: "https://www.rsaconference.com/", category: "Conferences", description: "Cybersecurity conference and expo" },
  { name: "BSides", url: "https://www.securitybsides.com/", category: "Conferences", description: "Community-driven security conferences" },
  { name: "CCC", url: "https://www.ccc.de/", category: "Conferences", description: "Chaos Computer Club events and congress" },
  { name: "ShmooCon", url: "https://shmoocon.org/", category: "Conferences", description: "East coast hacker convention" },
  { name: "HackerOne Hacktivity", url: "https://hackerone.com/hacktivity", category: "Resources", description: "Public vulnerability write-ups and reports" },
  { name: "Exploit-DB Papers", url: "https://www.exploit-db.com/papers", category: "Resources", description: "Research papers and documentation" },
  { name: "PortSwigger Blog", url: "https://portswigger.net/blog", category: "Helpful Sites", description: "Web security blog and insights" },
  { name: "Kali Tools", url: "https://www.kali.org/tools/", category: "Resources", description: "Catalog of tools available on Kali Linux" },
  { name: "Parrot OS Tools", url: "https://www.parrotsec.org/docs/tools-list/", category: "Resources", description: "Security tools in Parrot Security OS" },
  { name: "SecurityTube", url: "http://www.securitytube.net/", category: "Resources", description: "Security video aggregator and courses" },
  { name: "IppSec", url: "https://ippsec.rocks/", category: "Resources", description: "Index of Hack The Box walkthrough videos" },
  { name: "OpenSSF", url: "https://openssf.org/", category: "Helpful Sites", description: "Open Source Security Foundation initiatives" },
  { name: "CNCF Security", url: "https://cncf.io/security/", category: "Helpful Sites", description: "Cloud native security resources" },
  { name: "Snyk Vulnerability DB", url: "https://security.snyk.io/", category: "Vulnerability Databases", description: "Database of open-source vulnerabilities" },
  { name: "Kali Linux", url: "https://www.kali.org/", category: "Tools", description: "Security-focused Linux distribution" },
  { name: "Splunk", url: "https://www.splunk.com/", category: "Tools", description: "Security analytics and SIEM platform" },
  { name: "Nessus", url: "https://www.tenable.com/products/nessus", category: "Tools", description: "Vulnerability scanner by Tenable" },
  { name: "tcpdump", url: "https://www.tcpdump.org/", category: "Tools", description: "Command-line packet capture and analysis" },
  { name: "Nikto2", url: "https://cirt.net/Nikto2", category: "Tools", description: "Web server vulnerability scanner" },
  { name: "NetStumbler", url: "https://www.netstumbler.com/", category: "Tools", description: "Wi-Fi discovery and signal strength tool" },
  { name: "Web Security Academy Labs", url: "https://portswigger.net/web-security/all-labs", category: "Labs & Practice", description: "All hands-on labs from PortSwigger" },
  { name: "OverTheWire", url: "https://overthewire.org/", category: "Labs & Practice", description: "Security wargames home site" },
  { name: "Cybrary", url: "https://www.cybrary.it/", category: "Labs & Practice", description: "Free cybersecurity training and courses" },
  { name: "SANS Institute", url: "https://www.sans.org/", category: "Helpful Sites", description: "Cybersecurity training and resources" },
  { name: "SecurityScorecard Blog", url: "https://securityscorecard.com/blog/", category: "Helpful Sites", description: "Security ratings insights and articles" },
  { name: "Infosec Institute Resources", url: "https://resources.infosecinstitute.com/", category: "Tips & Tricks", description: "Security guides, tutorials, and tips" },
  { name: "CISA Cybersecurity Basics", url: "https://www.cisa.gov/topics/cybersecurity-basics", category: "Tips & Tricks", description: "Practical cybersecurity advice and fundamentals" },
  { name: "Stack Overflow Security", url: "https://stackoverflow.com/questions/tagged/security", category: "Community", description: "Q&A for security topics" },
  { name: "Sprinto Tools List", url: "https://sprinto.com/blog/best-cybersecurity-tools/", category: "Resources", description: "Roundup of cybersecurity tools" },
  { name: "CTO Club Software List", url: "https://thectoclub.com/tools/best-cybersecurity-software/", category: "Resources", description: "Best cybersecurity software list" },
  { name: "TechTarget Free Tools", url: "https://www.techtarget.com/whatis/feature/17-free-cybersecurity-tools-you-should-know-about", category: "Resources", description: "Curated free cybersecurity tools" },
  { name: "SecurityScorecard Trends", url: "https://securityscorecard.com/blog/how-to-stay-updated-on-cybersecurity-threats-and-trends/", category: "Resources", description: "Staying updated on threats and trends" },
  { name: "CloudShare Practice Labs", url: "https://www.cloudshare.com/blog/cybersecurity-practice-labs/", category: "Resources", description: "List of cybersecurity practice labs" },
  { name: "CMU Library Security Guides", url: "https://guides.library.cmu.edu/c.php?g=572612&p=3948772", category: "Resources", description: "Research guides for cybersecurity" },
  { name: "BrainStation Analyst Tools", url: "https://brainstation.io/career-guides/what-tools-do-cybersecurity-analysts-use", category: "Resources", description: "Popular tools used by analysts" },
  { name: "Reddit: Online Tools", url: "https://www.reddit.com/r/cybersecurity/comments/126nc7f/cyber_security_online_tools/", category: "Community", description: "Community thread sharing online tools" },
  { name: "Reddit: Cybersecurity Tools", url: "https://www.reddit.com/r/cybersecurity/comments/182tkoo/cybersecurity_tools/", category: "Community", description: "Discussion of cybersecurity tools" },
  { name: "Acunetix", url: "https://www.acunetix.com/", category: "Tools", description: "Automated web vulnerability scanner" },
  { name: "WPScan", url: "https://wpscan.com/", category: "Tools", description: "WordPress security scanning tool" },
  { name: "OpenVAS", url: "https://www.openvas.org/", category: "Tools", description: "Open-source vulnerability scanning platform" },
  { name: "OSSEC", url: "https://www.ossec.net/", category: "Tools", description: "Host-based intrusion detection system" },
  { name: "Binwalk", url: "https://github.com/ReFirmLabs/binwalk", category: "Tools", description: "Firmware analysis and extraction tool" },
  { name: "Foremost", url: "https://foremost.sourceforge.net/", category: "Tools", description: "File carving tool for data recovery" },
  { name: "EnCase", url: "https://www.guidancesoftware.com/encase", category: "Tools", description: "Digital forensics and e‑discovery suite" },
  { name: "KeePass", url: "https://keepass.info/", category: "Tools", description: "Open-source password manager" },
  { name: "Sleuth Kit", url: "https://www.sleuthkit.org/", category: "Tools", description: "File system forensic analysis toolkit" },
  { name: "Hellbound Hackers", url: "https://www.hellboundhackers.org/", category: "Labs & Practice", description: "Practice challenges and tutorials" },
  { name: "CyberDefenders", url: "https://cyberdefenders.org/", category: "Labs & Practice", description: "Blue‑team labs and challenges" },
  { name: "NASS Resource Guide", url: "https://www.nass.org/sites/default/files/Cybersecurity/8.24.20_NASS_Cyber_Resource_Guide.pdf", category: "Helpful Sites", description: "US election administrators cybersecurity guide" },
  { name: "Reddit r/blackhat", url: "https://www.reddit.com/r/blackhat/", category: "Community", description: "Discussion of offensive security topics" },
  { name: "StationX", url: "https://stationx.net/", category: "Community", description: "Training and community hub" },
  { name: "AntiOnline Forum", url: "https://antionline.com/", category: "Community", description: "Long‑standing security discussion forum" },
  { name: "BleepingComputer Forums", url: "https://www.bleepingcomputer.com/forums/", category: "Community", description: "Tech support and security discussions" },
  { name: "0x00sec", url: "https://0x00sec.org/", category: "Community", description: "Hacker community and write‑ups" },
  { name: "Spiceworks Community", url: "https://community.spiceworks.com/", category: "Community", description: "IT pros community including security" },
  { name: "TechRepublic Forums", url: "https://www.techrepublic.com/forums/", category: "Community", description: "Technology and security discussion" },
  { name: "Wilders Security Forums", url: "https://www.wilderssecurity.com/", category: "Community", description: "Privacy and security software forum" },
  { name: "ESET Security Forum", url: "https://forum.eset.com/", category: "Community", description: "Security product discussions and help" },
  { name: "Cisco Community", url: "https://community.cisco.com/", category: "Community", description: "Cisco networking and security community" },
  { name: "Palo Alto LIVE Community", url: "https://live.paloaltonetworks.com/", category: "Community", description: "Palo Alto Networks user community" },
  { name: "CryptBB", url: "https://cryptbb.gq/", category: "Community", description: "Cybersecurity discussions" },
  { name: "Dread", url: "https://dread.so/", category: "Community", description: "Security community" },
  { name: "Virtual Cyber Labs", url: "https://virtualcyberlabs.com/", category: "Resources", description: "Learning resources and labs" },
  { name: "GoAnywhere Forum List", url: "https://www.goanywhere.com/blog/45-cyber-security-user-groups-forums-and-communities-to-join", category: "Resources", description: "Curated list of security communities" },
  { name: "USD Top Security Blogs", url: "https://onlinedegrees.sandiego.edu/top-cyber-security-blogs-websites/", category: "Resources", description: "Curated list of top security blogs" },
  { name: "InfosecLabs Tools PDF", url: "https://infoseclabs.io/wp-content/uploads/simple-file-list/70-Coprehensive-Cybersecurity-Tools.pdf", category: "Resources", description: "Comprehensive tools PDF" },
  { name: "RecordedFuture Practice Sites", url: "https://www.recordedfuture.com/threat-intelligence-101/vulnerability-management-threat-hunting/vulnerable-websites-for-penetration-testing", category: "Resources", description: "List of sites for pentesting practice" },
  { name: "Lumifi OSS Security", url: "https://www.lumificyber.com/blog/free-open-source-software-cybersecurity/", category: "Resources", description: "Open‑source cybersecurity software roundup" },
  { name: "StationX Forums List", url: "https://www.stationx.net/cyber-security-forums/", category: "Resources", description: "Directory of security forums" },
  { name: "VirtualCyberLabs Top Tools 2025", url: "https://virtualcyberlabs.com/2025-top-tools-for-web-application-security-testing/", category: "Resources", description: "Web app security tools roundup" }

  ,{ name: "FTK Forensic Toolkit", url: "https://www.exterro.com/digital-forensics-software/forensic-toolkit", category: "Digital Forensics (Commercial)", description: "Industry-standard suite for forensic analysis" }
  ,{ name: "Magnet AXIOM", url: "https://www.magnetforensics.com/", category: "Digital Forensics (Commercial)", description: "Evidence collection and analysis across devices and cloud" }
  ,{ name: "X-Ways Forensics", url: "https://www.x-ways.net/forensics/", category: "Digital Forensics (Commercial)", description: "Efficient forensic analysis, imaging, and recovery" }
  ,{ name: "Cellebrite", url: "https://www.cellebrite.com/", category: "Digital Forensics (Commercial)", description: "Mobile device data extraction and analysis" }
  ,{ name: "ProDiscover Pro", url: "https://www.prodiscover.com/", category: "Digital Forensics (Commercial)", description: "Computer and mobile investigations toolkit" }
  ,{ name: "Belkasoft X", url: "https://belkasoft.com/", category: "Digital Forensics (Commercial)", description: "Encrypted data extraction and complex investigation support" }
  ,{ name: "PALADIN", url: "https://www.paladinforensics.com/", category: "Digital Forensics (Commercial)", description: "Forensic OS for acquisition and analysis" }
  ,{ name: "SandBlast Threat Extraction", url: "https://www.checkpoint.com/sandblast/", category: "Digital Forensics (Commercial)", description: "Advanced threat defense and content sanitization" }
  ,{ name: "SIFT Workstation", url: "https://www.sans.org/tools/sift-workstation/", category: "Digital Forensics (Open-Source)", description: "DFIR Linux distribution by SANS" }
  ,{ name: "CSI Linux", url: "https://www.csilinux.com/", category: "Digital Forensics (Open-Source)", description: "User-friendly forensic distro with case management" }
  ,{ name: "Remnux", url: "https://remnux.org/", category: "Digital Forensics (Open-Source)", description: "Linux distro for malware analysis and reverse engineering" }
  ,{ name: "CAINE", url: "https://www.caine-live.net/", category: "Digital Forensics (Open-Source)", description: "Comprehensive forensic environment" }
  ,{ name: "GRML-Forensic", url: "https://grml.org/forensic/", category: "Digital Forensics (Open-Source)", description: "Live Linux distribution for forensics" }
  ,{ name: "bitscout", url: "https://github.com/desaster/bitscout", category: "Digital Forensics (Open-Source)", description: "LiveCD/USB for remote forensic acquisition" }
  ,{ name: "Santoku Linux", url: "https://santoku-linux.com/", category: "Digital Forensics (Open-Source)", description: "Mobile forensics, analysis, and security" }
  ,{ name: "FTK Imager", url: "https://accessdata.com/product-download/ftk-imager/", category: "Digital Forensics (Other)", description: "Free tool for previewing and imaging data" }
  ,{ name: "ForensicFocus OSS roundup", url: "https://www.forensicfocus.com/articles/open-source-solutions-for-digital-forensic-investigators/", category: "Digital Forensics (Other)", description: "Open-source solutions for forensic investigators" }
  ,{ name: "Cobalt Strike", url: "https://www.cobaltstrike.com/", category: "Red Team (Commercial)", description: "Professional red teaming and post-exploitation platform" }
  ,{ name: "FireCompass", url: "https://firecompass.com/", category: "Red Team (Commercial)", description: "Continuous automated red teaming and ASM" }
  ,{ name: "Synack Red Team", url: "https://www.synack.com/red-team/", category: "Red Team (Commercial)", description: "Ethical hackers community for red team engagements" }
  ,{ name: "Social-Engineer Toolkit (SET)", url: "https://github.com/trustedsec/social-engineer-toolkit", category: "Red Team (Open-Source)", description: "Framework for social engineering attack simulations" }
  ,{ name: "Empire", url: "https://github.com/BC-SECURITY/Empire", category: "Red Team (Open-Source)", description: "Post-exploitation framework for maintaining access" }
  ,{ name: "BloodHound", url: "https://github.com/BloodHoundAD/BloodHound", category: "Red Team (Open-Source)", description: "Visualize and analyze AD attack paths" }
  ,{ name: "Responder", url: "https://github.com/lgandx/Responder", category: "Red Team (Open-Source)", description: "LLMNR/NBT-NS/MDNS poisoner for credential capture" }
  ,{ name: "BeEF", url: "https://beefproject.com/", category: "Red Team (Open-Source)", description: "Browser Exploitation Framework for client-side attacks" }
  ,{ name: "Hydra", url: "https://github.com/vanhauser-thc/thc-hydra", category: "Red Team (Open-Source)", description: "Fast network login cracker" }
  ,{ name: "Ncat (Netcat)", url: "https://nmap.org/ncat/", category: "Red Team (Open-Source)", description: "Versatile networking utility for connections and relays" }
  ,{ name: "Veil Framework", url: "https://github.com/Veil-Framework/Veil", category: "Red Team (Open-Source)", description: "Payload generation and AV-evasion framework" }
  ,{ name: "Mimikatz", url: "https://github.com/gentilkiwi/mimikatz", category: "Red Team (Open-Source)", description: "Credential extraction and Windows post-exploitation" }
  ,{ name: "Recon-ng", url: "https://github.com/lanmaster53/recon-ng", category: "Red Team (Open-Source)", description: "Modular web reconnaissance framework" }
  ,{ name: "Snort", url: "https://www.snort.org/", category: "Blue Team (Open-Source)", description: "Network IDS/IPS" }
  ,{ name: "Elastic (ELK Stack)", url: "https://www.elastic.co/", category: "Blue Team (Open-Source)", description: "Search, logs, and security analytics" }
  ,{ name: "Arkime", url: "https://arkime.com/", category: "Blue Team (Open-Source)", description: "Full-packet capture and search" }
  ,{ name: "Security Onion", url: "https://securityonion.net/", category: "Blue Team (Open-Source)", description: "Monitoring, intrusion detection, and IR" }
  ,{ name: "GRR Rapid Response", url: "https://grr-response.readthedocs.io/", category: "Blue Team (Open-Source)", description: "Incident response at scale" }
  ,{ name: "HELK", url: "https://github.com/Cyb3rWard0g/HELK", category: "Blue Team (Open-Source)", description: "Threat hunting and analytics platform" }
  ,{ name: "Microsoft Sentinel", url: "https://www.microsoft.com/en-us/security/business/microsoft-sentinel", category: "Blue Team (Commercial)", description: "Cloud-native SIEM and SOAR" }
  ,{ name: "LogRhythm", url: "https://www.logrhythm.com/", category: "Blue Team (Commercial)", description: "SIEM for detection and response" }
  ,{ name: "AlienVault USM", url: "https://www.alienvault.com/", category: "Blue Team (Commercial)", description: "Unified security management platform" }
  ,{ name: "IBM QRadar", url: "https://www.ibm.com/security/qradar", category: "Blue Team (Commercial)", description: "SIEM for threat detection and compliance" }
  ,{ name: "Blue Team Labs Online", url: "https://blueteamlabs.online/", category: "Blue Team (Labs)", description: "Gamified investigations and challenges" }
  ,{ name: "LetsDefend", url: "https://letsdefend.io/", category: "Blue Team (Labs)", description: "Hands-on SOC training platform" }
  ,{ name: "MobSF", url: "https://github.com/MobSF/Mobile-Security-Framework-MobSF", category: "Mobile Security (Open-Source)", description: "Automated security testing for Android/iOS apps" }
  ,{ name: "Androguard", url: "https://github.com/androguard/androguard", category: "Mobile Security (Open-Source)", description: "Reverse engineering and malware analysis for Android" }
  ,{ name: "APKTool", url: "https://ibotpeaches.github.io/Apktool/", category: "Mobile Security (Open-Source)", description: "Decompile and rebuild Android APKs" }
  ,{ name: "Jadx", url: "https://github.com/skylot/jadx", category: "Mobile Security (Open-Source)", description: "Decompiler for Android apps" }
  ,{ name: "Frida", url: "https://frida.re/", category: "Mobile Security (Open-Source)", description: "Dynamic instrumentation toolkit" }
  ,{ name: "Cutter", url: "https://cutter.re/", category: "Mobile Security (Open-Source)", description: "Cross-platform RE GUI (radare2)" }
  ,{ name: "iRET", url: "https://github.com/nowsecure/iret", category: "Mobile Security (Open-Source)", description: "iOS reverse engineering toolkit" }
  ,{ name: "Checkmarx Mobile", url: "https://www.checkmarx.com/", category: "Mobile Security (Commercial)", description: "Static analysis for mobile apps" }
  ,{ name: "NowSecure", url: "https://www.nowsecure.com/", category: "Mobile Security (Commercial)", description: "Mobile app security testing and compliance" }
]
  const urlFavicon = u => {
  try {
    const d = new URL(u).origin
    return "https://www.google.com/s2/favicons?sz=64&domain_url=" + d
  } catch {
    return "https://www.google.com/s2/favicons?sz=64&domain_url=" + u
  }
}
const uniq = a => Array.from(new Set(a))
const categories = uniq(resources.map(r => r.category)).sort()
const state = { category: "All", q: "" }
const el = {
  search: document.getElementById("search"),
  categories: document.getElementById("categories"),
  grid: document.getElementById("grid"),
  countTotal: document.getElementById("countTotal"),
  countShown: document.getElementById("countShown"),
  activeCategory: document.getElementById("activeCategory")
}
const renderCategories = () => {
  const cats = ["All", ...categories]
  el.categories.innerHTML = ""
  cats.forEach(c => {
    const chip = document.createElement("button")
    chip.className = "chip" + (c === state.category ? " active" : "")
    chip.textContent = c
    chip.onclick = () => {
      state.category = c
      renderCategories()
      renderGrid()
    }
    el.categories.appendChild(chip)
  })
}
const match = (r, q) => {
  if (!q) return true
  const s = q.toLowerCase()
  return r.name.toLowerCase().includes(s) || r.description.toLowerCase().includes(s) || r.url.toLowerCase().includes(s) || r.category.toLowerCase().includes(s)
}
const filtered = () => {
  const byCat = state.category === "All" ? resources : resources.filter(r => r.category === state.category)
  return byCat.filter(r => match(r, state.q))
}
const renderGrid = () => {
  const list = filtered()
  el.grid.innerHTML = ""
  list.forEach(r => {
    const card = document.createElement("article")
    card.className = "card"
    const thumb = document.createElement("div")
    thumb.className = "thumb"
    const img = document.createElement("img")
    img.src = urlFavicon(r.url)
    img.alt = r.name
    thumb.appendChild(img)
    const info = document.createElement("div")
    info.className = "info"
    const name = document.createElement("div")
    name.className = "name"
    name.textContent = r.name
    const desc = document.createElement("div")
    desc.className = "desc"
    desc.textContent = r.description
    const tags = document.createElement("div")
    tags.className = "tags"
    const tag = document.createElement("span")
    tag.className = "tag"
    tag.textContent = r.category
    tags.appendChild(tag)
    const link = document.createElement("a")
    link.className = "link"
    link.href = r.url
    link.target = "_blank"
    link.rel = "noopener noreferrer"
    info.appendChild(name)
    info.appendChild(desc)
    info.appendChild(tags)
    card.appendChild(thumb)
    card.appendChild(info)
    card.appendChild(link)
    el.grid.appendChild(card)
  })
  el.countTotal.textContent = resources.length
  el.countShown.textContent = list.length
  el.activeCategory.textContent = state.category
}
const init = () => {
  renderCategories()
  renderGrid()
  el.search.oninput = e => {
    state.q = e.target.value
    renderGrid()
  }
  document.addEventListener("keydown", e => {
    if (e.key === "/") {
      e.preventDefault()
      el.search.focus()
    }
  })
}
init()
