export const CLUB_INFO = {
  name: "Technovation",
  subtitle: "The Networking Club",
  brandTheme: "The Network of Ideas",
  heroSignal: "CONNECTION ESTABLISHED → ONE NETWORK. COUNTLESS POSSIBILITIES.",
  college: "ABES Engineering College, Ghaziabad",
  department: "Department of Computer Science & Engineering",
  motto: "Per Scientiam Ad Astra · Through Knowledge to the Stars",
  tagline: "Where connections spark innovation, and technology bridges every gap.",
  email: "abes.technovation@gmail.com",
  instagram: "https://instagram.com/abes_technovation",
  linkedin: "https://linkedin.com/company/technovation-abesec",
  github: "https://github.com/technovation-abes",
  establishedYear: 2019,
  metrics: [
    { label: "Official Wings", value: "6 Departments", target: 6, suffix: "" },
    { label: "Active Contributors", value: "35+ Members", target: 35, suffix: "+" },
    { label: "Flagship Arenas", value: "3 Major Events", target: 3, suffix: "" },
    { label: "Alumni Network", value: "500+ Engineers", target: 500, suffix: "+" },
  ],
  manifesto: {
    title: "The Genesis & Purpose",
    lead: "Technovation was founded within the Department of Computer Science & Engineering at ABESEC with a singular doctrine: classrooms teach theorems, but the real world demands creation.",
    paragraphs: [
      "We did not begin with grand auditoriums or corporate sponsorships. Technovation was forged in computer labs and dormitory rooms, amidst tangled Ethernet cables, router configurations, and late-night debugging sessions.",
      "Today, we are an autonomous student-driven collective bridging computer networking, cybersecurity, distributed systems, full-stack software, and digital production. We take raw passion and refine it into professional mastery."
    ],
    pillars: [
      {
        number: "01",
        title: "Radical Curiosity",
        description: "Question existing abstractions. Trace packets down to the silicon, wire, and socket layer."
      },
      {
        number: "02",
        title: "Relentless Craft",
        description: "Zero shoddy prototypes. We ship clean code, resilient networks, balanced circuits, and artful design."
      },
      {
        number: "03",
        title: "Determinism Over Magic",
        description: "Understand edge cases and failure modes under network partitions and high traffic."
      },
      {
        number: "04",
        title: "Open Guild Standards",
        description: "Share knowledge freely across senior and junior cohorts with fearless peer-to-peer mentorship."
      }
    ]
  }
};

export const HEX_NETWORK_DOMAINS = [
  {
    id: "networking",
    title: "Networking",
    icon: "Network",
    accent: "#00f0ff",
    packetTag: "LAYER 1–7",
    shortDesc: "TCP/IP routing, socket architectures, DNS internals, and live packet telemetry.",
    metric: "10k+ Packets Analyzed"
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    icon: "ShieldAlert",
    accent: "#ff4d1c",
    packetTag: "SECOPS / CTF",
    shortDesc: "Network defense, Wireshark forensics, cryptography, and CyberQuest CTF arenas.",
    metric: "Annual CTF Lab"
  },
  {
    id: "emerging-tech",
    title: "Emerging Tech",
    icon: "Cpu",
    accent: "#a855f7",
    packetTag: "NEXT-GEN",
    shortDesc: "Quantum circuits, distributed cloud, AI pipelines, and experimental systems engineering.",
    metric: "5-Day Quantum Labs"
  },
  {
    id: "collaboration",
    title: "Collaboration",
    icon: "Users",
    accent: "#00d084",
    packetTag: "MESH SYNC",
    shortDesc: "Cross-wing alliances linking coders, designers, speakers, and stage orchestrators.",
    metric: "6 Synchronized Wings"
  },
  {
    id: "innovation",
    title: "Innovation",
    icon: "Zap",
    accent: "#ffb703",
    packetTag: "BUILD MODE",
    shortDesc: "Turning raw campus ideas into deployed tools, 24-hour hack prototypes, and Vertigo demos.",
    metric: "500+ Alumni Builders"
  }
];

export const VISION_MISSION = {
  vision: {
    id: "vision-core",
    code: "NODE // VISION",
    title: "The Network of Ideas",
    statement: "To build ABESEC's premier student-led technical mesh where curiosity evolves into systems-level mastery, resilient engineering, and collaborative leadership."
  },
  missions: [
    {
      id: "mission-1",
      code: "LINK // 01",
      title: "Hands-On Packet & Code Mastery",
      description: "Bridge theory and production by running live Wireshark labs, CTF battlegrounds, and full-stack build sprints.",
      accent: "#00f0ff"
    },
    {
      id: "mission-2",
      code: "LINK // 02",
      title: "Cross-Disciplinary Guild Synergy",
      description: "Unite engineers, designers, writers, and cinematographers under one shared operational protocol.",
      accent: "#00d084"
    },
    {
      id: "mission-3",
      code: "LINK // 03",
      title: "Open Peer Mentorship",
      description: "Pass real-world craft from senior leads to incoming 1st and 2nd year cohorts without gatekeeping.",
      accent: "#f72585"
    }
  ]
};

