export type Metric = { num: string; label: string };
export type CaseBlock = { heading: string; body: string };

export type Project = {
  id: string;
  code: string;
  flagship: boolean;
  title: string;
  category: string;
  value: string;
  tags: string[];
  metrics: Metric[];
  blocks: CaseBlock[];
  github?: string;
  demo?: string;
  video?: string;
  apk?: string;
};

export const projects: Project[] = [
  {
    id: "ah",
    code: "AH",
    flagship: false,
    title: "authz-hunt",
    category: "API Security",
    value: "Proves when one user can reach another user's data through an API, then stops the bug from coming back.",
    tags: ["Python", "YAML", "SARIF", "GitHub Actions", "Docker"],
    metrics: [
      { num: "8 of 8", label: "leaks found in VAmPI, with no false alarms" },
      { num: "148", label: "automated tests" },
    ],
    blocks: [
      {
        heading: "Problem",
        body: "Broken access control is first and fifth in the OWASP API Security Top 10. It usually slips in when someone changes a handler or a query, and nobody notices that Bob can now read Alice's invoice. A scanner cannot tell, because the answer depends on who owns what.",
      },
      {
        heading: "How it works",
        body: "It replays each user's requests as every other user. Each user's private data holds a unique hidden string, called a canary. If Bob's answer contains Alice's canary, that is a leak with proof attached. For actions such as delete, it checks the object afterwards as its real owner.",
      },
      {
        heading: "The key decision",
        body: "Do not trust status codes. An app can answer 200 with an empty page, or accept a change and quietly ignore it. On the same requests, a check that only reads status codes raised 3 false alarms on the vulnerable app and 6 on the fixed one. authz-hunt raised none.",
      },
      {
        heading: "Staying fixed",
        body: "It writes an access map of who can do what, which a team reviews like code. When a pull request gives someone access they did not have before, the build fails.",
      },
      {
        heading: "Testing & limits",
        body: "Measured on VAmPI, a vulnerable API written by someone else. It is a small benchmark: 4 documented bugs across 22 request and user pairs, with a requests file written for that app. It only tests the requests it is given, it needs test users and planted data, and it has no real-world finding yet. It refuses to send requests to public hosts.",
      },
    ],
    github: "https://github.com/Affan-cybersecuritist/authz-hunt",
  },
  {
    id: "th",
    code: "TH",
    flagship: true,
    title: "Thehro",
    category: "FinTech Security · Android & Web",
    value: "Holds a risky UPI payment while a scam call is still on — and starts the cooling wait only after you hang up.",
    tags: ["Kotlin", "Jetpack Compose", "JavaScript", "Supabase", "AES-GCM", "HMAC"],
    metrics: [
      { num: "25+", label: "UPI & bank apps guarded" },
      { num: "30 min", label: "Post-call cooling hold" },
    ],
    blocks: [
      {
        heading: "Problem",
        body: "India recorded 28.15 lakh cyber fraud cases in 2025 with ₹22,495 crore lost (Ministry of Home Affairs data, Feb 2026). “Digital arrest”, fake courier, and KYC scams all follow the same playbook: keep the victim on a live call and talk them past fixed timers and one-off warnings.",
      },
      {
        heading: "Context",
        body: "Built for iQOO Builders Cup, India Edition 2026 (FinTech and Commerce), where it was shortlisted in the top 100. Shipped as a signed Android APK (Android 10+) plus a companion web app with a one-minute guided demo and WhatsApp-Web-style phone pairing.",
      },
      {
        heading: "Architecture",
        body: "Correlates phone and WhatsApp call state, SMS and WhatsApp notification previews, payment links, and scanned QRs into one live call story on-device. Places a stop screen over 25 UPI, bank, and money apps during or within 30 minutes of an unknown or reported call, holds high-risk instructions without debiting funds, starts a 30-minute wait (60 minutes from ₹50,000) only after hang-up, and resets the clock if the caller calls back. Also catches swapped shop QRs and “scan to receive” QRs.",
      },
      {
        heading: "Key decisions",
        body: "Rules decide every payment offline and are unit-tested across both Kotlin and JavaScript. AI (Supabase Edge Function → OpenRouter/Gemini/Groq, answering in English, Hindi, or Tamil) is strictly a second opinion on ambiguous messages and can only add a warning, never remove one. A trusted person can release a held payment early using a 6-digit HMAC code (RFC 4226 style) generated on their device. Web pairing encrypts calls and warnings client-side with AES-GCM so the server only ever stores ciphertext.",
      },
      {
        heading: "Testing & limits",
        body: "Tested live on two physical phones (Honor Android 13 and Motorola Android 15) plus automated emulator runs on every push; GitHub Actions builds and signs thehro.apk with a persistent release key. Limitations are disclosed plainly: it cannot block another UPI app directly (it overlays a stop screen via Usage Access and Display Over Other Apps), and its secondary message model scores 98.5% on held-out source data vs 77% on unseen Indian-style messages.",
      },
    ],
    github: "https://github.com/Affan-cybersecuritist/thehro",
    demo: "https://affan-cybersecuritist.github.io/thehro/",
    video: "https://drive.google.com/file/d/1L1IBjzM08UuYPnntEOulikQp78IsZYq9/view",
    apk: "https://github.com/Affan-cybersecuritist/thehro/releases/latest/download/thehro.apk",
  },
  {
    id: "ra",
    code: "RA",
    flagship: false,
    title: "Risk Autopsy",
    category: "Fraud & Risk · AI",
    value: "Doesn't just flag fraud — proves a new risk policy is safer and cheaper than the one live today, before it ships.",
    tags: ["Python", "scikit-learn", "FastAPI", "React", "Groq"],
    metrics: [
      { num: "98.2%", label: "Precision, 10-seed adversarial avg" },
      { num: "8", label: "Automated gates per policy change" },
    ],
    blocks: [
      {
        heading: "Problem",
        body: "A fraud model answers “is this transaction fraud?” It doesn't answer the harder question a risk team actually needs before shipping a change: is this new policy safer and cheaper than the one already running in production?",
      },
      {
        heading: "Context",
        body: "Built for Razorpay's AI Buildathon (Track 2: AI Risk Manager), scoped to one loss category end-to-end — coordinated chargeback and return-abuse rings — rather than a generic fraud classifier.",
      },
      {
        heading: "Architecture",
        body: "Every candidate policy has to clear an 8-gate automated review before it's deployable: historical regression, adversarial coverage, evasion distance, fairness, off-policy value, blast radius, economic (₹) value, and complexity. An autonomous agent runs the full loss → autopsy → discover → attack → harden loop on its own, stopping only for the human approval gate.",
      },
      {
        heading: "The key decision",
        body: "Defense-only, enforced structurally rather than just described: the LLM proposes candidate policies, but every threshold is fit by scikit-learn on real data, never by the model. A policy can't go live without a human clicking approve through a server-verified, short-lived signed token — no autonomous fund movement, no autonomous punitive action, ever.",
      },
      {
        heading: "Result",
        body: "Baseline rule (32.9% precision, 57 false positives) → a discovered behavioral policy (90.6% precision, 5 false positives, leakage-checked) → an adversarially hardened policy (100% precision/recall on its headline population). That number is disclosed honestly, not cherry-picked: it holds at 98.2% ± 1.8% precision across 10 independent seeds, and 74.7–80.8% on populations built deliberately harder to catch.",
      },
    ],
    github: "https://github.com/Affan-cybersecuritist/Risk-Autopsy",
    demo: "https://risk-autopsy.onrender.com",
  },
  {
    id: "ng",
    code: "NG",
    flagship: false,
    title: "Network Guardian",
    category: "Network Security · AI",
    value: "An anomaly-based intrusion detector that streams live traffic and explains its own alerts.",
    tags: ["Python", "Isolation Forest", "Scapy", "SHAP", "FastAPI", "AbuseIPDB"],
    metrics: [
      { num: "94.3%", label: "ROC-AUC · 97.5% precision" },
      { num: "71.2%", label: "Detection on unseen attacks" },
    ],
    blocks: [
      {
        heading: "Problem",
        body: "Signature-based intrusion detection only catches attacks that already have a signature. Anything novel slips through, and rule-based systems leave analysts drowning in false positives they can't explain.",
      },
      {
        heading: "Context",
        body: "The problem statement was originally scoped for a Smart India Hackathon (NTRO) track on network anomaly detection. Built independently afterward as a full-stack personal project with Docker deployment.",
      },
      {
        heading: "Architecture",
        body: "An Isolation Forest model trains on benign traffic only, learning what “normal” looks like instead of memorizing known signatures. Real-time capture runs via Scapy AsyncSniffer over WebSockets (/ws/live), alongside pcap/pcapng upload, a WAF layer for injection/XSS, AbuseIPDB threat-intel lookup, SQLite alert persistence, and an engineered auth_bruteforce_score (rolling 60-second window catching throttled SSH/FTP/Telnet guessing, force-flagged at ≥ 15 attempts).",
      },
      {
        heading: "Explainability",
        body: "Every alert carries a SHAP (TreeExplainer) attribution of which traffic features drove the score — the difference between “this is suspicious” and “this is suspicious because of X, Y, Z.” Flow vs host/content feature constraints are explicitly disclosed in every API response.",
      },
      {
        heading: "Result",
        body: "0.943 ROC-AUC and 97.5% precision (67.3% recall) on the NSL-KDD held-out test set, with a 71.2% detection rate on completely unseen attack types — the harder, more honest number.",
      },
    ],
    github: "https://github.com/Affan-cybersecuritist/network-guardian",
    demo: "https://network-guardian-2.onrender.com/",
  },
  {
    id: "ci",
    code: "CI",
    flagship: false,
    title: "Compliance Intelligence",
    category: "GRC · AI",
    value: "An AI auditor that never asserts a verdict without citing the exact policy sentence behind it.",
    tags: ["FastAPI", "RAG", "Ollama", "Embeddings", "SQLite", "Claude API"],
    metrics: [
      { num: "93", label: "ISO 27001:2022 controls" },
      { num: "25", label: "DPDP Act 2023 controls" },
    ],
    blocks: [
      {
        heading: "Problem",
        body: "Compliance audits against ISO 27001 or India's DPDP Act are usually manual, checklist-driven work — slow, inconsistent, and hard to verify afterward.",
      },
      {
        heading: "Architecture",
        body: "A FastAPI backend runs dual retrieval (TF-IDF or all-MiniLM-L6-v2 sentence-transformer embeddings) over PDF/DOCX/TXT policy documents using local Ollama (Llama 3.2) by default or opt-in Claude API. Audits against 93 ISO 27001:2022 Annex A controls and 25 DPDP Act 2023/Rules 2025 controls, with SQLite-backed run history and a dedicated DPDP gap view showing what an ISO-only program misses.",
      },
      {
        heading: "The key decision",
        body: "Code-level anti-hallucination guardrail: if the model's quoted evidence doesn't appear verbatim in the retrieved policy text, the verdict is automatically forced to Missing. Every Met or Partially Met claim is tied to verifiable source text, never a bare guess.",
      },
    ],
    github: "https://github.com/Affan-cybersecuritist/compliance-intelligence",
  },
  {
    id: "zt",
    code: "ZT",
    flagship: false,
    title: "ZeroTrustUs",
    category: "Zero Trust · GRC",
    value: "A Zero Trust auditor for banking-grade databases, built to run fully offline.",
    tags: ["LangChain", "Ollama · Llama 3.2", "Next.js", "TypeScript"],
    metrics: [{ num: "Shortlisted", label: "SuRaksha 2.0, Canara Bank" }],
    blocks: [
      {
        heading: "Context",
        body: "Built at Canara Bank's SuRaksha Cyber Hackathon 2.0 — team shortlisted in the top 100.",
      },
      {
        heading: "Architecture",
        body: "A LangChain SQL-agent backend running local Ollama/Llama 3.2 audits database configurations against regulatory baselines, paired with a Next.js/TypeScript dashboard.",
      },
      {
        heading: "The key decision",
        body: "Fully offline — no external API calls. For a bank auditing its own database config, sending that config to a third-party API is itself a security problem.",
      },
    ],
    github: "https://github.com/Affan-cybersecuritist/ZeroTrustUs---Frontends",
  },
];

