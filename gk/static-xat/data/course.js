// Story-driven guided sessions for Static GK & XAT (6 narrative units absorbing 10 years of XAT static families)
window.SITE_COURSE = (function () {
  const byId = Object.fromEntries(window.SITE_RULES.map(r => [r.id, r]));
  const allQs = window.STATIC_XAT_QUESTIONS || [];
  const drillSt = "../../mock-tests/topic-drill.html?pillar=ga&topic=static-gk";
  const drillAw = "../../mock-tests/topic-drill.html?pillar=ga&topic=awards-sports";
  const drillBk = "../../mock-tests/topic-drill.html?pillar=ga&topic=books-authors";

  const sessions = [
    {
      id: 1,
      title: "Geography & Capitals Trap Map",
      summary: "Confusing capitals, Baltic ABC, SA’s 3 capitals, rivers, Tropic of Cancer & straits",
      steps: [
        {
          kind: "story",
          heading: "How XAT Tests Geography (10 out of 10 Years!)",
          text: [
            "Geography appears in <strong>every single XAT paper</strong> — and the examiners rarely ask easy capitals like Paris or Tokyo. They hunt for <strong>the city people confuse with the capital</strong> (Sydney vs Canberra, Istanbul vs Ankara, Casablanca vs Rabat, Rio vs Brasília, Yangon vs Naypyidaw, Lagos vs Abuja, Almaty vs Astana, Auckland vs Wellington, Zurich vs Bern).",
            "For Indian maps, three stories unlock dozens of MCQs: (1) <strong>My GrandKid Cries</strong> traces the four east-flowing river mouths north-to-south (<em>Mahanadi → Godavari → Krishna → Cauvery</em>), (2) <strong>Amarkantak</strong> births two rivers heading opposite ways (<em>Narmada</em> west, <em>Son</em> north-east), and (3) <strong>Ganga’s main trunk</strong> hits 5 states (UK, UP, BR, JH, WB — <em>never Haryana!</em>). <a href=\"" + drillSt + "\" style=\"color:var(--accent);font-weight:600;text-decoration:underline;\">Open Static GK PYQ Drill →</a>"
          ],
          tip: "Baltic Trio (north → south = alphabetical!): <strong>Estonia (Tallinn) · Latvia (Riga) · Lithuania (Vilnius)</strong>."
        },
        {
          kind: "cards",
          heading: "Capitals, Currencies, Rivers & World Map",
          items: [
            {
              label: "Capitals People Get Wrong (Trap City Listed!)",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Country</th><th>Capital (Not Trap)</th><th>Country</th><th>Capital (Not Trap)</th></tr></thead><tbody><tr><td>Australia</td><td><strong>Canberra</strong> (not Sydney)</td><td>Brazil</td><td><strong>Brasília</strong> (not Rio)</td></tr><tr><td>Canada</td><td><strong>Ottawa</strong> (not Toronto)</td><td>Turkey</td><td><strong>Ankara</strong> (not Istanbul)</td></tr><tr><td>New Zealand</td><td><strong>Wellington</strong> (not Auckland)</td><td>Switzerland</td><td><strong>Bern</strong> (not Zurich)</td></tr><tr><td>Morocco</td><td><strong>Rabat</strong> (not Casablanca)</td><td>Kazakhstan</td><td><strong>Astana</strong> (not Almaty)</td></tr><tr><td>Vietnam</td><td><strong>Hanoi</strong> (not HCMC)</td><td>Myanmar</td><td><strong>Naypyidaw</strong> (not Yangon)</td></tr><tr><td>Nigeria</td><td><strong>Abuja</strong> (not Lagos)</td><td>Tanzania</td><td><strong>Dodoma</strong> (not Dar es Salaam)</td></tr><tr><td>Ivory Coast</td><td><strong>Yamoussoukro</strong> (not Abidjan)</td><td>Ecuador</td><td><strong>Quito</strong> (not Guayaquil)</td></tr><tr><td>Namibia / Fiji</td><td>Windhoek / Suva</td><td>Mongolia</td><td><strong>Ulaanbaatar</strong></td></tr><tr><td>South Africa</td><td colspan=\"3\"><strong>3 Capitals:</strong> Pretoria (exec) · Cape Town (legis) · Bloemfontein (judic) — <em>Johannesburg is NONE!</em></td></tr></tbody></table></div>"
            },
            {
              label: "Currencies &amp; New Euro Members",
              html: "Bangladesh <strong>Taka</strong> · Bhutan <strong>Ngultrum</strong> · Maldives <strong>Rufiyaa</strong> (not rupee!) · Myanmar <strong>Kyat</strong> · Thailand <strong>Baht</strong> · Vietnam <strong>Dong</strong> · Malaysia <strong>Ringgit</strong> · South Korea <strong>Won</strong> · Poland <strong>Zloty</strong> · Israel <strong>New Shekel</strong> · Croatia (2023) &amp; <strong>Bulgaria (2026) → Euro</strong>."
            },
            {
              label: "India’s Rivers, Lakes &amp; Tropic of Cancer",
              html: "<strong>East-flowing N→S:</strong> <em>My GrandKid Cries</em> = Mahanadi, Godavari, Krishna, Cauvery.<br><strong>West-flowing:</strong> Narmada, Tapi, Mahi, Sabarmati.<br><strong>Ganga (5 states):</strong> UK, UP, BR, JH, WB (<em>not Haryana</em>).<br><strong>Lakes:</strong> Sambhar (largest inland salt, RJ) · Chilika (largest coastal lagoon, OD).<br><strong>Tropic of Cancer (8):</strong> GJ, RJ, MP, CG, JH, WB, TR, MZ · <strong>Oldest range:</strong> Aravallis."
            },
            {
              label: "World Map Traps &amp; Straits",
              html: "<strong>Equator + Capricorn:</strong> Brazil · <strong>S. America landlocked:</strong> Bolivia &amp; Paraguay · <strong>Doubly landlocked:</strong> Uzbekistan &amp; Liechtenstein · <strong>No Mediterranean coast:</strong> Portugal (Atlantic!) · <strong>Territories:</strong> Greenland/Faroe (Denmark), Guam/Puerto Rico (USA), Réunion/New Caledonia (France) · <strong>Straits:</strong> Hormuz (Iran–Oman), Bab-el-Mandeb (Yemen–Djibouti) · <strong>Largest delta:</strong> Ganges–Brahmaputra."
            },
            ...byId[1].formulas.filter(f => ["Major Dams, Rivers & Power Plants Sweep"].includes(f.label))
          ],
          tip: "In matching questions, locking just 1–2 trap capitals usually eliminates 3 of 5 options immediately."
        },
        ...["sx-trap-08", "sx-trap-12"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 2,
      title: "History Chronology & Indus Valley",
      summary: "Battle line 326 BCE→1764 · British Viceroys · Travellers · Queens · Indus sites",
      steps: [
        {
          kind: "story",
          heading: "Think Like a Timeline — Beat Every ‘In Order’ Question",
          text: [
            "XAT loves chronology questions (2017, 2019, 2022, 2024, 2026) — battles, British policies, Indian queens, UN Secretaries-General. Here’s the secret: <strong>you almost never need all five dates!</strong> Find the one event that’s definitely oldest (cuts half the options), then the one definitely newest — usually only one option survives.",
            "Remember the other classic XAT History trap: <strong>Indus Valley sites vs Stone Age sites</strong> (asked 2018, 2020, 2023). <em>Bhimbetka</em> (MP) is Stone Age cave art — NOT Harappan! Meanwhile <em>Lothal</em> (dockyard, GJ), <em>Dholavira</em> (WHS, GJ), <em>Rakhigarhi</em> (HR), <em>Kalibangan</em> (RJ), and <em>Ropar</em> (PB) are all Indus Valley."
          ],
          tip: "Alexander (326 BCE) → Ghori/Tarain (1191–92) → Babur/Panipat (1526) → Plassey (1757) → Buxar (1764)."
        },
        {
          kind: "cards",
          heading: "Connected Timelines (Battles, British Rule, Travellers & Queens)",
          items: [
            {
              label: "Indian Battle Line (Oldest → Newest)",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Year</th><th>Battle</th><th>Year</th><th>Battle</th></tr></thead><tbody><tr><td>326 BCE</td><td>Hydaspes (Alexander beat Porus)</td><td>1565</td><td>Talikota (Deccan v Vijayanagara)</td></tr><tr><td>1191 / 92</td><td>1st &amp; 2nd Tarain (Prithviraj / Ghori)</td><td>1576</td><td>Haldighati (Mughals v Pratap)</td></tr><tr><td>1526 / 27</td><td>1st Panipat / Khanwa (Babur)</td><td>1757</td><td>Plassey (Clive v Siraj-ud-Daulah)</td></tr><tr><td>1539</td><td>Chausa (Sher Shah beat Humayun)</td><td>1760</td><td>Wandiwash (British beat French)</td></tr><tr><td>1556</td><td>2nd Panipat (Akbar v Hemu)</td><td>1761 / 64</td><td>3rd Panipat / Buxar (British won)</td></tr></tbody></table></div>"
            },
            {
              label: "British Rule Storyline (1793–1935)",
              html: "<strong>1793</strong> Permanent Settlement (Cornwallis) → <strong>1798</strong> Subsidiary Alliance (Wellesley) → <strong>1820</strong> Ryotwari (Munro) → <strong>1829</strong> Sati ban (Bentinck) → <strong>1848–56</strong> Doctrine of Lapse &amp; 1853 train (Dalhousie) → <strong>1878</strong> Vernacular Press Act (Lytton) → <strong>1905</strong> Bengal Partition (Curzon) → <strong>1911</strong> Capital to Delhi (Hardinge) → <strong>1919</strong> Rowlatt Act (Chelmsford) → <strong>1935</strong> GoI Act (Burma split, Willingdon)."
            },
            {
              label: "Foreign Travellers &amp; Famous Queens (in Order)",
              html: "<strong>Travellers:</strong> Megasthenes (Chandragupta Maurya) · Fa-Hien (Chandragupta II) · Hiuen Tsang (Harsha) · Ibn Battuta (M. bin Tughlaq) · Abdur Razzak (Deva Raya II) · Domingo Paes (Krishnadevaraya) · Hawkins &amp; Roe (Jahangir).<br><strong>Queens:</strong> Razia (1236) → Rudrama Devi (13th c.) → Rani Durgavati (16th c.) → Ahilyabai Holkar (1767) → Rani Lakshmibai (1857)."
            },
            {
              label: "Indus Valley Sites &amp; Gandhi’s Chain",
              html: "<strong>IVC:</strong> Harappa (PB, Pak), Mohenjo-daro (Sindh), Lothal (GJ, dockyard), Dholavira (GJ, WHS), Kalibangan (RJ), Rakhigarhi &amp; Banawali (HR), Ropar (PB), Alamgirpur (UP), Daimabad (MH). <em>Trap: Bhimbetka = Stone Age!</em><br><strong>Gandhi:</strong> Champaran 1917 (1st in India) → Ahmedabad &amp; Kheda 1918 → Non-Cooperation 1920 → Dandi 1930 → Quit India 1942."
            },
            {
              label: "World History in 10 Milestones",
              html: "1532 Cajamarca (Spain–Inca) · 1776 US Independence · 1781 Yorktown · 1789 French Rev. · 1815 Waterloo (Napoleon) · 1914–18 WWI · 1917 Russian Rev. · 1939–45 WWII (Stalingrad 1942–43) · 1989 Berlin Wall · 1991 USSR dissolved (Gorbachev: <em>Glasnost &amp; Perestroika</em>).<br><em>World’s 1st elected woman PM:</em> Sirimavo Bandaranaike (Sri Lanka, 1960)."
            }
          ],
          tip: "Always pair <strong>2 endpoints</strong> on ‘put in order’ MCQs before checking the middle!"
        }
      ]
    },
    {
      id: 3,
      title: "Polity, Articles, Heritage & Culture",
      summary: "352/356/360 hook · 107th Amendment & Keralam · Firsts · Temple anatomy · 45 WHS · Music & dance",
      steps: [
        {
          kind: "story",
          heading: "Constitutional Blueprint & India’s Living Culture",
          text: [
            "Articles repeat constantly in both XAT and Banking Mains. Anchor the three emergencies with the <strong>+4 jump</strong>: <strong>352</strong> (National) → <strong>356</strong> (State / President’s Rule) → <strong>360</strong> (Financial). Remember the <strong>2026 updates</strong>: Kerala officially became <strong>Keralam</strong> under <strong>Article 3</strong> (25 Aug 2026), and the <strong>107th Amendment Act</strong> (Dec 2026) raised the Lok Sabha ceiling from 550 to <strong>850</strong> (Bills and Acts are numbered separately!).",
            "On Culture, visualize a temple walking <em>inside → outside</em>: <strong>Garbhagriha</strong> (deity’s room) → <strong>Antarala</strong> (corridor) → <strong>Mandapa</strong> (hall), topped by a curved <strong>Shikhara</strong> (North/Nagara, e.g. Khajuraho) or stepped <strong>Vimana</strong> + tall gateway <strong>Gopuram</strong> (South/Dravida, e.g. Thanjavur). And never mix up <strong>Sitar (frets, long neck: Ravi Shankar, Vilayat Khan)</strong> vs <strong>Sarod (no frets, shorter: Amjad Ali, Ali Akbar Khan)</strong>!"
          ],
          tip: "State Emblem trap: front shows <strong>Lions, Bull, Horse</strong>. Original Sarnath pillar also has an <strong>Elephant</strong> (not visible on front emblem!). <em>Satyameva Jayate</em> → <strong>Mundaka Upanishad</strong>."
        },
        {
          kind: "cards",
          heading: "Articles, Firsts, Temples, Dances & Musicians",
          items: [
            {
              label: "Must-Know Constitutional Articles (+4 Emergency Hook)",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Article</th><th>Subject</th><th>Article</th><th>Subject</th></tr></thead><tbody><tr><td><strong>3</strong></td><td>New states, borders &amp; names (Keralam)</td><td><strong>148 / 280 / 324</strong></td><td>CAG / Finance Comm. / Election Comm.</td></tr><tr><td><strong>14 / 17 / 21 / 21A</strong></td><td>Equality / Untouchability / Life / Edu (6–14)</td><td><strong>352 / 356 / 360</strong></td><td>National / State / Financial Emergency</td></tr><tr><td><strong>32 / 44 / 51A(g)</strong></td><td>SC Writs / UCC / Protect Environment</td><td><strong>368</strong></td><td>Amending the Constitution</td></tr><tr><td><strong>72 / 110 / 112 / 123</strong></td><td>Pardon / Money Bill / Budget / Ordinance</td><td><strong>371A/D/F/G/J</strong></td><td>NL / AP-TS / SK / MZ / KA</td></tr></tbody></table></div>"
            },
            {
              label: "Indian Firsts (Plus Cariappa vs Manekshaw Trap)",
              html: "<strong>Woman CM:</strong> Sucheta Kripalani (UP, 1963) · <strong>Woman Gov:</strong> Sarojini Naidu · <strong>Woman SC Judge:</strong> Fathima Beevi · <strong>1st CDS:</strong> Bipin Rawat · <strong>1st CEC:</strong> Sukumar Sen · <strong>1st LS Speaker:</strong> G.V. Mavalankar.<br><em>Trap:</em> <strong>K.M. Cariappa</strong> = 1st Indian C-in-C · <strong>Sam Manekshaw</strong> = 1st Field Marshal (1973)!<br><strong>Supreme Commander of armed forces:</strong> The <strong>President</strong>."
            },
            {
              label: "Folk Theatre, Dances &amp; Classical Instruments",
              html: "<strong>Theatre:</strong> Yakshagana (KA), Bhavai (GJ), Jatra (WB/OD), Nautanki (UP), Tamasha (MH), Therukoothu (TN), Koodiyattam (KL), Swang (HR), Bhand Pather (J&amp;K), Maach (MP), Ankia Naat (AS).<br><strong>Dances:</strong> Kalbelia/Ghoomar (RJ), Dhimsa (AP), Lavani (MH), Bihu (AS), Cheraw (MZ), Hojagiri (TR), Rouf (JK), Theyyam (KL), Chhau (OD/JH/WB).<br><strong>Instruments:</strong> Bismillah Khan (Shehnai), Shivkumar Sharma (Santoor), Hariprasad Chaurasia (Flute), Zakir Hussain (Tabla), Vishwa Mohan Bhatt (Mohan Veena), Vikku Vinayakram (Ghatam), U. Srinivas (Mandolin), N. Rajam (Violin)."
            },
            {
              label: "World Heritage Highlights &amp; Festivals",
              html: "<strong>45 WHS (2026):</strong> Sarnath (UP, <strong>45th</strong>!), Ramappa (TS), Dholavira &amp; Rani ki Vav (GJ), Hampi/Pattadakal/Hoysala (KA), Santiniketan (WB), Moidams (AS), Khangchendzonga (SK). <em>Trap: Jim Corbett is oldest NP, NOT a WHS!</em><br><strong>1st GI Tag:</strong> Darjeeling Tea · <strong>Living Heritage:</strong> Deepavali (2025), Henna/Mehndi (2026).<br><strong>Harvest/Culture:</strong> Hornbill (NL), Ziro (AR), Nuakhai (OD), Nabanno (WB), Wangala (ML), Tansen (Gwalior)."
            },
            ...byId[1].formulas.filter(f => ["National Parks, Tiger & Biosphere Reserves (Region Sweep)"].includes(f.label))
          ],
          tip: "8 Classical Dances: Bharatanatyam (TN), Kathakali &amp; Mohiniyattam (KL), Kuchipudi (AP), Odissi (OD), Manipuri (MN), Sattriya (AS), Kathak (North)."
        },
        ...["sx-01", "sx-trap-01", "sx-trap-07", "sx-trap-11"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 4,
      title: "World Bodies, Memberships & Treaties",
      summary: "Bretton Woods 1944 · UN Sec-Gens · ICJ vs ICC · SAARC/ASEAN/BRICS/NATO/OPEC · 8 eco-treaties",
      steps: [
        {
          kind: "story",
          heading: "How the Post-1945 Global Map Works",
          text: [
            "In <strong>1944</strong>, Allied delegates met at <strong>Bretton Woods (USA)</strong> and birthed the twin pillars of global finance: the <strong>IMF</strong> (short-term crisis lending) and the <strong>World Bank</strong> (long-term development) — both headquartered in <strong>Washington, D.C.</strong> A year later came the <strong>UN (New York)</strong> and its judicial arm, the <strong>ICJ (The Hague)</strong>.",
            "<strong>Classic trap:</strong> Both <strong>ICJ</strong> and <strong>ICC</strong> sit in <strong>The Hague</strong> — but the <strong>ICJ</strong> settles disputes between <em>countries</em> (UN organ), while the <strong>ICC</strong> tries <em>individuals</em> for war crimes/genocide (NOT a UN body!). Watch regional membership traps too: <em>Myanmar</em> is in <strong>ASEAN &amp; BIMSTEC</strong>, <strong>NOT SAARC</strong>. <em>UAE</em> left <strong>OPEC</strong> in May 2026. <em>Bulgaria</em> became the 21st <strong>Euro</strong> country in Jan 2026. <em>Timor-Leste</em> joined <strong>ASEAN</strong> (11th member, Oct 2025)."
          ],
          tip: "Learn UN Secretaries-General in order from U Thant onward: <strong>U Thant (Myanmar) → Waldheim (Austria) → Pérez de Cuéllar (Peru) → Boutros-Ghali (Egypt) → Kofi Annan (Ghana) → Ban Ki-moon (S. Korea) → Guterres (Portugal) → Catherine Pollard (caretaker, Guyana, Jan–Feb 2027)</strong>."
        },
        {
          kind: "cards",
          heading: "Global HQs, Memberships & Environment Treaties",
          items: [
            {
              label: "Quick HQ City Map",
              html: "<strong>New York:</strong> UN, UNICEF · <strong>Washington DC:</strong> IMF, World Bank · <strong>Geneva:</strong> WHO, WTO, ILO · <strong>Paris:</strong> UNESCO, OECD, FATF · <strong>Vienna:</strong> IAEA, OPEC · <strong>Rome:</strong> FAO · <strong>Nairobi:</strong> UNEP · <strong>Lyon:</strong> Interpol · <strong>Brussels:</strong> NATO · <strong>The Hague:</strong> ICJ, ICC · <strong>Manila:</strong> ADB · <strong>Beijing:</strong> AIIB, SCO · <strong>Shanghai:</strong> NDB · <strong>Kathmandu:</strong> SAARC · <strong>Dhaka:</strong> BIMSTEC · <strong>Jakarta:</strong> ASEAN · <strong>Gurugram:</strong> ISA · <strong>Lausanne:</strong> IOC · <strong>Zurich:</strong> FIFA · <strong>Berlin:</strong> Transparency Int’l."
            },
            {
              label: "Who Is IN vs OUT? (Favourite XAT Trap!)",
              html: "<strong>SAARC (8):</strong> IN = AF, BD, BT, IN, MV, NP, PK, LK · <em>OUT = Myanmar, China</em>.<br><strong>ASEAN (11):</strong> Timor-Leste newest (Oct 2025); Myanmar IN.<br><strong>NATO (32):</strong> Finland (2023) &amp; Sweden (2024) newest; Turkey IN; <em>Ukraine OUT</em>.<br><strong>OECD:</strong> Chile, Turkey, Israel, Japan IN · <em>India, China, Taiwan OUT</em>.<br><strong>Euro Area (21):</strong> Croatia (2023), <strong>Bulgaria (2026)</strong>.<br><strong>OPEC:</strong> <em>UAE left May 2026</em>."
            },
            {
              label: "8 Environment Treaties to Lock Once",
              wide: true,
              html: "<div class=\"gk-table-wrap\"><table class=\"gk-tbl\"><thead><tr><th>Treaty / Year</th><th>Core Focus</th><th>Treaty / Year</th><th>Core Focus</th></tr></thead><tbody><tr><td><strong>Ramsar (1971)</strong></td><td>Wetlands (India: 100 sites, 2026!)</td><td><strong>Kyoto (1997)</strong></td><td>Greenhouse gas cuts</td></tr><tr><td><strong>CITES (1973)</strong></td><td>Endangered species trade</td><td><strong>Minamata</strong></td><td>Mercury pollution</td></tr><tr><td><strong>Montreal (1987)</strong></td><td>Ozone layer (CFCs)</td><td><strong>Paris (2015)</strong></td><td>Global warming limit</td></tr><tr><td><strong>Basel</strong></td><td>Hazardous waste movement</td><td><strong>Kigali (2016)</strong></td><td>HFC gases (under Montreal)</td></tr></tbody></table></div>"
            }
          ],
          tip: "Never forget: <strong>Kigali</strong> amended <strong>Montreal</strong> (HFCs, ozone/climate), while <strong>Ramsar</strong> protects wetlands (100th Indian site: Jai Prakash Narayan Bird Sanctuary, Ballia, UP!)."
        },
      ]
    },
    {
      id: 5,
      title: "Books, Classics & Awards",
      summary: "Booker vs Int’l Booker · Indian Nobels/Abel/Fields · Prize→Field map · Memoirs & classics",
      steps: [
        {
          kind: "story",
          heading: "The Prize Families XAT Repeats Every Single Year",
          text: [
            "Books &amp; Awards appeared in <strong>10 of 10 XAT papers (27 questions)</strong>! Remember the single biggest distinction: the <strong>Booker Prize</strong> is for novels written <em>in English</em>, while the <strong>International Booker Prize</strong> is for books <em>translated into English</em> (split with the translator — e.g. <strong>Tomb of Sand</strong> 2022 translated by Daisy Rockwell; <strong>Heart Lamp</strong> 2025 Kannada→English by Banu Mushtaq &amp; Deepa Bhasthi!).",
            "And don’t mix up the prestige fields: <strong>Abel Prize = Maths</strong> (no age limit; S.R. Srinivasa Varadhan 2007!), <strong>Fields Medal = Maths (≤ 40 yrs)</strong> (Manjul Bhargava, Akshay Venkatesh), <strong>Turing Award = Computing</strong> (Raj Reddy 1994), <strong>Pritzker = Architecture</strong> (B.V. Doshi 2018). <a href=\"" + drillAw + "\" style=\"color:var(--accent);font-weight:600;text-decoration:underline;\">Open Awards &amp; Sports Drill →</a>"
          ],
          tip: "On match-the-column book questions, lock <strong>1 Nobel/business memoir</strong> first — usually drops 3 of 5 options immediately! <a href=\"" + drillBk + "\" style=\"color:var(--accent);font-weight:600;text-decoration:underline;\">Open Books Drill →</a>"
        },
        {
          kind: "cards",
          heading: "Awards, Indian Winners & Must-Know Books",
          items: [
            {
              label: "Indian &amp; Indian-Origin Nobel / Booker / Science Greats",
              html: "<strong>Nobels:</strong> Tagore (1913 Lit), C.V. Raman (1930 Phy), Khorana (1968 Med), Mother Teresa (1979 Peace), Chandrasekhar (1983 Phy), Amartya Sen (1998 Eco), V. Ramakrishnan (2009 Chem), Kailash Satyarthi (2014 Peace), Abhijit Banerjee (2019 Eco), <strong>Navi Pillay (2026 Peace)</strong>.<br><strong>Booker:</strong> Rushdie (1981 <em>Midnight’s Children</em>), Arundhati Roy (1997), Kiran Desai (2006), Aravind Adiga (2008).<br><strong>Int’l Booker:</strong> Geetanjali Shree (2022 <em>Tomb of Sand</em>), Banu Mushtaq (2025 <em>Heart Lamp</em>, Kannada)."
            },
            {
              label: "Prize → Field Map (No Mix-Ups!)",
              html: "<strong>Abel:</strong> Maths · <strong>Fields:</strong> Maths (≤40) · <strong>Turing:</strong> Computing · <strong>Pritzker:</strong> Architecture · <strong>Pulitzer:</strong> US Journalism/Arts · <strong>Magsaysay:</strong> Asian leadership · <strong>Jnanpith:</strong> Indian literature · <strong>Dadasaheb Phalke:</strong> Cinema lifetime · <strong>Dronacharya:</strong> Coaches · <strong>Arjuna:</strong> Athletes."
            },
            {
              label: "Business Memoirs, Classics &amp; Sci-Fi",
              html: "<strong>Business:</strong> <em>Shoe Dog</em> (Phil Knight/Nike), <em>Hit Refresh</em> (Satya Nadella), <em>My Life in Full</em> (Indra Nooyi), <em>Zero to One</em> (Peter Thiel), <em>Lean In</em> (Sheryl Sandberg), <em>I Too Had a Dream</em> (Kurien), <em>The Everything Store</em> (Brad Stone).<br><strong>Sanskrit/Telugu:</strong> <em>Mrichchhakatika</em> (Shudraka), <em>Mudrarakshasa</em> (Vishakhadatta), <em>Shakuntalam</em> (Kalidasa), <em>Harshacharita</em> (Banabhatta), <em>Amuktamalyada</em> (Krishnadevaraya).<br><strong>Sci-Fi:</strong> <em>The Martian</em> (Weir), <em>Dune</em> (Herbert), <em>The Time Machine</em> (Wells), <em>Three-Body Problem</em> (Cixin Liu)."
            },
            ...byId[3].formulas
          ],
          tip: "India civilian honours order: <strong>Bharat Ratna &gt; Padma Vibhushan &gt; Padma Bhushan &gt; Padma Shri</strong>."
        },
        ...["sx-02", "sx-03", "sx-trap-10"].map(id => allQs.find(q => q.id === id)).filter(Boolean).map((q, i, arr) => ({ kind: "quiz", qid: q.id, label: `${q.examTag} · ${i + 1} of ${arr.length}` }))
      ]
    },
    {
      id: 6,
      title: "Science, Space, Nature, Sports & Screen",
      summary: "Space missions · Arctic vs Antarctic · Keibul Lamjao · Defence · Olympics/Chess/Films",
      steps: [
        {
          kind: "story",
          heading: "The Single Biggest Block in XAT GK (52 Qs in 10 Years!)",
          text: [
            "Eight out of ten XAT papers asked about a <strong>space mission, comet, or asteroid</strong>! Keep one crisp mental map: <em>Cassini</em> (Saturn), <em>OSIRIS-REx</em> (Bennu), <em>Hayabusa2</em> (Ryugu), <em>Parker Solar Probe</em> (Sun corona), <em>Aditya-L1</em> (Sun L1, PSLV-C57), <em>Chandrayaan-3</em> (Moon south pole, 23 Aug 2023), <em>BepiColombo</em> (Mercury, Nov 2026), <em>Artemis II</em> (crewed Moon flyby, Apr 2026), and interstellar visitors <em>‘Oumuamua (2017) → Borisov (2019) → 3I/ATLAS (2025)</em>.",
            "And remember XAT’s famous <strong>repeat wildlife location</strong> (asked 2020, 2021 AND 2025!): <strong>Keibul Lamjao</strong> (Manipur, on Loktak Lake) — the world’s only floating national park, home of the <em>Sangai</em> (dancing deer)!"
          ],
          tip: "Polar trap: <strong>Maitri &amp; Bharati (1st: Dakshin Gangotri) = Antarctica</strong> · <strong>Himadri = Arctic</strong>!"
        },
        {
          kind: "cards",
          heading: "Space, Wildlife, Defence, Science & Sports/Screen",
          items: [
            {
              label: "Space Missions, Polar Bases &amp; Everyday Science",
              html: "<strong>Missions:</strong> Cassini (Saturn), OSIRIS-REx (Bennu), Hayabusa2 (Ryugu), Aditya-L1 (Sun), BepiColombo (Mercury), Voyager 1 (interstellar, 1 light-day Nov 2026).<br><strong>Science gems:</strong> Aqua regia (HNO<sub>3</sub>+HCl) dissolves gold · Mercury meniscus bulges UP · Octopus = 3 hearts, blue blood · Century leap year ÷ 400 (2000 yes, 1900 no!) · 28 Feb = National Science Day · Zoonosis = animal→human disease."
            },
            {
              label: "Animals &amp; Iconic Parks + Defence Missiles",
              html: "<strong>Parks:</strong> Asiatic lion (Gir, GJ) · 1-horned rhino (Kaziranga, AS) · Sangai (Keibul Lamjao, MN) · Hangul (Dachigam, J&amp;K) · Nilgiri tahr (Eravikulam, KL) · Snow leopard (Hemis, Ladakh) · Barasingha (Kanha, MP) · Blackbuck (Velavadar, GJ) · Wild ass (Little Rann, GJ) · Cheetah (Kuno, MP).<br><strong>Defence:</strong> Barak 8 (India–Israel) · BrahMos (India–Russia) · Agni (ballistic), Akash (SAM), Astra (AAM), Nag (ATGM) · INS Arihant (nuclear sub), INS Vikrant (indigenous carrier) · Test site: APJ Abdul Kalam Island (OD)."
            },
            {
              label: "Sports Anchors, Chess, Cinema &amp; Generations",
              html: "<strong>Hosts:</strong> Olympics (Paris 2024 → LA 2028 → Brisbane 2032) · CWG (KL 1998 1st in Asia → Delhi 2010 → <strong>Ahmedabad 2030</strong>) · FIFA (Qatar 2022 → USA/CAN/MEX 2026).<br><strong>Chess champions (latest first):</strong> Javokhir Sindarov (2026) ← Gukesh (2024) ← Ding Liren (2023) ← Magnus Carlsen (2013).<br><strong>Generations (oldest→youngest):</strong> Silent → Boomers → Gen X → Millennials → Gen Z → Gen Alpha.<br><strong>Classic Films:</strong> <em>Gandhi</em> (Attenborough), <em>Pather Panchali</em> (Ray), <em>Mughal-e-Azam</em> (K. Asif), <em>Mother India</em> (Mehboob Khan), <em>Pyaasa</em> (Guru Dutt), <em>Do Bigha Zamin</em> (Bimal Roy)."
            },
            ...byId[2].formulas.slice(0, 3)
          ],
          tip: "UEFA geography trap: Turkey, Israel, Kazakhstan, Azerbaijan, Georgia &amp; Armenia play in UEFA — <strong>Uzbekistan does NOT!</strong>"
        },
      ]
    },
    {
      id: 7,
      title: "Oxford Words of the Year (2004–2026)",
      summary: "23 years of culture, anxiety, memes, and AI — told through one word a year",
      steps: [
        {
          kind: "story",
          heading: "Language Is a Time Capsule",
          text: [
            "Read the Oxford Word of the Year list straight down and you are reading the <strong>emotional history of the 21st century</strong>. You don’t need to rote-memorise 23 random words — group them into <strong>five clear eras</strong> and they lock into memory permanently:",
            "<strong>1. Analog Slang &amp; Puzzles (2004–2007):</strong> <em>chav</em> → <em>sudoku / podcast</em> → <em>bovvered / carbon-neutral</em> → <em>carbon footprint / locavore</em> (print puzzles give way to early iPod audio and the first green wave).",
            "<strong>2. Crisis &amp; Social Networks (2008–2012):</strong> <em>credit crunch</em> (2008 GFC) → <em>unfriend</em> (2009 Facebook) → <em>squeezed middle</em> (2011) → <em>omnishambles / GIF as a verb</em> (2012).",
            "<strong>3. Smartphone Mirror (2013–2015):</strong> <em>selfie</em> → <em>vape</em> → <strong>&#x1F602; emoji</strong> (2015 — the only non-word winner, marking visual speech).",
            "<strong>4. Turmoil &amp; Pandemic (2016–2021):</strong> <em>post-truth</em> (2016, Brexit/US vote) → <em>youthquake</em> → <em>toxic</em> → <em>climate emergency</em> → <em>Unprecedented Year report</em> (2020) → <em>vax</em> (2021).",
            "<strong>5. Dopamine &amp; AI Era (2022–2026):</strong> <em>goblin mode</em> (1st public vote!) → <em>rizz</em> → <em>brain rot</em> → <em>rage bait</em> → <em>slopaganda</em> (2026)."
          ],
          tip: "Interview bonus: citing <em>brain rot (2024) → rage bait (2025) → slopaganda (2026)</em> in one sentence shows razor-sharp awareness of the attention economy!"
        },
        {
          kind: "cards",
          heading: "Full Oxford WOTY Timeline (2004–2026)",
          items: [byId[2].formulas[3]]
        }
      ]
    },
    {
      id: 8,
      title: "Nobel Prizes Story Map (Peace, Economics & India)",
      summary: "Why they won, the big ideas behind each prize, and all 9 Indian/diaspora laureates",
      steps: [
        {
          kind: "story",
          heading: "Nobels Are Best Learned as Big Ideas, Not Names",
          text: [
            "Every Nobel Prize answers a question society was arguing about that decade. In <strong>Economics</strong>, watch the arc shift from <em>who gets the math right</em> to <em>how real humans behave</em>: <strong>Ostrom (2009, 1st woman)</strong> proved villagers share lakes and forests without privatisation; <strong>Shiller (2013)</strong> showed bubbles are real; <strong>Thaler (2017)</strong> gave us <em>Nudge</em>; <strong>Banerjee–Duflo–Kremer (2019)</strong> tested anti-poverty ideas like medicine via RCTs; <strong>Bernanke–Diamond–Dybvig (2022)</strong> decoded bank runs; <strong>Goldin (2023)</strong> mapped women’s work over 200 years; <strong>Acemoglu–Johnson–Robinson (2024)</strong> linked wealth to inclusive institutions; and <strong>Mokyr–Aghion–Howitt (2025)</strong> explained creative destruction.",
            "In <strong>Peace</strong>, the pendulum swings between <em>treaties &amp; disarmament</em> (OPCW 2013, ICAN 2017, Nihon Hidankyo 2024) and <em>rights &amp; democracy defenders</em> (Satyarthi &amp; Malala 2014, Ressa &amp; Muratov 2021, Narges Mohammadi 2023, Machado 2025).",
            "<strong>Memory spark for India’s 9 laureates:</strong> Tagore (1913) broke the European monopoly; C.V. Raman (1930) asked why the Mediterranean looks blue on his voyage home; Khorana (1968) cracked genetic triplets; Mother Teresa (1979); Chandrasekhar (1983) calculated the white-dwarf limit on a ship at age 19; Amartya Sen (1998) grew up witnessing the 1943 Bengal famine; Venki Ramakrishnan (2009) mapped the ribosome; Satyarthi (2014) rescued children from brick kilns; Abhijit Banerjee (2019) brought randomised trials to Indian schools."
          ],
          tip: "In GD/WAT/PI, naming the <em>idea</em> (e.g., “as Acemoglu and Robinson showed with inclusive institutions…”) sounds 10× more thoughtful than rattling off a date!"
        },
        {
          kind: "cards",
          heading: "Nobel Reference Tables",
          items: [byId[2].formulas[4], byId[2].formulas[5], byId[2].formulas[6]]
        }
      ]
    },
    {
      id: 9,
      title: "Indian Lakes, 18 Biosphere Reserves & Classical Languages",
      summary: "Every major freshwater, saline, lagoon, oxbow, crater & glacial lake + all 18 reserves",
      steps: [
        {
          kind: "story",
          heading: "How Geology Names Every Lake in India",
          text: [
            "Instead of cramming 20 random lakes, picture <strong>five physical shapes</strong> across India’s map:",
            "<strong>• Fault &amp; Ice (North):</strong> Tectonic shifts gave J&amp;K <strong>Wular</strong> (largest freshwater) and <strong>Dal</strong>; glaciers carved Sikkim’s sky-high <strong>Cholamu</strong> &amp; <strong>Gurudongmar</strong>, Himachal’s crescent <strong>Chandra Taal</strong>, and Uttarakhand’s <strong>Roopkund</strong>.",
            "<strong>• Inland Salt Basins (West):</strong> With no outlet to the sea, desert evaporation turns Rajasthan’s <strong>Sambhar</strong> into India’s largest inland saltwater lake (and Ladakh’s <strong>Pangong Tso</strong> &amp; <strong>Tso Moriri</strong> brackish).",
            "<strong>• Coastal Lagoons (East &amp; West Coasts):</strong> Sandbars trapping sea water create Odisha’s <strong>Chilika</strong> (largest lagoon), AP–TN’s <strong>Pulicat</strong> (2nd largest), and Kerala’s <strong>Vembanad</strong> (longest lake, ~96.5 km!) &amp; 8-armed <strong>Ashtamudi</strong>.",
            "<strong>• River Loops &amp; Meteors (Interior):</strong> Cut-off river bends form oxbow lakes like Bihar’s <strong>Kanwar / Kabartal</strong> (Asia’s largest freshwater oxbow) &amp; Odisha’s <strong>Ansupa</strong>; a meteorite slam carved Maharashtra’s saline–alkaline <strong>Lonar crater lake</strong>!"
          ],
          tip: "Superlative trio to never mix up: <strong>Wular</strong> = largest freshwater · <strong>Chilika</strong> = largest brackish/lagoon · <strong>Sambhar</strong> = largest inland saline · <strong>Vembanad</strong> = longest!"
        },
        {
          kind: "cards",
          heading: "Lakes, 18 Biosphere Reserves &amp; 11 Classical Languages",
          items: [byId[1].formulas[7], byId[1].formulas[8], byId[1].formulas[9]]
        }
      ]
    },
    {
      id: 10,
      title: "Mountain Passes, Rivers, Sanctuaries & Sports Trophies",
      summary: "Complete India geography map pack + flagship wildlife sanctuaries + trophy match tables",
      steps: [
        {
          kind: "story",
          heading: "Read India’s Relief Map Left-to-Right",
          text: [
            "Every Indian pass, peak, river, and sanctuary sits on a simple geological spine: <strong>Himalayan glaciers</strong> feed the Indus, Ganga, and Brahmaputra; the <strong>Satpura range</strong> traps Narmada &amp; Tapi in parallel west-flowing rift valleys; and the <strong>Western Ghats</strong> tilt the Deccan eastwards so Godavari, Krishna &amp; Kaveri build Bay of Bengal deltas.",
            "<strong>Quick trophy traps:</strong> <em>Thomas Cup</em> = Men’s Badminton vs. <em>Uber Cup</em> = Women’s · <em>Durand Cup</em> = Asia’s oldest football tournament (1888) · <em>Nehru Trophy</em> is BOTH Hockey and Kerala’s Vembanad Boat Race (<em>Vallam Kali</em>)!"
          ],
          tip: "Western Ghats gaps north → south: <strong>Thal</strong> (Mumbai–Nashik) → <strong>Bhor</strong> (Mumbai–Pune) → <strong>Pal</strong> (KL–TN) → <strong>Shencottah</strong> (Madurai–Kollam)."
        },
        {
          kind: "cards",
          heading: "Passes, Rivers, Sanctuaries, Peaks &amp; Trophies",
          items: [byId[1].formulas[10], byId[1].formulas[11], byId[1].formulas[12], byId[1].formulas[13], byId[2].formulas[7]]
        }
      ]
    }
  ];

  return {
    intro: [{
      id: "start",
      title: "Start here",
      sections: [
        ["XAT GK strategy (10-year pattern)", "XAT Part 2 has ~20 Qs in 10 minutes with <strong>ZERO negative marking</strong> — never leave a question blank! Current affairs now makes up ~63% of XAT GK (up from ~24% in 2017–20), and ~27% of questions are match / order / odd-one-out."],
        ["Three-pass 10-minute method", "<strong>Min 1–6:</strong> hit everything you know at sight. <strong>Min 7–9:</strong> eliminate matching/ordering options via 1–2 known anchors. <strong>Min 10:</strong> fill every blank."],
        ["Live PYQ pool", "Connects straight into <strong>Mock Portal → Topic Drill</strong> (all XAT 2023–2026 + SBI/IBPS/RBI GK questions, zero duplicates)."]
      ]
    }],
    chapters: [
      ["Geography, History & Polity", 1, 3],
      ["World, Awards & Science", 4, 6],
      ["Deep Dives & Stories", 7, 10]
    ],
    sessions
  };
})();