export const TIMELINE_MILESTONES = [
  {
    year: "2019",
    nodeId: "NODE-01",
    title: "Genesis in CSE Labs",
    tag: "ORIGIN SIGNAL",
    accent: "#00f0ff",
    description: "Technovation is founded inside ABESEC's CSE department with router racks, Ethernet patch panels, and late-night packet tracing."
  },
  {
    year: "2021",
    nodeId: "NODE-02",
    title: "TypoBuzz & CyberQuest Arenas Launch",
    tag: "FLAGSHIP PROTOCOL",
    accent: "#ff4d1c",
    description: "Introduced live-leaderboard speed-typing duels and timed Capture The Flag challenges for campus engineers."
  },
  {
    year: "2023",
    nodeId: "NODE-03",
    title: "GitHub Education & Quantum Immersions",
    tag: "BANDWIDTH UPGRADE",
    accent: "#00d084",
    description: "Scaled into a 6-wing ecosystem delivering GitHub-sponsored web masterclasses, C++ deep dives, and 5-day Quantum workshops."
  },
  {
    year: "2025–26",
    nodeId: "NODE-04",
    title: "Vertigo Mega-Symposium & 500+ Alumni Mesh",
    tag: "FULL MESH ACTIVE",
    accent: "#f72585",
    description: "35+ active builders across 6 wings powering 24-hour Hack-for-Impact sprints, live OBS broadcasts, and an expanding alumni network."
  }
];