export const flagshipProject = projects.find((p) => p.flagship)!;

export type ArsenalGroup = {
  group: string;
  items: { name: string; used: string }[];
};

export const arsenal: ArsenalGroup[] = [
  {
    group: "Network & Offensive Security",
    items: [
      { name: "Burp Suite", used: "Prophaze internship" },
      { name: "WAF testing & evasion", used: "Prophaze internship" },
      { name: "CVE payload research", used: "Prophaze internship" },
      { name: "Scapy", used: "Network Guardian" },
      { name: "IDS / WAF design", used: "Network Guardian" },
      { name: "AbuseIPDB threat intel", used: "Network Guardian" },
      { name: "TCP/IP / DNS / HTTP / Firewalls", used: "Network Guardian, CyberOps Associate" },
      { name: "Ethical Hacking & Pen-Testing", used: "CappricioSec certification" },
    ],
  },
  {
    group: "Application & Mobile Security",
    items: [
      { name: "OWASP API Security Top 10", used: "authz-hunt" },
      { name: "BOLA / IDOR & BFLA testing", used: "authz-hunt" },
      { name: "Android Call/SMS/Overlay Security", used: "Thehro" },
      { name: "AES-GCM & HMAC (RFC 4226)", used: "Thehro, Phantasm" },
      { name: "Bandit (SAST)", used: "AJENSIKS" },
      { name: "OWASP Top 10 mapping", used: "AJENSIKS" },
      { name: "CWE remediation (95 / 89 / 22)", used: "AJENSIKS" },
      { name: "Pytest", used: "AJENSIKS, Jarvis" },
    ],
  },
  {
    group: "AI, ML & Agents",
    items: [
      { name: "Isolation Forest", used: "Network Guardian" },
      { name: "SHAP (TreeExplainer)", used: "Network Guardian" },
      { name: "scikit-learn", used: "Network Guardian, Risk Autopsy, Thehro" },
      { name: "Adversarial hardening & off-policy eval", used: "Risk Autopsy" },
      { name: "Groq & Prompt Guard 2", used: "Thehro, Risk Autopsy, Jarvis" },
      { name: "LangChain SQL agents", used: "ZeroTrustUs" },
      { name: "Ollama / Llama 3.2", used: "ZeroTrustUs, Compliance Intelligence, Jarvis" },
      { name: "RAG & Embeddings", used: "Compliance Intelligence" },
      { name: "Agent Governance & Detonation", used: "Jarvis" },
    ],
  },
  {
    group: "GRC & Compliance",
    items: [
      { name: "ISO 27001:2022", used: "Compliance Intelligence, AJENSIKS, Jarvis" },
      { name: "DPDP Act 2023 / Rules 2025", used: "Compliance Intelligence" },
      { name: "SOC 2", used: "AJENSIKS" },
      { name: "NIST SP 800-53 / CSF 2.0", used: "AJENSIKS, Jarvis" },
      { name: "Zero Trust Architecture", used: "ZeroTrustUs" },
    ],
  },
  {
    group: "Engineering",
    items: [
      { name: "Kotlin / Jetpack Compose", used: "Thehro" },
      { name: "Python", used: "Risk Autopsy, Network Guardian, Compliance Intelligence, Jarvis" },
      { name: "FastAPI / WebSockets", used: "Risk Autopsy, Network Guardian, Compliance Intelligence" },
      { name: "TypeScript / Next.js / React", used: "Risk Autopsy, ZeroTrustUs" },
      { name: "Supabase / SQLite / SQL", used: "Thehro, Network Guardian, Compliance Intelligence, Phantasm" },
      { name: "Java", used: "Phantasm" },
      { name: "Docker / GitHub Actions", used: "Thehro, Network Guardian" },
      { name: "Linux", used: "General environment" },
      { name: "Git / GitHub", used: "All projects" },
    ],
  },
];

