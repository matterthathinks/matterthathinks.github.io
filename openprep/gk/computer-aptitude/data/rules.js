// Computer Aptitude — 6 canonical topics seeded from Banking_Exams_Computer_Mastery_Cheat_Sheet.html (incl. complete A–Z table)
window.SITE_RULES = [
  {
    "id": 1,
    "slug": "hardware-os",
    "title": "Hardware, Memory & OS",
    "trick": "Memory speed ladder: Registers → L1/L2/L3 Cache (SRAM) → RAM (DRAM) → NVMe SSD → SATA SSD → HDD → Optical → Tape. Remember: SRAM uses flip-flops (no refresh), DRAM uses capacitors (needs refresh), EPROM = UV light, EEPROM/Flash = electric.",
    "formulas": [
      {
        "label": "Exam Weightage Snapshot (Mains Stage Only)",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Exam (Mains)</th><th>Section</th><th>Computer Weightage</th></tr></thead><tbody><tr><td><strong>IBPS Clerk / PO &amp; SBI PO</strong></td><td>Reasoning &amp; Computer Aptitude</td><td><strong>0–8 Qs</strong> — Logic-heavy: binary coding, flowcharts, basic theory</td></tr><tr><td><strong>SBI Clerk Mains</strong></td><td>Reasoning &amp; Computer Aptitude</td><td><strong>0–3 Qs</strong> — Mostly negligible pure theory</td></tr><tr><td><strong>IBPS RRB Clerk / Scale-I</strong></td><td>Computer Knowledge (standalone)</td><td><strong>40 Qs / 20 Marks</strong> (0.5/Q) — 100% pure theory</td></tr><tr><td><strong>RBI Assistant Mains</strong></td><td>Computer Knowledge (standalone)</td><td><strong>40 Qs / 40 Marks</strong> (1/Q, 20 min) — Major rank-decider</td></tr></tbody></table></div>"
      },
      {
        "label": "Five Generations of Computers",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Gen</th><th>Period</th><th>Core Component</th><th>Language / Examples</th></tr></thead><tbody><tr><td><strong>1st</strong></td><td>1940–56</td><td><strong>Vacuum Tubes</strong></td><td>Machine (0s &amp; 1s) · ENIAC, EDVAC, EDSAC, UNIVAC I</td></tr><tr><td><strong>2nd</strong></td><td>1956–63</td><td><strong>Transistors</strong> (Bell Labs)</td><td>Assembly, FORTRAN, COBOL · IBM 1401, CDC 1604</td></tr><tr><td><strong>3rd</strong></td><td>1964–71</td><td><strong>Integrated Circuits (ICs)</strong></td><td>BASIC, Pascal, C · IBM 360/370, PDP-8/11</td></tr><tr><td><strong>4th</strong></td><td>1971–Now</td><td><strong>VLSI Microprocessors</strong></td><td>C++, SQL, GUI OS · IBM PC, Macintosh, CRAY-1</td></tr><tr><td><strong>5th</strong></td><td>Present+</td><td><strong>ULSI &amp; AI</strong></td><td>Python, NLP, Parallel/Quantum · Watson, AI HPCs</td></tr></tbody></table></div>"
      },
      {
        "label": "History & Pioneer Anchors",
        "html": "<strong>Pascal (1642):</strong> Pascaline · <strong>Babbage:</strong> Father of Computer (Analytical Engine); <strong>Ada Lovelace</strong> = 1st programmer · <strong>Hollerith (1890):</strong> Punched cards (→ IBM) · <strong>Turing (1936):</strong> Father of Modern CS &amp; AI · <strong>ENIAC (1945–46):</strong> Eckert &amp; Mauchly · <strong>Von Neumann:</strong> Stored-program concept · <strong>Intel 4004 (1971):</strong> 1st 4-bit microprocessor."
      },
      {
        "label": "CPU Registers, Buses & Boot Firmware",
        "html": "<strong>ALU:</strong> Arithmetic (+, −, ×, ÷) &amp; logic (&lt;, &gt;, AND/OR/NOT) · <strong>CU:</strong> Fetch → Decode → Execute → Store.<br><strong>Registers:</strong> <code>PC</code> (next instruction addr), <code>MAR</code> (active addr), <code>MBR/MDR</code> (data), <code>IR</code> (current instruction), <code>AC</code> (ALU result).<br><strong>Buses:</strong> Address = <em>unidirectional</em> · Data &amp; Control = <em>bidirectional</em>.<br><strong>BIOS (ROM/Flash):</strong> Runs <strong>POST</strong> · <strong>CMOS</strong> battery keeps clock &amp; settings."
      },
      {
        "label": "I/O, Printers & Ports Quick Map",
        "html": "<strong>Scanners:</strong> <code>MICR</code> (9-digit iron-oxide cheque code), <code>OMR</code> (exam bubbles), <code>OCR</code> (editable text), <code>BCR</code>/<code>QR</code>.<br><strong>Printers:</strong> <em>Impact</em> (noisy, ribbon): Dot Matrix, Daisy Wheel, Line/Drum · <em>Non-Impact</em> (quiet): Inkjet, Laser (toner+drum+fuser), Thermal (ATM receipts).<br><strong>Ports:</strong> <code>VGA</code> (15-pin analog video), <code>HDMI</code> (audio+video), <code>RJ-45</code> (8-pin Ethernet), <code>RJ-11</code> (phone), <code>USB</code> (hot-swappable)."
      },
      {
        "label": "Memory Hierarchy & Storage Units",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Unit</th><th>Value</th><th>Power</th><th>Optical / RAM Note</th></tr></thead><tbody><tr><td>1 Nibble / 1 Byte</td><td>4 bits / 8 bits</td><td>2<sup>2</sup> / 2<sup>3</sup> bits</td><td>1 Byte = 1 ASCII char</td></tr><tr><td>1 KB / 1 MB / 1 GB</td><td>1,024 B / KB / MB</td><td>2<sup>10</sup> / 2<sup>20</sup> / 2<sup>30</sup> B</td><td>CD = <strong>700 MB</strong> · DVD = <strong>4.7 GB</strong></td></tr><tr><td>1 TB / 1 PB</td><td>1,024 GB / TB</td><td>2<sup>40</sup> / 2<sup>50</sup> B</td><td>Blu-ray = <strong>25 GB</strong> (Single) / <strong>50 GB</strong> (Dual)</td></tr><tr><td>1 EB / 1 ZB / 1 YB</td><td>1,024 PB / EB / ZB</td><td>2<sup>60</sup> / 2<sup>70</sup> / 2<sup>80</sup> B</td><td>SRAM (Flip-Flops) &gt; DRAM (Capacitors)</td></tr></tbody></table></div>"
      },
      {
        "label": "Translators, OS Concepts & File Extensions",
        "html": "<strong>Compiler</strong> (whole program at once; C/C++) vs <strong>Interpreter</strong> (line-by-line; Python/JS) vs <strong>Assembler</strong> (mnemonics).<br><strong>Cold Boot</strong> (power-off start) vs <strong>Warm Boot</strong> (restart / <code>Ctrl+Alt+Del</code>).<br><strong>Deadlock (Coffman 4):</strong> Mutual Exclusion, Hold &amp; Wait, No Preemption, Circular Wait.<br><strong>Spooling:</strong> Buffer queue for print jobs · <strong>Virtual Memory:</strong> HDD/SSD paging extension of RAM.<br><strong>Extensions:</strong> <code>.docx</code>, <code>.xlsx</code>, <code>.pptx</code>, <code>.accdb</code>, <code>.csv</code>, <code>.rtf</code>, <code>.exe</code>, <code>.bat</code>, <code>.apk</code>, <code>.jpg</code> (lossy), <code>.png</code> (lossless), <code>.svg</code> (vector)."
      }
    ]
  },
  {
    "id": 2,
    "slug": "networking-internet",
    "title": "Networking & Internet",
    "trick": "Top-down OSI mnemonic (Layers 7 → 1): 'All People Seem To Need Data Processing'. Devices anchor by layer: Hub/Repeater/Modem = L1 · Switch/Bridge/NIC = L2 (MAC/Frame) · Router = L3 (IP/Packet).",
    "formulas": [
      {
        "label": "OSI 7-Layer Model (PDU, Devices & Protocols)",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>L</th><th>Layer</th><th>PDU</th><th>Core Function / Devices &amp; Protocols</th></tr></thead><tbody><tr><td><strong>7</strong></td><td>Application</td><td>Data / Msg</td><td>HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, Telnet, SNMP</td></tr><tr><td><strong>6</strong></td><td>Presentation</td><td>Data</td><td>Encryption, compression, translation · SSL/TLS, JPEG, ASCII, MIME</td></tr><tr><td><strong>5</strong></td><td>Session</td><td>Data</td><td>Dialog/session management · NetBIOS, RPC, PPTP</td></tr><tr><td><strong>4</strong></td><td>Transport</td><td>Segment / Datagram</td><td><strong>TCP</strong> (reliable, connection-oriented) · <strong>UDP</strong> (fast, connectionless)</td></tr><tr><td><strong>3</strong></td><td>Network</td><td>Packet</td><td>IP addressing &amp; routing · <strong>Router</strong>, L3 Switch, IPv4/IPv6, ICMP, ARP</td></tr><tr><td><strong>2</strong></td><td>Data Link</td><td>Frame</td><td>MAC addressing &amp; framing · <strong>Switch, Bridge, NIC</strong> · IEEE 802.3 / 802.11</td></tr><tr><td><strong>1</strong></td><td>Physical</td><td>Bits</td><td>Raw bitstream · <strong>Hub, Repeater, Modem</strong>, cables (fiber/coax/twisted pair)</td></tr></tbody></table></div>"
      },
      {
        "label": "IPv4 vs IPv6 vs MAC Bit Lengths",
        "html": "<strong>IPv4:</strong> <strong>32-bit</strong> (4 bytes, dotted-decimal). Classes: A (1–126), B (128–191), C (192–223) · <code>127.0.0.1</code> = Loopback/Localhost.<br><strong>IPv6:</strong> <strong>128-bit</strong> (16 bytes, 8 hex groups).<br><strong>MAC Address:</strong> <strong>48-bit</strong> (6 bytes, burned-in hex physical address on NIC)."
      },
      {
        "label": "Topologies & IEEE 802.x Standards",
        "html": "<strong>Full Mesh links:</strong> <code>n(n − 1) / 2</code> (e.g., 6 nodes → 15 cables).<br><strong>Star:</strong> Central switch/hub (most common LAN) · <strong>Bus:</strong> Single backbone · <strong>Ring:</strong> Closed loop token · <strong>Tree:</strong> Star-bus hierarchy.<br><strong>IEEE:</strong> <code>802.3</code> Ethernet · <code>802.11</code> Wi-Fi · <code>802.15</code> Bluetooth (WPAN) · <code>802.16</code> WiMAX."
      }
    ]
  },
  {
    "id": 3,
    "slug": "dbms-sql",
    "title": "DBMS & SQL",
    "trick": "Don't swap Degree & Cardinality: Degree = Columns (Attributes — think alphabetical 'C' vs 'D'), Cardinality = Rows (Tuples). TRUNCATE is DDL (keeps schema, wipes rows fast); DELETE is DML.",
    "formulas": [
      {
        "label": "RDBMS Terminology & Key Hierarchy",
        "html": "<strong>Table</strong> = Relation · <strong>Row</strong> = Tuple / Record · <strong>Column</strong> = Attribute / Field.<br><strong>Degree:</strong> Number of columns · <strong>Cardinality:</strong> Number of rows.<br><strong>Super Key:</strong> Any unique row identifier · <strong>Candidate Key:</strong> Minimal super key · <strong>Primary Key (PK):</strong> Chosen candidate key (unique &amp; <strong>NOT NULL</strong>) · <strong>Alternate Key:</strong> Unchosen candidate keys · <strong>Foreign Key (FK):</strong> References another table's PK (<em>Referential Integrity</em>)."
      },
      {
        "label": "SQL Sub-Languages (DDL / DML / DQL / DCL / TCL)",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Group</th><th>Full Form</th><th>Commands</th></tr></thead><tbody><tr><td><strong>DDL</strong></td><td>Data Definition Language</td><td><code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>, <code>RENAME</code></td></tr><tr><td><strong>DML</strong></td><td>Data Manipulation Language</td><td><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code></td></tr><tr><td><strong>DQL</strong></td><td>Data Query Language</td><td><code>SELECT</code></td></tr><tr><td><strong>DCL</strong></td><td>Data Control Language</td><td><code>GRANT</code>, <code>REVOKE</code></td></tr><tr><td><strong>TCL</strong></td><td>Transaction Control Language</td><td><code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code></td></tr></tbody></table></div>"
      },
      {
        "label": "ACID Transaction Properties",
        "html": "<strong>A</strong>tomicity (all-or-nothing) · <strong>C</strong>onsistency (valid state transitions) · <strong>I</strong>solation (concurrent txns don't collide) · <strong>D</strong>urability (committed writes persist even after power loss)."
      }
    ]
  },
  {
    "id": 4,
    "slug": "ms-office-shortcuts",
    "title": "MS Office & Shortcuts",
    "trick": "Zoom trap: Word max = 500%, while Excel & PowerPoint max = 400%. Function keys: F2 = edit/rename · F4 = repeat / lock $ · F5 = Slide Show start (Shift+F5 = current) · F7 = spell check · F12 = Save As.",
    "formulas": [
      {
        "label": "MS Word, Excel & PowerPoint Limits",
        "html": "<strong>Word:</strong> Font dropdown <strong>8–72 pt</strong> (manual <strong>1–1,638 pt</strong>) · Zoom <strong>10–500%</strong> · <em>Gutter Margin</em> = binding-edge space · <em>Drop Cap</em> = 3 lines default · <em>Mail Merge</em> = Main Doc + Data Source.<br><strong>Excel (2007–365):</strong> <strong>1,048,576 rows</strong> (2<sup>20</sup>) × <strong>16,384 cols</strong> (2<sup>14</sup>, <code>A</code> to <code>XFD</code>) · Zoom <strong>10–400%</strong> · Text left-aligned, numbers/dates right-aligned.<br><strong>PowerPoint:</strong> Zoom <strong>10–400%</strong> · <em>Slide Master</em> = global theme/logo control · Views: Normal, Outline, Slide Sorter, Notes Page, Reading, Slide Show."
      },
      {
        "label": "Excel Cell Referencing, Functions & Errors",
        "html": "<strong>Refs (cycle via <code>F4</code>):</strong> <code>A1</code> Relative · <code>$A$1</code> Absolute · <code>$A1</code> / <code>A$1</code> Mixed.<br><strong>Functions:</strong> <code>=COUNT()</code> (numbers only) vs <code>=COUNTA()</code> (all non-empty) · <code>=TODAY()</code> (date) vs <code>=NOW()</code> (date+time) · <code>=VLOOKUP()</code> · <code>=TRIM()</code> · <code>=IF()</code>.<br><strong>Errors:</strong> <code>#DIV/0!</code> (÷0) · <code>#NAME?</code> (misspelled fn) · <code>#VALUE!</code> (wrong type) · <code>#REF!</code> (deleted cell) · <code>####</code> (col too narrow)."
      },
      {
        "label": "Master Keyboard Shortcuts Table",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Shortcut</th><th>Action</th><th>Shortcut</th><th>Action</th></tr></thead><tbody><tr><td><code>F1</code> / <code>F2</code></td><td>Help / Rename (Win) or Edit cell (Excel)</td><td><code>Ctrl + K</code> / <code>H</code></td><td>Insert Hyperlink / Find &amp; Replace</td></tr><tr><td><code>F4</code></td><td>Repeat action / Toggle <code>$</code> ref (Excel)</td><td><code>Ctrl + E/L/R/J</code></td><td>Center / Left / Right / Justify (Word)</td></tr><tr><td><code>F5</code> / <code>Shift+F5</code></td><td>Slide Show start / from <strong>current slide</strong></td><td><code>Ctrl + ;</code> / <code>+Shift+;</code></td><td>Insert Date / Time (Excel)</td></tr><tr><td><code>F7</code> / <code>Shift+F7</code></td><td>Spell Check / Thesaurus (Word)</td><td><code>Alt + Enter</code></td><td>Line break inside <strong>same Excel cell</strong></td></tr><tr><td><code>F11</code> / <code>F12</code></td><td>Chart sheet (Excel) / <strong>Save As</strong></td><td><code>Ctrl + M</code> / <code>D</code></td><td>New Slide (PPT) / Duplicate (PPT) or Font (Word)</td></tr><tr><td><code>Shift + F3</code></td><td>Change text case (Word)</td><td><code>Ctrl+Shift+Esc</code></td><td>Windows Task Manager directly</td></tr><tr><td><code>Shift + Delete</code></td><td>Permanent delete (skip Recycle Bin)</td><td><code>Win + D</code> / <code>L</code></td><td>Show Desktop / Lock PC</td></tr><tr><td><code>Ctrl+Shift+N</code></td><td>New Folder (Explorer) / Incognito (Chrome)</td><td><code>Ctrl+Shift+L</code></td><td>AutoFilter (Excel) / Bullet list (Word)</td></tr></tbody></table></div>"
      }
    ]
  },
  {
    "id": 5,
    "slug": "cyber-security-protocols",
    "title": "Cyber Security & Protocols",
    "trick": "Email port direction trap: SMTP (25) PUSHES/SENDS mail out · POP3 (110) pulls & deletes · IMAP (143) syncs across devices. Malware trap: Virus needs a host + click, Worm self-replicates solo, Trojan disguises (no self-replication).",
    "formulas": [
      {
        "label": "Essential Protocols & Default Port Numbers",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Protocol</th><th>Port</th><th>Purpose</th></tr></thead><tbody><tr><td><strong>FTP</strong></td><td>20 / 21</td><td>File Transfer (20 Data, 21 Control)</td></tr><tr><td><strong>SSH / Telnet</strong></td><td>22 / 23</td><td>Encrypted remote login / Unencrypted terminal</td></tr><tr><td><strong>SMTP</strong></td><td>25</td><td>Simple Mail Transfer — <strong>sending</strong> outgoing email</td></tr><tr><td><strong>DNS / DHCP</strong></td><td>53 / 67–68</td><td>Domain → IP lookup / Auto dynamic IP assignment</td></tr><tr><td><strong>HTTP / HTTPS</strong></td><td>80 / 443</td><td>Web browsing (443 adds SSL/TLS encryption)</td></tr><tr><td><strong>POP3 / IMAP</strong></td><td>110 / 143</td><td>Download &amp; delete mail / Multi-device mail sync</td></tr></tbody></table></div>"
      },
      {
        "label": "Malware & Cyber Attack Glossary",
        "html": "<strong>Virus</strong> (needs host file + human run) · <strong>Worm</strong> (standalone, self-replicates) · <strong>Trojan Horse</strong> (disguised, creates backdoor, no self-replication) · <strong>Ransomware</strong> (encrypts files for ransom, e.g., WannaCry) · <strong>Spyware / Keylogger</strong> (captures keystrokes) · <strong>Phishing / Vishing / Smishing</strong> (fake email / voice / SMS) · <strong>Spoofing</strong> (faked IP/MAC/sender) · <strong>DDoS</strong> (botnet traffic flood) · <strong>Firewall</strong> (traffic filter barrier)."
      },
      {
        "label": "Digital Banking Tech & Core Abbreviations",
        "html": "<strong>CBS:</strong> Core Banking Solution (Infosys <em>Finacle</em>, TCS <em>BaNCS</em>) · <strong>NPCI:</strong> UPI, RuPay, IMPS, AePS, NACH, BBPS, FASTag.<br><strong>Must-know full forms:</strong> <code>ASCII</code> (American Standard Code for Information Interchange) · <code>BIOS</code> (Basic Input Output System) · <code>CAPTCHA</code> (Completely Automated Public Turing test...) · <code>CMOS</code> (Complementary Metal-Oxide-Semiconductor) · <code>ISDN</code> (Integrated Services Digital Network) · <code>MIME</code> (Multipurpose Internet Mail Extensions) · <code>RAID</code> (Redundant Array of Independent Disks) · <code>SSL/TLS</code> (Secure Sockets / Transport Layer Security) · <code>UPS</code> (Uninterruptible Power Supply) · <code>VLSI/ULSI</code> (Very / Ultra Large Scale Integration) · <code>VPN</code> (Virtual Private Network) · <code>WYSIWYG</code> (What You See Is What You Get)."
      },
      {
        "label": "Complete A–Z Computer Abbreviations Table (58 Acronyms)",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Acronym</th><th>Full Form</th><th>Acronym</th><th>Full Form</th></tr></thead><tbody><tr><td><strong>ALU</strong></td><td>Arithmetic Logic Unit</td><td><strong>MAN</strong></td><td>Metropolitan Area Network</td></tr><tr><td><strong>ASCII</strong></td><td>American Standard Code for Information Interchange</td><td><strong>MICR</strong></td><td>Magnetic Ink Character Recognition</td></tr><tr><td><strong>BASIC</strong></td><td>Beginner's All-purpose Symbolic Instruction Code</td><td><strong>MIME</strong></td><td>Multipurpose Internet Mail Extensions</td></tr><tr><td><strong>BIOS</strong></td><td>Basic Input Output System</td><td><strong>MODEM</strong></td><td>Modulator-Demodulator</td></tr><tr><td><strong>CAD / CAM</strong></td><td>Computer-Aided Design / Manufacturing</td><td><strong>NIC</strong></td><td>Network Interface Card</td></tr><tr><td><strong>CAPTCHA</strong></td><td>Completely Automated Public Turing test to tell Computers and Humans Apart</td><td><strong>OCR / OMR</strong></td><td>Optical Character / Mark Recognition</td></tr><tr><td><strong>CMOS</strong></td><td>Complementary Metal-Oxide-Semiconductor</td><td><strong>OSI</strong></td><td>Open Systems Interconnection</td></tr><tr><td><strong>COBOL</strong></td><td>Common Business-Oriented Language</td><td><strong>PAN</strong></td><td>Personal Area Network</td></tr><tr><td><strong>DBMS</strong></td><td>Database Management System</td><td><strong>PDF</strong></td><td>Portable Document Format</td></tr><tr><td><strong>DHCP</strong></td><td>Dynamic Host Configuration Protocol</td><td><strong>POST</strong></td><td>Power-On Self-Test</td></tr><tr><td><strong>DNS</strong></td><td>Domain Name System</td><td><strong>PROM</strong></td><td>Programmable Read-Only Memory</td></tr><tr><td><strong>DPI</strong></td><td>Dots Per Inch</td><td><strong>RAID</strong></td><td>Redundant Array of Independent Disks</td></tr><tr><td><strong>EEPROM</strong></td><td>Electrically Erasable Programmable ROM</td><td><strong>RDBMS</strong></td><td>Relational DBMS</td></tr><tr><td><strong>ENIAC</strong></td><td>Electronic Numerical Integrator and Computer</td><td><strong>SaaS / PaaS / IaaS</strong></td><td>Software / Platform / Infrastructure as a Service</td></tr><tr><td><strong>FORTRAN</strong></td><td>Formula Translation</td><td><strong>SATA</strong></td><td>Serial Advanced Technology Attachment</td></tr><tr><td><strong>FTP / SFTP</strong></td><td>File Transfer Protocol (Secure)</td><td><strong>SMTP</strong></td><td>Simple Mail Transfer Protocol</td></tr><tr><td><strong>GUI / CLI</strong></td><td>Graphical User Interface / Command Line Interface</td><td><strong>SQL</strong></td><td>Structured Query Language</td></tr><tr><td><strong>HDMI</strong></td><td>High-Definition Multimedia Interface</td><td><strong>SRAM / DRAM</strong></td><td>Static RAM / Dynamic RAM</td></tr><tr><td><strong>HTTP / HTTPS</strong></td><td>Hypertext Transfer Protocol (Secure)</td><td><strong>SSD / HDD</strong></td><td>Solid State Drive / Hard Disk Drive</td></tr><tr><td><strong>IC</strong></td><td>Integrated Circuit</td><td><strong>SSL / TLS</strong></td><td>Secure Sockets Layer / Transport Layer Security</td></tr><tr><td><strong>IMAP</strong></td><td>Internet Message Access Protocol</td><td><strong>TCP / IP</strong></td><td>Transmission Control / Internet Protocol</td></tr><tr><td><strong>IoT</strong></td><td>Internet of Things</td><td><strong>UDP</strong></td><td>User Datagram Protocol</td></tr><tr><td><strong>IP / MAC</strong></td><td>Internet Protocol / Media Access Control</td><td><strong>ULSI / VLSI</strong></td><td>Ultra / Very Large Scale Integration</td></tr><tr><td><strong>ISDN</strong></td><td>Integrated Services Digital Network</td><td><strong>UNIVAC</strong></td><td>Universal Automatic Computer</td></tr><tr><td><strong>ISP</strong></td><td>Internet Service Provider</td><td><strong>UPS</strong></td><td>Uninterruptible Power Supply</td></tr><tr><td><strong>JPEG / PNG</strong></td><td>Joint Photographic Experts Group / Portable Network Graphics</td><td><strong>URL / URI</strong></td><td>Uniform Resource Locator / Identifier</td></tr><tr><td><strong>LAN / WAN</strong></td><td>Local Area Network / Wide Area Network</td><td><strong>USB</strong></td><td>Universal Serial Bus</td></tr><tr><td><strong>LCD / LED</strong></td><td>Liquid Crystal Display / Light Emitting Diode</td><td><strong>VPN</strong></td><td>Virtual Private Network</td></tr><tr><td><strong>MAC</strong></td><td>Media Access Control</td><td><strong>WYSIWYG</strong></td><td>What You See Is What You Get</td></tr></tbody></table></div>"
      }
    ]
  },
  {
    "id": 6,
    "slug": "binary-logic",
    "title": "Binary, Logic Gates & Flowcharts",
    "trick": "Binary symbol-coding shortcut: NEVER do arithmetic directly in # and @. Immediately translate to base-10 Decimal (powers 32, 16, 8, 4, 2, 1), compute normally, then convert back to Binary → symbols.",
    "formulas": [
      {
        "label": "Number Systems & Fast Base Conversion",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>System</th><th>Base</th><th>Digits</th><th>Conversion Shortcut</th></tr></thead><tbody><tr><td><strong>Binary</strong></td><td>2</td><td>0, 1</td><td>Place values: 128, 64, 32, 16, 8, 4, 2, 1</td></tr><tr><td><strong>Octal</strong></td><td>8</td><td>0–7</td><td>Group Binary in <strong>3 bits</strong> right-to-left (<code>101 110</code><sub>2</sub> = <code>56</code><sub>8</sub>)</td></tr><tr><td><strong>Decimal</strong></td><td>10</td><td>0–9</td><td>Sum digit × Base<sup>position</sup> (position 0 at right)</td></tr><tr><td><strong>Hexadecimal</strong></td><td>16</td><td>0–9, A–F</td><td>Group Binary in <strong>4 bits</strong> right-to-left (<code>1010 1111</code><sub>2</sub> = <code>AF</code><sub>16</sub>)</td></tr></tbody></table></div>"
      },
      {
        "label": "Binary Arithmetic, Complements & Encoding",
        "html": "<strong>Addition:</strong> <code>0+0=0</code> · <code>0+1=1</code> · <code>1+1=10</code> (carry 1) · <code>1+1+1=11</code> (sum 1, carry 1).<br><strong>1's complement:</strong> flip every bit · <strong>2's complement:</strong> 1's complement + 1 (signed negatives).<br><strong>ASCII:</strong> 7-bit (128) / 8-bit (256) — <code>'A' = 65</code>, <code>'a' = 97</code>, <code>'0' = 48</code> · <strong>EBCDIC:</strong> 8-bit IBM · <strong>Unicode (UTF-8/16/32):</strong> global scripts &amp; emojis."
      },
      {
        "label": "Boolean Logic Gates Truth Table",
        "wide": true,
        "html": "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Gate</th><th>Rule</th><th>(0,0 | 0,1 | 1,0 | 1,1)</th></tr></thead><tbody><tr><td><strong>AND</strong> (A·B)</td><td>1 only if <strong>ALL</strong> inputs are 1</td><td>0 | 0 | 0 | <strong>1</strong></td></tr><tr><td><strong>OR</strong> (A+B)</td><td>1 if <strong>AT LEAST ONE</strong> input is 1</td><td>0 | <strong>1</strong> | <strong>1</strong> | <strong>1</strong></td></tr><tr><td><strong>NOT</strong> (¬A)</td><td>Inverter (0 ↔ 1)</td><td>0→1, 1→0</td></tr><tr><td><strong>NAND</strong></td><td><strong>Universal Gate</strong> · opposite of AND</td><td><strong>1</strong> | <strong>1</strong> | <strong>1</strong> | 0</td></tr><tr><td><strong>NOR</strong></td><td><strong>Universal Gate</strong> · opposite of OR</td><td><strong>1</strong> | 0 | 0 | 0</td></tr><tr><td><strong>XOR</strong> (A⊕B)</td><td>1 when inputs are <strong>DIFFERENT</strong></td><td>0 | <strong>1</strong> | <strong>1</strong> | 0</td></tr><tr><td><strong>XNOR</strong></td><td>1 when inputs are <strong>SAME</strong></td><td><strong>1</strong> | 0 | 0 | <strong>1</strong></td></tr></tbody></table></div>"
      },
      {
        "label": "Standard Flowchart Symbols",
        "html": "<strong>Oval / Pill:</strong> Terminator (Start / Stop) · <strong>Parallelogram:</strong> Input / Output · <strong>Rectangle:</strong> Process (calculation/assignment) · <strong>Diamond (Rhombus):</strong> Decision (Yes/No branch) · <strong>Arrow:</strong> Flowline · <strong>Small Circle:</strong> On-page Connector."
      }
    ]
  }
];