export const DOMAIN_RADAR = [
  {
    id: "networking",
    name: "Networking",
    short: "NET",
    angle: -90,
    accent: "#00f0ff",
    icon: "Network",
    summary: "Packet-level mastery across TCP/IP, routing protocols, DNS resolution, and socket programming.",
    tools: ["Wireshark", "tcpdump", "Cisco Packet Tracer", "Nginx"],
    skillTree: [
      { tier: "LVL 1 · SIGNAL", title: "OSI & TCP/IP Foundations", xp: "100 XP", detail: "IPv4/IPv6 subnetting, ARP, ICMP diagnostics, and port handshakes." },
      { tier: "LVL 2 · ROUTING", title: "Packet Capture & Protocol Labs", xp: "250 XP", detail: "Deep packet inspection with Wireshark, DNS/HTTP tracing, and firewall rules." },
      { tier: "LVL 3 · ARCHITECT", title: "Distributed Load & Edge Mesh", xp: "500 XP", detail: "Reverse proxies, BGP concepts, WebSockets, and resilient multi-node topologies." }
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    short: "SEC",
    angle: -30,
    accent: "#ff4d1c",
    icon: "ShieldAlert",
    summary: "Offensive and defensive security engineered through CTFs, forensics, and vulnerability auditing.",
    tools: ["Kali Linux", "Burp Suite", "Nmap", "CyberChef"],
    skillTree: [
      { tier: "LVL 1 · RECON", title: "Linux Hardening & Enumeration", xp: "100 XP", detail: "Shell permissions, port scanning, OSINT, and basic cipher decoding." },
      { tier: "LVL 2 · EXPLOIT", title: "Web & PCAP Forensics", xp: "250 XP", detail: "OWASP Top 10 vectors, steganography extraction, and traffic anomaly hunting." },
      { tier: "LVL 3 · DEFENDER", title: "CyberQuest Red/Blue Ops", xp: "500 XP", detail: "Design and defend live CTF infrastructure under timed attack simulations." }
    ]
  },
  {
    id: "emerging-tech",
    name: "Emerging Tech",
    short: "QNT/AI",
    angle: 30,
    accent: "#a855f7",
    icon: "Cpu",
    summary: "Exploring frontier compute from quantum gate simulation to cloud-native AI and automation.",
    tools: ["Qiskit", "Docker", "Python", "AWS"],
    skillTree: [
      { tier: "LVL 1 · CORE", title: "Cloud Containers & Linux", xp: "100 XP", detail: "Containerized environments, CI pipelines, and reproducible Python toolchains." },
      { tier: "LVL 2 · FRONTIER", title: "Quantum Gates & Applied ML", xp: "250 XP", detail: "Qubit superposition circuits, entanglement labs, and inference APIs." },
      { tier: "LVL 3 · PIONEER", title: "Autonomous Campus Systems", xp: "500 XP", detail: "Deploy high-throughput telemetry services and interactive tech demos." }
    ]
  },
  {
    id: "innovation",
    name: "Innovation",
    short: "INNOV",
    angle: 90,
    accent: "#ffb703",
    icon: "Sparkles",
    summary: "Rapid prototyping from whiteboard architecture to live hackathon-winning production builds.",
    tools: ["React", "Node.js", "Figma", "Go"],
    skillTree: [
      { tier: "LVL 1 · IDEATION", title: "Problem Framing & Wireframes", xp: "100 XP", detail: "User flows, systems sketching, and rapid UI prototypes in Figma." },
      { tier: "LVL 2 · PROTOTYPE", title: "Full-Stack MVP Sprints", xp: "250 XP", detail: "API design, real-time state, and responsive glassmorphic interfaces." },
      { tier: "LVL 3 · LAUNCH", title: "Vertigo 24H Hack Deployment", xp: "500 XP", detail: "Ship resilient solutions live on stage in front of alumni & industry judges." }
    ]
  },
  {
    id: "problem-solving",
    name: "Problem Solving",
    short: "ALGO",
    angle: 150,
    accent: "#f72585",
    icon: "Terminal",
    summary: "Algorithmic precision, memory-aware C++ engineering, and high-speed debugging under pressure.",
    tools: ["C++ STL", "GDB", "Git", "VS Code"],
    skillTree: [
      { tier: "LVL 1 · SYNTAX", title: "Data Structures & Complexity", xp: "100 XP", detail: "Arrays, hash maps, trees, and deterministic asymptotic analysis." },
      { tier: "LVL 2 · CONTEST", title: "Graph Routing & DP Optimization", xp: "250 XP", detail: "Shortest-path solvers, bitmasks, and timed competitive rounds." },
      { tier: "LVL 3 · SYSTEMS", title: "Low-Latency Code Mastery", xp: "500 XP", detail: "Memory management, concurrency primitives, and sudden-death decryption." }
    ]
  },
  {
    id: "collaboration",
    name: "Collaboration",
    short: "SYNC",
    angle: 210,
    accent: "#00d084",
    icon: "Share2",
    summary: "Multi-wing execution combining PR outreach, stage ops, editorial clarity, and 4K broadcast production.",
    tools: ["GitHub", "Notion", "OBS Studio", "DaVinci Resolve"],
    skillTree: [
      { tier: "LVL 1 · HANDSHAKE", title: "Git Workflows & Team Comms", xp: "100 XP", detail: "Branching, pull requests, documentation, and cross-wing briefings." },
      { tier: "LVL 2 · ORCHESTRATE", title: "Arena & Media Operations", xp: "250 XP", detail: "Sponsor outreach, live OBS switching, and auditorium stage flow." },
      { tier: "LVL 3 · COMMAND", title: "Guild Leadership & Mentorship", xp: "500 XP", detail: "Lead multi-disciplinary squads and mentor next-gen ABESEC builders." }
    ]
  }
];

export const DEPARTMENTS = [
  {
    id: "technical",
    name: "Technical Wing",
    shortName: "Technical",
    roleLabel: "The Architects & Systems Engineers",
    accentColor: "#00f0ff",
    badgeColor: "rgba(0, 240, 255, 0.15)",
    borderGlow: "rgba(0, 240, 255, 0.4)",
    icon: "Cpu",
    tagline: "Ex Nihilo Ad Codicem · Out of Nothing, Code",
    description: "The computational backbone of Technovation. We design resilient network topologies, engineer distributed web systems, conduct cybersecurity research, and build open-source tools.",
    disciplines: [
      "Computer Networks & Protocols (TCP/IP, BGP, DNS)",
      "Cybersecurity & Penetration Testing (CTFs, Network Defense)",
      "Cloud Infrastructure & DevOps (Docker, Linux, AWS)",
      "Full-Stack Web & Distributed Platforms (React, Node, Go)"
    ],
    tools: ["Linux", "Wireshark", "Docker", "Python", "React", "Bash", "Postman", "C/C++"],
    leads: ["Yash", "Shruti"],
    members: ["Dishant Ghalot", "Vadanta Kumar Chauhaan", "Aditya Dubey", "Samarth Verma", "Harsh Tiwari"],
    stat: "10k+ Packets Analyzed"
  },
  {
    id: "events",
    name: "Events Directorate",
    shortName: "Events",
    roleLabel: "The Orchestrators & Operations",
    accentColor: "#ff4d1c",
    badgeColor: "rgba(255, 77, 28, 0.15)",
    borderGlow: "rgba(255, 77, 28, 0.4)",
    icon: "CalendarCheck",
    tagline: "Precision Logistics, Electrifying Experiences",
    description: "The architects of campus atmosphere. From national hackathons to lightning tech-trivia tournaments, this wing transforms complex agendas into seamless, high-adrenaline productions.",
    disciplines: [
      "Tournament Operations & Bracket Flow",
      "Stage & Auditorium Coordination",
      "Crowd Dynamics & Participant Hospitality",
      "Inter-Collegiate Hackathon Management"
    ],
    tools: ["Notion", "Trello", "Google Workspace", "Live Timers", "Event Dashboards"],
    leads: ["Gudiya", "Aditya"],
    members: ["Aryan Jha", "Tushti Gupta", "Shrishti Gupta", "Gauri Jain", "Satyam Shukla"],
    stat: "6+ Annual Showdowns"
  },
  {
    id: "pr",
    name: "PR & Outreach",
    shortName: "PR & Outreach",
    roleLabel: "The Diplomats & Connectors",
    accentColor: "#00d084",
    badgeColor: "rgba(0, 208, 132, 0.15)",
    borderGlow: "rgba(0, 208, 132, 0.4)",
    icon: "Share2",
    tagline: "Forging Alliances, Amplifying Impact",
    description: "The ambassadors connecting Technovation with the wider tech ecosystem, securing sponsorships, partnering with tech communities, and maintaining active relationships with ABESEC faculty and alumni.",
    disciplines: [
      "Corporate & Tech Guild Sponsorships",
      "Campus Brand Representation & Public Affairs",
      "Speaker Curation & Industry Keynotes",
      "Inter-Society Cross-Collaborations"
    ],
    tools: ["LinkedIn", "CRM", "Email Outreach", "Canva", "Media Kits", "Press Releases"],
    leads: ["Kaushiki", "Harshvardhan"],
    members: ["Sanskriti Pandey", "Neha Gupta", "Samriddhi Johri", "Saavya Singh", "Sakshi Yadav"],
    stat: "15+ Tech Alliances"
  },
  {
    id: "graphics",
    name: "Graphics & Design",
    shortName: "Graphics",
    roleLabel: "The Visual Identity Architects",
    accentColor: "#f72585",
    badgeColor: "rgba(247, 37, 133, 0.15)",
    borderGlow: "rgba(247, 37, 133, 0.4)",
    icon: "Palette",
    tagline: "Visual Precision Across Every Pixel",
    description: "Shaping the aesthetic frontier of Technovation. From futuristic event posters and identity design to digital merchandise and UI components, this team crafts unmistakable visuals.",
    disciplines: [
      "Cyberpunk & Tech Poster Design",
      "Brand Identity & Vector Systems",
      "Motion Graphics & Teaser Trailers",
      "UI/UX Design for Club Portals"
    ],
    tools: ["Figma", "Adobe Illustrator", "Photoshop", "After Effects", "Blender"],
    leads: ["Anuj", "Anushka"],
    members: ["Ridah Abbasi", "Ananya Singh", "Anshita Garg", "Shifa Saifi", "Aaniya Singh"],
    stat: "100+ Original Posters"
  },
  {
    id: "content",
    name: "Content & Editorial",
    shortName: "Content",
    roleLabel: "The Chroniclers & Scribes",
    accentColor: "#ffb703",
    badgeColor: "rgba(255, 183, 3, 0.15)",
    borderGlow: "rgba(255, 183, 3, 0.4)",
    icon: "FileText",
    tagline: "Engineering Words with Precision",
    description: "The intellectual voice of Technovation. We produce clear documentation, event narratives, technical writeups, scriptwriting for stage productions, and thought leadership articles.",
    disciplines: [
      "Technical Scribing & Problem Statement Design",
      "Event Scripting & Emcee Briefings",
      "Club Publications & Case Files",
      "Social Media Storytelling & Copywriting"
    ],
    tools: ["Markdown", "Notion", "Grammarly", "Google Docs", "Substack"],
    leads: ["Juwairiyah"],
    members: ["Shreya Shekhar", "Aalia Idris", "Arush Dixit", "Pari", "Manasvi Singh"],
    stat: "50+ Published Digests"
  },
  {
    id: "production",
    name: "Production & Media",
    shortName: "Production",
    roleLabel: "The Cinematographers & Sound Engineers",
    accentColor: "#7928ca",
    badgeColor: "rgba(121, 40, 202, 0.15)",
    borderGlow: "rgba(121, 40, 202, 0.4)",
    icon: "Video",
    tagline: "Quiet on Set, Loud on Screen",
    description: "The studio force behind Technovation. We record live events, operate multi-camera live streaming rigs, edit cinematic aftermovies, and engineer crystal-clear auditorium audio.",
    disciplines: [
      "Multi-Angle 4K Event Cinematography",
      "Live Streaming (OBS, YouTube, Twitch)",
      "High-Fidelity Audio Mixing & Sound Engineering",
      "Color Grading & Post-Production Reels"
    ],
    tools: ["OBS Studio", "DaVinci Resolve", "Premiere Pro", "Sony Alpha Rigs", "Shure Audio"],
    leads: ["Zeeshan"],
    members: ["Aaryan Vashishta", "Tripti Sahani", "Smriti Patel", "Ankit", "Manas Kumar"],
    stat: "40+ Hours Broadcast"
  }
];

export const CORE_BOARD = [
  {
    name: "Shresth",
    role: "General Secretary",
    badge: "Core Executive",
    dept: "Core Board",
    bio: "Steers club vision, inter-departmental harmony, and strategic roadmap across ABESEC.",
    skills: ["Systems Strategy", "Leadership", "Cloud Ops", "Architecture"],
    linkedin: "https://linkedin.com/company/technovation-abesec",
    github: "https://github.com/technovation-abes",
    icon: "Crown"
  },
  {
    name: "Ayush",
    role: "Joint Secretary",
    badge: "Core Executive",
    dept: "Core Board",
    bio: "Leads technical strategy, member mentorship programs, and academic integrations.",
    skills: ["Computer Networks", "Cybersecurity", "Mentorship", "Full-Stack"],
    linkedin: "https://linkedin.com/company/technovation-abesec",
    github: "https://github.com/technovation-abes",
    icon: "ShieldCheck"
  },
  {
    name: "Chaitanya",
    role: "Joint Secretary",
    badge: "Core Executive",
    dept: "Core Board",
    bio: "Oversees operational execution, scheduling, and flagship tournament logistics.",
    skills: ["Arena Ops", "Team Sync", "DevOps", "Stage Flow"],
    linkedin: "https://linkedin.com/company/technovation-abesec",
    github: "https://github.com/technovation-abes",
    icon: "Zap"
  },
  {
    name: "Lavi",
    role: "Treasurer",
    badge: "Core Executive",
    dept: "Core Board",
    bio: "Manages financial budgeting, asset procurement, sponsorships, and resource accounting.",
    skills: ["Resource Ops", "Sponsorships", "Budgeting", "Procurement"],
    linkedin: "https://linkedin.com/company/technovation-abesec",
    github: "https://github.com/technovation-abes",
    icon: "DollarSign"
  }
];

export const UPCOMING_EVENT_TARGET = {
  eventName: "TypoBuzz 7.0 · Speed & Tech-Trivia Arena",
  venue: "ABESEC CSE Seminar Hall & Labs",
  dateLabel: "January 24, 2027 · 10:00 IST",
  isoDate: "2027-01-24T10:00:00+05:30"
};

export const FLAGSHIP_EVENTS = [
  {
    id: "typobuzz",
    name: "TypoBuzz",
    edition: "Editions 1.0 – 7.0",
    category: "Signature Flagship",
    accent: "#00f0ff",
    date: "Jan 24, 2027",
    participants: "320+ Competitors",
    venue: "CSE Lab Complex · Block A",
    tagline: "The Ultimate Speed & Tech-Trivia Showdown",
    summary: "Technovation's most beloved speed contest. Fast fingers, sharp tech acumen, and an interactive real-time leaderboard that evolves round by round.",
    highlights: [
      "Blind speed-typing duels with live projected leaderboards",
      "Multi-round tech-trivia covering networks, CS history, and OS internals",
      "Final Sudden-Death code syntax decryption sprint"
    ],
    status: "Registration Inactive",
    registrationActive: false,
    bannerTag: "COMPETITION"
  },
  {
    id: "cyberquest",
    name: "CyberQuest",
    edition: "Annual CTF",
    category: "Signature Flagship",
    accent: "#ff4d1c",
    date: "Mar 14, 2027",
    participants: "240+ Hackers",
    venue: "ABESEC Cyber Range · CSE",
    tagline: "Capture The Flag & Network Penetration",
    summary: "A timed cybersecurity and forensic battleground. Participants unravel cryptographic challenges, analyze pcap network packet dumps, and solve web exploitation puzzles.",
    highlights: [
      "Packet analysis using Wireshark & tcpdump",
      "Steganography and cryptographic cipher decoding",
      "Web vulnerabilities and secure coding challenges"
    ],
    status: "Registration Inactive",
    registrationActive: false,
    bannerTag: "CYBERSECURITY"
  },
  {
    id: "vertigo",
    name: "Vertigo",
    edition: "Annual Tech Fest",
    category: "Signature Flagship",
    accent: "#f72585",
    date: "Apr 18, 2027",
    participants: "600+ Innovators",
    venue: "ABESEC Main Auditorium",
    tagline: "The Culmination of Technology & Innovation",
    summary: "Technovation's annual mega-symposium bringing together engineering students, industry speakers, hackathons, and hardware showcases in one packed celebration.",
    highlights: [
      "Keynotes from industry leaders and alumni veterans",
      "Hack-for-Impact 24-hour sprint",
      "Department project exhibition & design galleries"
    ],
    status: "Registration Inactive",
    registrationActive: false,
    bannerTag: "MEGA SYMPOSIUM"
  }
];

export const EVENT_JOURNEY_STEPS = [
  {
    step: "01",
    title: "Signal Broadcast",
    subtitle: "Registration & Team Pairing",
    detail: "Participants register via the Technovation portal, choose their arena track, and receive encrypted docket IDs.",
    accent: "#00f0ff"
  },
  {
    step: "02",
    title: "Packet Handshake",
    subtitle: "Briefing & Warmup Node",
    detail: "Wings synchronize lab networks, verify credentials, and run live rules calibration before the clock starts.",
    accent: "#00d084"
  },
  {
    step: "03",
    title: "Arena Execution",
    subtitle: "Live Leaderboard Sprints",
    detail: "Multi-stage speed duels, PCAP flag captures, or 24-hour hack builds tracked in real time on auditorium displays.",
    accent: "#ff4d1c"
  },
  {
    step: "04",
    title: "Transmission Verified",
    subtitle: "Podium, Badges & Archives",
    detail: "Winners earn guild badges, industry swag, and archival induction into the Technovation Hall of Builders.",
    accent: "#f72585"
  }
];

export const WORKSHOPS = [
  {
    title: "Quantum Computing Workshop",
    duration: "5-Day Intensive",
    type: "Workshop",
    tag: "Emerging Tech",
    description: "Hands-on exploration of quantum computing foundations: qubits, superposition, quantum entanglement, and simulated quantum circuits."
  },
  {
    title: "Web Development Masterclass",
    duration: "Sponsored by GitHub Education",
    type: "Workshop",
    tag: "Full-Stack",
    description: "Full-day workshop on modern web architecture, cloud deployment, and Git version control collaboration."
  },
  {
    title: "Coding Contest + C++ Deep Dive",
    duration: "Hands-on Contest",
    type: "Contest",
    tag: "Competitive",
    description: "Algorithmic contest paired with deep dive into C++ STL, memory management, and pointers with guest GitHub Campus Experts."
  },
  {
    title: "Git & GitHub Version Control Immersion",
    duration: "2-Day Workshop",
    type: "Hands-on Lab",
    tag: "Open Source",
    description: "Practical branching strategies, merge conflicts, pull requests, and automated workflows."
  }
];

export const PROJECTS = [
  {
    id: "packet-pulse",
    repo: "technovation-abes/packet-pulse",
    name: "PacketPulse Telemetry",
    category: "Networking",
    status: "LIVE",
    accent: "#00f0ff",
    description: "Real-time campus lab packet visualizer and TCP/DNS latency monitor engineered for networking workshops.",
    stack: ["Python", "Scapy", "React", "WebSockets"],
    team: ["Yash", "Dishant Ghalot", "Aditya Dubey"],
    stars: 48,
    commits: 142
  },
  {
    id: "cyberquest-arena",
    repo: "technovation-abes/cyberquest-ctf",
    name: "CyberQuest CTF Engine",
    category: "Cybersecurity",
    status: "ACTIVE DEV",
    accent: "#ff4d1c",
    description: "Isolated container-based Capture The Flag scoreboard with dynamic flag rotation and PCAP forensics labs.",
    stack: ["Docker", "Go", "Linux", "Wireshark"],
    team: ["Shruti", "Samarth Verma", "Ayush"],
    stars: 64,
    commits: 215
  },
  {
    id: "typobuzz-live",
    repo: "technovation-abes/typobuzz-sync",
    name: "TypoBuzz Live Arena",
    category: "Web & Cloud",
    status: "LIVE",
    accent: "#00d084",
    description: "Low-latency multiplayer typing & tech-trivia platform powering projected real-time auditorium leaderboards.",
    stack: ["React", "Node.js", "Socket.IO", "Tailwind"],
    team: ["Vadanta Kumar Chauhaan", "Harsh Tiwari", "Chaitanya"],
    stars: 53,
    commits: 189
  },
  {
    id: "quantum-sim-kit",
    repo: "technovation-abes/qbit-playground",
    name: "Qubit Circuit Lab",
    category: "Emerging Tech",
    status: "OPEN SOURCE",
    accent: "#a855f7",
    description: "Interactive Bloch sphere and quantum gate visualizer built as companion labware for the 5-day Quantum workshop.",
    stack: ["Python", "Qiskit", "Three.js", "FastAPI"],
    team: ["Yash", "Shruti", "Sakshi Yadav"],
    stars: 39,
    commits: 94
  },
  {
    id: "vertigo-pass",
    repo: "technovation-abes/vertigo-dispatch",
    name: "Vertigo Event Mesh",
    category: "Web & Cloud",
    status: "LIVE",
    accent: "#f72585",
    description: "QR check-in, stage schedule synchronization, and multi-wing volunteer dispatch hub for Vertigo Tech Fest.",
    stack: ["React", "TypeScript", "PostgreSQL", "Docker"],
    team: ["Gudiya", "Aditya", "Anuj"],
    stars: 41,
    commits: 127
  },
  {
    id: "netguard-scanner",
    repo: "technovation-abes/netguard-audit",
    name: "NetGuard Port Auditor",
    category: "Cybersecurity",
    status: "ARCHIVED",
    accent: "#ffb703",
    description: "CLI network hygiene scanner checking lab subnet services, TLS cert expiry, and open socket exposures.",
    stack: ["C++", "Bash", "OpenSSL", "Nmap"],
    team: ["Harsh Tiwari", "Ayush", "Satyam Shukla"],
    stars: 31,
    commits: 76
  }
];

export const COMMUNITY_PILLARS = [
  {
    id: "learn",
    step: "01",
    title: "Learn",
    accent: "#00f0ff",
    icon: "BookOpen",
    description: "Master computer networks, Linux, cybersecurity, and full-stack engineering through senior-led labs."
  },
  {
    id: "contribute",
    step: "02",
    title: "Contribute",
    accent: "#00d084",
    icon: "GitPullRequest",
    description: "Ship open-source club tooling, author CTF challenges, design posters, or run multi-cam livestreams."
  },
  {
    id: "collaborate",
    step: "03",
    title: "Collaborate",
    accent: "#f72585",
    icon: "Users",
    description: "Work across all 6 specialized wings where engineers, designers, editors, and outreach leads operate as one."
  },
  {
    id: "grow",
    step: "04",
    title: "Grow",
    accent: "#ffb703",
    icon: "TrendingUp",
    description: "Join 500+ Technovation alumni engineers mentoring cohorts into industry roles and national hackathons."
  }
];

export const ACHIEVEMENT_BADGES = [
  {
    id: "first-packet",
    name: "First Packet Traced",
    tier: "INITIATE",
    accent: "#00f0ff",
    icon: "Radio",
    criteria: "Analyzed live TCP/DNS streams in a Technical Wing lab."
  },
  {
    id: "typobuzz-ace",
    name: "TypoBuzz Speedster",
    tier: "ARENA",
    accent: "#00d084",
    icon: "Zap",
    criteria: "Cleared 90+ WPM & sudden-death syntax decryption."
  },
  {
    id: "cyberquest-defender",
    name: "CyberQuest Defender",
    tier: "SECOPS",
    accent: "#ff4d1c",
    icon: "ShieldCheck",
    criteria: "Captured PCAP, crypto, and web flags in CyberQuest."
  },
  {
    id: "open-source-node",
    name: "Open Source Contributor",
    tier: "BUILDER",
    accent: "#a855f7",
    icon: "GitBranch",
    criteria: "Merged verified PRs across Technovation club repos."
  },
  {
    id: "vertigo-architect",
    name: "Vertigo Architect",
    tier: "FLAGSHIP",
    accent: "#f72585",
    icon: "Award",
    criteria: "Shipped a 24-hour Hack-for-Impact build at Vertigo."
  },
  {
    id: "guild-mentor",
    name: "Core Mentor",
    tier: "ELITE",
    accent: "#ffb703",
    icon: "Crown",
    criteria: "Led workshops & onboarded incoming 1st-year nodes."
  }
];

export const TESTIMONIALS = [
  {
    quote: "CyberQuest helped improve my cybersecurity knowledge.",
    author: "Rohan Sharma",
    meta: "B.Tech CSE · CyberQuest Finalist"
  },
  {
    quote: "TypoBuzz turned late-night coding into an electric auditorium sport—nothing beats seeing your handle climb the live leaderboard.",
    author: "Ananya Verma",
    meta: "CSE (AI/ML) · TypoBuzz 6.0"
  },
  {
    quote: "Starting in the Graphics wing taught me how real design systems ship alongside engineers under hackathon deadlines.",
    author: "Kabir Malhotra",
    meta: "CSE · Vertigo Design Cohort"
  },
  {
    quote: "Tracing real packets in Technical Wing workshops made OS and Computer Networks click way faster than any textbook.",
    author: "Prerna Gupta",
    meta: "IT · ABESEC Cohort"
  },
  {
    quote: "Technovation's 6-wing culture feels like running a real tech startup inside campus—everyone owns their craft.",
    author: "Devansh Tiwari",
    meta: "Alumni Engineer · Class of 2024"
  }
];

export const GALLERY_ITEMS = [
  {
    id: "gal-1",
    eventName: "TypoBuzz 6.0 Grand Finale",
    year: "2026",
    category: "Flagship Arena",
    accent: "#00f0ff",
    aspect: "tall",
    badge: "300+ PARTICIPANTS",
    description: "Packed CSE seminar hall watching the live projected leaderboard during the sudden-death code decryption round.",
    telemetry: "CAM-01 · CSE LABS"
  },
  {
    id: "gal-2",
    eventName: "CyberQuest PCAP Forensics Night",
    year: "2025",
    category: "Cybersecurity",
    accent: "#ff4d1c",
    aspect: "medium",
    badge: "CTF RANGE",
    description: "Teams hunting hidden steganography payloads and decoding encrypted packets inside the ABESEC cyber lab.",
    telemetry: "NODE-SEC · 6H SPRINT"
  },
  {
    id: "gal-3",
    eventName: "Vertigo Hack-for-Impact",
    year: "2025",
    category: "Mega Symposium",
    accent: "#f72585",
    aspect: "tall",
    badge: "24H HACKATHON",
    description: "24 hours of hardware prototypes, distributed web apps, and midnight mentorship rounds at the main auditorium.",
    telemetry: "MAIN AUDI · LIVE"
  },
  {
    id: "gal-4",
    eventName: "Quantum Computing 5-Day Lab",
    year: "2024",
    category: "Emerging Tech",
    accent: "#a855f7",
    aspect: "short",
    badge: "EMERGING TECH",
    description: "Students simulating Bell states and quantum entanglement circuits during Technovation's 5-day intensive.",
    telemetry: "QBIT-LAB · ABESEC"
  },
  {
    id: "gal-5",
    eventName: "GitHub Education Web Masterclass",
    year: "2024",
    category: "Workshop",
    accent: "#00d084",
    aspect: "medium",
    badge: "GITHUB SUPPORTED",
    description: "Hands-on Git branching, pull requests, and cloud deployment workflows with GitHub Campus Experts.",
    telemetry: "OPEN SOURCE · LAB 2"
  },
  {
    id: "gal-6",
    eventName: "Production & Broadcast Control Desk",
    year: "2025",
    category: "Behind The Scenes",
    accent: "#7928ca",
    aspect: "short",
    badge: "4K LIVESTREAM",
    description: "The Production & Media wing running multi-camera OBS switching and live audio mixing for Vertigo keynotes.",
    telemetry: "STUDIO-RIG · 60FPS"
  }
];

export const MEMORY_REEL = [
  {
    year: "2019",
    title: "First Ethernet Rack",
    caption: "Router cables, ping tests, and the founding 12 CSE engineers.",
    accent: "#00f0ff"
  },
  {
    year: "2021",
    title: "TypoBuzz 1.0 Debut",
    caption: "A terminal leaderboard prototype sparks a campus tradition.",
    accent: "#00d084"
  },
  {
    year: "2023",
    title: "GitHub & C++ Immersion",
    caption: "Over 200 freshmen ship their first pull requests & STL solutions.",
    accent: "#ffb703"
  },
  {
    year: "2024",
    title: "CyberQuest CTF Expansion",
    caption: "Custom Dockerized cyber range opens to inter-branch teams.",
    accent: "#ff4d1c"
  },
  {
    year: "2025",
    title: "Vertigo Mega-Symposium",
    caption: "600+ innovators, keynote alumni, and 4K multi-cam broadcast.",
    accent: "#f72585"
  },
  {
    year: "2026+",
    title: "The Network of Ideas",
    caption: "35+ core builders and 500+ alumni forming one living digital mesh.",
    accent: "#a855f7"
  }
];

export const FAQS = [
  {
    question: "Who can join Technovation?",
    answer: "Recruitment is open to students across all B.Tech branches at ABES Engineering College! While the primary annual drive focuses on 1st and 2nd year students, passionate builders from any year are encouraged to apply."
  },
  {
    question: "How does the recruitment process work?",
    answer: "Our recruitment takes place annually. Candidates submit an application, participate in department-specific challenges or task submissions (e.g. coding problem, design task, or logistics scenario), followed by a personal interview with core leads and faculty advisors."
  },
  {
    question: "Which department should I choose?",
    answer: "Choose according to your passions: Technical Wing for coding & networks, Graphics for visual/UI design, Events for stage management & hosting, PR & Outreach for corporate networking, Content for writing & storytelling, or Production for photography & video editing."
  },
  {
    question: "Do I need prior experience in networking or coding?",
    answer: "Not necessarily! We value genuine curiosity, dedication to learn, and proactive teamwork above all else. Our senior members conduct extensive mentorship sessions to get new recruits up to speed."
  }
];