export type TimelineItem = {
  date: string;
  title: string;
  body: string;
  badge?: string;
  highlight?: boolean;
};

export const timeline: TimelineItem[] = [
  {
    date: "2025",
    title: "CBSE Grade 12 — San Academy",
    body: "Graduated with 80%. Established core foundations in computer science, mathematics, and problem-solving.",
    badge: "SCHOOLING",
  },
  {
    date: "2025 - 2029",
    title: "B.E. Cybersecurity — Chennai Institute of Technology",
    body: "Pursuing Bachelor of Engineering in Cybersecurity (CGPA 7.85). Specializing in security engineering, network defense, and applied machine learning. Minor in Innovation & Entrepreneurship (2026-2028).",
    badge: "COLLEGE",
    highlight: true,
  },
  {
    date: "Nov 2026 - Present",
    title: "Academic Intern, Security Research & Testing — Prophaze Technologies",
    body: "Testing web attack payloads from public CVE advisories in an authorised test environment, crafting requests in Burp Suite, and reporting results to the security team.",
    badge: "INTERNSHIP",
    highlight: true,
  },
];

export type Certification = { year: string; name: string; issuer: string; link?: string };

export const certifications: Certification[] = [
  { year: "2026", name: "CyberOps Associate", issuer: "Cisco Networking Academy", link: "/certs/cisco_cyberops_associate.pdf" },
  { year: "2026", name: "Introduction to Internet of Things (Elite · 71%)", issuer: "NPTEL · IIT Kharagpur", link: "/certs/nptel_iot.pdf" },
  { year: "2026", name: "AWS Cloud Practitioner Essentials", issuer: "AWS Training & Certification", link: "/certs/aws_cloud_practitioner.pdf" },
  { year: "2026", name: "Certified Ethical Hacking & Pen-Testing Bootcamp Course", issuer: "CappricioSec University", link: "/certs/cappriciosec_ceh.pdf" },
  { year: "2025", name: "Foundations of Cybersecurity", issuer: "Google (Coursera)", link: "/certs/google_cybersecurity.pdf" },
  { year: "2025", name: "Python Essentials 1", issuer: "Cisco Networking Academy", link: "/certs/cisco_python.pdf" },
  { year: "2026", name: "API Security Fundamentals", issuer: "APIsec University", link: "/certs/apisec_api_security.pdf" },
];

export const otherProjects = [
  {
    title: "JARVIS",
    category: "Agent Security & Governance",
    desc: "Security-first personal AI assistant with origin rules, SHA-256 hash-chained audit logs, a static skill detonation lab, and ISO 27001 / NIST CSF control mapping.",
    github: "https://github.com/Affan-cybersecuritist/Jarvis",
    tech: "Python, Pipecat, Groq",
  },
  {
    title: "PHANTASM",
    category: "Runtime Bytecode Security",
    desc: "Java app that encrypts its compiled bytecode with AES-256-GCM in SQLite and decrypts/loads it purely in RAM via a custom ClassLoader with SHA-256 integrity and heap scrubbing.",
    github: "https://github.com/Affan-cybersecuritist/phantasm",
    tech: "Java, AES-256-GCM, SQLite",
  },
  {
    title: "AJENSIKS",
    category: "Application Security · AI Agents",
    desc: "4-agent DevSecOps swarm (Coder, Tester, Hacker, Patcher) that writes, tests, Bandit-scans, and auto-remediates CWE-95/89/22 vulnerabilities in a closed loop.",
    github: "https://github.com/Affan-cybersecuritist/AJENSIKS",
    tech: "Python, FastAPI, Bandit",
  },
  {
    title: "CIVICVERSE",
    category: "Smart City Blockchain",
    desc: "A decentralized grievance registration portal preventing data tampering in municipal complaints.",
    github: "https://github.com/Affan-cybersecuritist/Civicverse",
    tech: "Blockchain, Next.js",
  },
  {
    title: "DEGENT",
    category: "LLM Agent Arena",
    desc: "Debate-With-Agent: A framework where autonomous agents argue claims and a neutral moderator scores them.",
    github: "https://github.com/Affan-cybersecuritist/DEGENT---Debate-With-Agent",
    tech: "LLMs, LangChain",
  },
  {
    title: "RXSETU",
    category: "Healthcare AI App",
    desc: "AI-powered mobile app concept organizing prescriptions and tracking medication adherence with doctor visibility.",
    github: "https://github.com/Affan-cybersecuritist/RxSetu",
    tech: "Mobile, AI",
  },
  {
    title: "SAHAYAK SCORE",
    category: "Predictive Analytics",
    desc: "Digital Financial Twin providing AI-driven cash flow prediction and credit scoring for rural enterprises.",
    github: "https://github.com/Affan-cybersecuritist/Sahayak-Score-The-Digital-Financial-Twin-of-Every-Rural-Enterprise",
    tech: "Machine Learning",
  },
  {
    title: "SHADOW AUDIT",
    category: "Automated Compliance",
    desc: "LangChain SQL Agent system using local Ollama to autonomously query and audit database configurations against baselines.",
    github: "https://github.com/Affan-cybersecuritist/Shadow-Audit---Affan",
    tech: "FastAPI, Llama 3.2",
  },
];

export const site = {
  name: "Mohamed Affan H.",
  role: "Cybersecurity Engineer",
  location: "Chennai, India",
  email: "hmaaffan@gmail.com",
  github: "https://github.com/Affan-cybersecuritist",
  linkedin: "https://www.linkedin.com/in/mohamedaffanh",
  availability: "Academic Intern @ Prophaze Technologies · Open to security analyst, application security and VAPT internships for 2027",
};
