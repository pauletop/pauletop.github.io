export const SITE = {
  brand: "Paul",
  vietnameseName: "Minh Phú",
  fullName: "Nguyễn Minh Phú",
  englishName: "Nguyen Minh Phu (Paul)",
  sealChar: "富",
  initials: "NP",
  roleTag: "Freelance Developer · Remote Builder",
  location: "District 7, Ho Chi Minh City, Vietnam (GMT+7)",
  shortLocation: "HCMC, Vietnam · GMT+7",
  email: "phumintsnguyen@gmail.com",
  phoneMasked: "(+84) 33x xxx 903",
  phoneFull: "+84 336 667 903",
  phoneDisplay: "(+84) 336 667 903",
  availability: "Available for freelance & remote contracts",
  mlePortfolioUrl: "https://nmphux.github.io/nmphux/",
  cvUrl: "https://nmphux.github.io/nmphux/#about",
  socials: [
    {
      label: "GitHub",
      handle: "github.com/pauletop",
      href: "https://github.com/pauletop",
      id: "github",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/nmphu",
      href: "https://www.linkedin.com/in/nmphu/",
      id: "linkedin",
    },
    {
      label: "Technical Notes",
      handle: "phunguyenmin.wordpress.com",
      href: "https://phunguyenmin.wordpress.com/",
      id: "blog",
    },
  ],
};

export const HERO_HIGHLIGHTS = [
  { value: "2+ yrs", label: "Remote code & AI evaluation" },
  { value: "7+", label: "Shipped web, API & Python builds" },
  { value: "B2 · 6.5", label: "IELTS English for async teams" },
];

export const HERO_ROLES = [
  "Web App & MVP Builds",
  "Python Automation & ETL",
  "Backend APIs & Docker",
  "Gemini & AI Integrations",
  "Code Review & Bug Fixes",
];

export const NAV_LINKS = [
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Resume", path: "/resume" },
  { name: "Contact", path: "/contact" },
];

export const SERVICES = [
  {
    num: "01",
    id: "web-apps",
    title: "Web Apps & Internal Tools",
    tagline: "Fast, maintainable front-ends & admin portals",
    desc: "Responsive websites, MVPs, customer portals, and zero-cost internal hubs built with Next.js, React, Spring Boot, Node.js, or PHP — focused on clean UI and easy handover.",
    deliverables: [
      "Landing pages & portfolios",
      "Admin dashboards & CRUD portals",
      "Google Sheets + Apps Script hubs",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Apps Script"],
  },
  {
    num: "02",
    id: "python-automation",
    title: "Python Automation & Data Ops",
    tagline: "Turn repetitive manual workflows into scripts",
    desc: "Reliable scripts and pipelines for data cleaning, CSV/JSON transformation, batch reporting, scheduled syncs, and practical workflow automation you can run anywhere.",
    deliverables: [
      "Data sanitization & ETL scripts",
      "Automated spreadsheets & reports",
      "CLI utilities & batch processors",
    ],
    stack: ["Python", "pandas", "SQL", "PySpark"],
  },
  {
    num: "03",
    id: "backend-apis",
    title: "Backend APIs & Databases",
    tagline: "Structured architecture ready to scale",
    desc: "Layered REST APIs, authentication flows, relational/NoSQL schemas, and Docker Compose environments built with Java Spring Boot, Flask, or Node.js/Express.",
    deliverables: [
      "REST endpoints & role-based auth",
      "PostgreSQL / MongoDB schema design",
      "Dockerized local & deploy setups",
    ],
    stack: ["Spring Boot", "Flask", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    num: "04",
    id: "ai-integration",
    title: "AI & LLM Workflow Integration",
    tagline: "Practical GenAI features that actually work",
    desc: "Integrate Gemini or OpenAI-compatible APIs into apps with clear prompt design, structured output checks, fallback handling, and lightweight evaluation harnesses.",
    deliverables: [
      "Writing & research assistants",
      "Prompt design & JSON guardrails",
      "Evaluation rubrics & test suites",
    ],
    stack: ["Gemini API", "Python", "PyTorch", "Prompt Evals"],
  },
  {
    num: "05",
    id: "code-review",
    title: "Code Review, Debugging & QA",
    tagline: "Second pair of eyes before you ship",
    desc: "Backed by 2+ years of remote AI/code evaluation on DataAnnotation and Outlier: I trace edge cases, debug logic faults, refactor messy scripts, and deliver clear written rationales.",
    deliverables: [
      "Python / JS / SQL bug diagnosis",
      "Edge-case & readability audits",
      "Concise technical documentation",
    ],
    stack: ["Python", "JavaScript", "SQL", "Git", "Clean Code"],
  },
  {
    num: "06",
    id: "computer-vision",
    title: "Computer Vision Prototypes",
    tagline: "End-to-end detection demos & web consoles",
    desc: "Take a detection or video-analytics concept from messy dataset labels to a fast, Dockerized Flask web demo with tracking, metrics, and clean configuration.",
    deliverables: [
      "Dataset audit & label cleaning",
      "YOLO + ByteTrack inference pipelines",
      "Interactive upload/stream web demos",
    ],
    stack: ["YOLO", "OpenCV", "PyTorch", "Flask", "Docker"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Quick Scope & Estimate",
    desc: "Share your goal, repo, or rough idea. I reply within 24 hours with clear deliverables, risks, and realistic timeline.",
  },
  {
    step: "02",
    title: "Iterative Milestones",
    desc: "Async-friendly updates with clean commits, screenshots, or staging previews so you can steer early without long meetings.",
  },
  {
    step: "03",
    title: "Tested Handover",
    desc: "Readable code, clear README setup steps, Docker or deploy notes, and edge-case checks before wrapping up.",
  },
];

export const EXPERIENCE = [
  {
    duration: "Jul 2026 – Present",
    location: "Remote",
    position: "Coding Evaluator",
    company: "DataAnnotation",
    summary:
      "Evaluate AI-generated code against strict technical rubrics — verifying algorithmic correctness, edge cases, and step-by-step logic. Deliver pairwise reviews, concise English rationales, and cleaner reference solutions.",
    tags: ["Python", "JavaScript", "Code Audit", "Rubrics"],
  },
  {
    duration: "Jun 2025 – Sep 2025",
    location: "Hybrid · HCMC",
    position: "AI Trainee",
    company: "newAI Vietnam AI Training Program",
    summary:
      "Built and iterated on a GenAI research-writing assistant using the Gemini API, focusing on prompt design, output verification, and structured drafting workflows.",
    tags: ["Gemini API", "Prompt Design", "Evaluation"],
  },
  {
    duration: "May 2023 – Jul 2026",
    location: "HCMC · TDTU",
    position: "Collaborator & Teaching Assistant",
    company: "Division of Skills Training, Ton Duc Thang University",
    summary:
      "Coordinated 100+ students across practice sessions and attendance; built a zero-cost internal web hub (tinyurl.com/tdtu-lsa) synced with Google Sheets and Apps Script for shift scheduling, rule-violation logging, and reporting.",
    tags: ["Google Apps Script", "Internal Tools", "Coordination"],
  },
  {
    duration: "Apr 2024 – Sep 2025",
    location: "Remote",
    position: "AI / LLM & Code Evaluator (High-Quality Contributor)",
    company: "Outlier AI · scale.com",
    summary:
      "Reviewed LLM outputs across coding (Python/JS), STEM, audio, and structured JSON/CSV payloads. Authored RLHF feedback and scoring rubrics; completed additional freelance AI data contracts via micro1, Alignerr, and Aether s2s.",
    tags: ["RLHF", "Debugging", "JSON/CSV", "Remote Async"],
  },
];

export const EDUCATION = [
  {
    duration: "Oct 2021 – May 2026",
    degree: "B.S. in Computer Science",
    institution: "Ton Duc Thang University",
    location: "Ho Chi Minh City, Vietnam",
    detail: "GPA 8.02 / 10",
    courseHighlights: [
      "Full-Stack Web, Enterprise Systems & Cloud Architecture",
      "Applied AI: Deep Learning, NLP & Digital Image Processing",
      "Core CS: Algorithms, Operating Systems & Big Data Pipelines",
    ],
    hoverCoursework: [
      "Applied Technical Practice — 10.0 / 10",
      "Programming Methodology — 9.5 / 10",
      "Node.js Web Application Dev — 9.1 / 10",
      "Computer Architecture — 9.0 / 10",
      "Applied Calculus & Discrete Logic — 9.3 & 8.9 / 10",
      "Deep Learning & Neural Networks — 8.6 / 10",
      "Web Programming & Operating Systems — 8.5 / 10",
      "Linear Algebra & Applied Statistics — 8.5 & 8.4 / 10",
      "Industry Practicum & Apprenticeship — 8.4 / 10",
      "Digital Image Processing & NLP — 8.3 & 8.0 / 10",
      "Computer Networks & Cloud Computing — 8.1 & 7.9 / 10",
    ],
  },
  {
    duration: "Jul 2024 – Sep 2024 (6 weeks)",
    degree: "AI Programming for Engineering",
    institution: "Vietnam Association for Information Processing (VAIP)",
    location: "Certificate of Completion",
    detail: "With High Distinction",
    courseHighlights: [
      "Intensive 6-week applied AI engineering curriculum",
      "End-to-end model training, evaluation & prototyping",
    ],
    hoverCoursework: [
      "NumPy, pandas & Automated Data Sanitization",
      "PyTorch Training Loops, Tuning & Error Analysis",
      "Applied Computer Vision & Feature Engineering",
      "Graduated With High Distinction · VAIP Certified",
    ],
  },
];

export const RECOGNITION = [
  "Finalist — TDTU Recursion Coding Contest (2024)",
  "Contestant — ICPC Vietnam (2023)",
  "Faculty-Accepted Student Research (Time-Series Contrastive Learning)",
];

export const SKILL_GROUPS = [
  {
    category: "Languages & Data",
    items: ["Python", "SQL", "Java", "JavaScript", "C / C++", "PHP", "pandas", "NumPy", "PySpark"],
  },
  {
    category: "Web & Backend",
    items: ["Next.js", "React", "Tailwind CSS", "Spring Boot", "Flask", "Node.js", "Express", "PostgreSQL", "MongoDB"],
  },
  {
    category: "AI, Vision & Automation",
    items: ["PyTorch", "Gemini API", "YOLO / ByteTrack", "OpenCV", "scikit-learn", "Google Apps Script", "Prompt Evals"],
  },
  {
    category: "Workflow & Systems",
    items: ["Docker", "Docker Compose", "Git / GitHub", "Linux / Unix", "Code Review", "Technical Writing", "Async Remote"],
  },
];

export const ABOUT = {
  headline: "Clean code, clear English, honest scope.",
  summary:
    "Computer Science graduate (GPA 8.0/10) based in Ho Chi Minh City with 2+ years working in remote, asynchronous teams. While my single-page site covers ML research and full-time MLE roles, this portfolio focuses on freelance, contract, and remote engineering — shipping practical web apps, Python automation, Dockerized backends, and sharp technical code reviews.",
  facts: [
    { label: "Full Name", value: "Nguyễn Minh Phú (Paul)" },
    { label: "Location", value: "District 7, HCMC (GMT+7)" },
    { label: "Availability", value: "Open for Freelance / Remote" },
    { label: "Languages", value: "Vietnamese (Native) · English (B2, IELTS 6.5)" },
    { label: "Email", value: "phumintsnguyen@gmail.com" },
    { label: "MLE Profile", value: "nmphux.github.io/nmphux", href: "https://nmphux.github.io/nmphux/" },
  ],
};

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Web & Full-Stack" },
  { id: "ai-vision", label: "Python, AI & Vision" },
  { id: "data", label: "Data & Automation" },
];

export const PROJECTS = [
  {
    num: "01",
    slug: "visionflow-yolo26",
    category: "ai-vision",
    categoryLabel: "Python · Vision · Docker",
    title: "VisionFlow — Traffic Analytics Engine",
    shortDesc:
      "Real-time vehicle analytics platform powered by YOLO26, ByteTrack EMA voting, dataset label auditing, and a bilingual (EN/VI) Flask web console in Docker.",
    description:
      "Upgraded from an earlier YOLOv10 course demo into a configurable, resolution-agnostic analytics engine. Features native end-to-end YOLO26 inference (nms=False), automated dataset sanitation, confident-learning label audits (catching human car vs. van confusion), ByteTrack temporal class voting, Passenger Car Unit (PCU) congestion metrics, and a live RTSP/USB web operations console.",
    duration: "2026 (Enhanced)",
    role: "Solo Developer",
    highlight: "8.2–9.1 ms latency · ~115 FPS",
    metrics: [
      { label: "Latency (RTX 4050)", value: "8.2–9.1 ms" },
      { label: "Throughput", value: "~110–120 FPS" },
      { label: "VRAM Footprint", value: "~2.92 GB" },
    ],
    features: [
      "Dataset-agnostic sanitizer & IoU > 0.85 duplicate conflict resolver",
      "Temporal Class Voting (EMA smoothing) to stop frame-to-frame flicker",
      "Normalized [0..1] counting lines scaling from 360p to 4K",
      "Single-command Docker Compose deployment with bilingual EN/VI UI",
    ],
    stack: ["Python", "PyTorch", "YOLO26", "ByteTrack", "OpenCV", "Flask", "Docker"],
    image: "/assets/project/thumb02.png",
    imagePosition: "object-bottom",
    github: "https://github.com/nmphux/course-cv-visionflow-24-enh",
    live: "",
  },
  {
    num: "02",
    slug: "spring-commerce",
    category: "fullstack",
    categoryLabel: "Backend · Full-Stack",
    title: "SpringCommerce — E-Commerce Platform",
    shortDesc:
      "Layered Java Spring Boot & PostgreSQL store refactored into a clean portfolio system with auth, search/filters, cart, wishlist, reviews, and admin console.",
    description:
      "Started as a team capstone project and refined into a maintainable layered MVC application. Customers can browse/filter by brand and category, read/post reviews, manage accounts, save wishlists, and place orders; admins manage catalog products, users, brands, and categories backed by Dockerized PostgreSQL.",
    duration: "2023 · Refined 2026",
    role: "Team Lead & Refactored Solo",
    highlight: "Layered MVC · Spring Security · Docker",
    metrics: [
      { label: "Architecture", value: "Layered MVC" },
      { label: "Database", value: "PostgreSQL" },
      { label: "Roles", value: "Customer + Admin" },
    ],
    features: [
      "Category/brand filtering, catalog search, and product reviews",
      "Spring Security account creation, login, and role protection",
      "Shopping cart, wishlist, order placement, and order history",
      "Docker Compose setup for zero-friction local PostgreSQL startup",
    ],
    stack: ["Java 18", "Spring Boot 3", "Spring Security", "JPA", "PostgreSQL", "Thymeleaf", "Docker"],
    image: "/assets/project/thumb03.png",
    github: "https://github.com/nmphux/course-sb-ecommerce-23-mod",
    live: "",
  },
  {
    num: "03",
    slug: "tdtu-lsa-hub",
    category: "data",
    categoryLabel: "Automation · Internal Tool",
    title: "TDTU Life Skills Operations Hub",
    shortDesc:
      "Zero-cost internal web hub synced with Google Sheets & Apps Script to manage 100+ student collaborators, shift scheduling, logging, and reporting.",
    description:
      "Built for real day-to-day operations at TDTU's Division of Skills Training with zero hosting cost. Eliminates manual spreadsheet chaos by connecting a lightweight web interface directly to Google Sheets via Apps Script for shift sign-ups, rule-violation tracking, attendance checks, and automated summaries.",
    duration: "2024 – 2026",
    role: "Builder & Coordinator",
    highlight: "Zero hosting cost · 100+ users",
    metrics: [
      { label: "Active Users", value: "100+ students" },
      { label: "Hosting Cost", value: "$0 / month" },
      { label: "Backend", value: "Sheets + GAS" },
    ],
    features: [
      "Live shift scheduling & attendance coordination",
      "Structured rule-violation logging with timestamped records",
      "Automated reporting dashboards directly inside Google Sheets",
      "Simple handover for non-technical student coordinators",
    ],
    stack: ["Google Apps Script", "Google Sheets", "JavaScript", "HTML/CSS"],
    image: null,
    visualTag: "OPS HUB",
    visualStat: "100+ Users · $0 Infra",
    visualSub: "Shift scheduling, logging & automated reports",
    github: "",
    live: "https://tinyurl.com/tdtu-lsa",
  },
  {
    num: "04",
    slug: "contrastive-time-series",
    category: "ai-vision",
    categoryLabel: "Research · PyTorch",
    title: "Contrastive Learning for Time-Series",
    shortDesc:
      "Compact ~150K-parameter 1D-CNN + Scaled Dot-Product Attention model applying NT-Xent contrastive loss directly to attention maps across 4 UCR datasets.",
    description:
      "Undergraduate capstone research accepted by the faculty. Investigated whether regularizing attention maps directly with NT-Xent contrastive loss yields stronger class-consistent temporal representations under tight parameter budgets.",
    duration: "Nov 2025 – Jan 2026",
    role: "Lead Researcher",
    highlight: "0.973 Acc · ~150K parameters",
    metrics: [
      { label: "StarLightCurves", value: "0.973 Acc" },
      { label: "ElectricDevices", value: "0.684 Macro-F1" },
      { label: "Model Size", value: "~150K params" },
    ],
    features: [
      "NT-Xent contrastive objective applied directly to attention maps",
      "Systematic ablation studies across 4 UCR benchmark datasets",
      "Reproducible PyTorch experiment pipeline",
    ],
    stack: ["PyTorch", "1D-CNN", "Attention", "NT-Xent Loss", "Python"],
    image: null,
    visualTag: "CAPSTONE RESEARCH",
    visualStat: "0.973 Acc · 150K",
    visualSub: "Attention-level contrastive learning on UCR time-series",
    github: "",
    live: "https://nmphux.github.io/nmphux/#projects",
    liveLabel: "View on MLE Profile",
  },
  {
    num: "05",
    slug: "distributed-stock-analysis",
    category: "data",
    categoryLabel: "Big Data · PySpark",
    title: "Distributed Market & Stock Analysis",
    shortDesc:
      "PySpark ETL, SQL aggregations, regression, and K-Means clustering pipelines for analyzing large-scale financial time-series data across worker nodes.",
    description:
      "Designed reproducible data-processing workflows using Apache Spark and MLlib to ingest, clean, reduce dimensionality, cluster market regimes, and evaluate stock-price trend baselines across distributed partitions.",
    duration: "Apr – May 2024",
    role: "Developer & Analyst",
    highlight: "Distributed PySpark · MLlib",
    metrics: [
      { label: "Engine", value: "PySpark + SQL" },
      { label: "Tasks", value: "ETL + Clustering" },
      { label: "Domain", value: "Market Time-Series" },
    ],
    features: [
      "Automated cleaning, validation, and rolling aggregations in Spark",
      "Dimensionality reduction and K-Means regime/market segmentation",
      "Distributed regression & multi-class evaluation scripts",
    ],
    stack: ["Python", "PySpark", "SparkML", "SQL"],
    image: "/assets/project/thumb01.png",
    github: "https://github.com/pauletop/complex_data_processing",
    live: "",
  },
  {
    num: "06",
    slug: "nodejs-pos-system",
    category: "fullstack",
    categoryLabel: "Node.js · Full-Stack",
    title: "Point-of-Sale (POS) Web System",
    shortDesc:
      "Full-stack POS web app for phone & accessory retail stores supporting inventory, sales checkout, customer orders, and Dockerized MongoDB.",
    description:
      "Built with Node.js, Express, and MongoDB (containerized via Docker) to handle day-to-day retail workflows including staff accounts, barcode/catalog lookup, invoice generation, and sales tracking.",
    duration: "Nov – Dec 2023",
    role: "Full-Stack Developer",
    highlight: "Node.js · Express · Dockerized MongoDB",
    metrics: [
      { label: "Stack", value: "Express + MongoDB" },
      { label: "Infra", value: "Docker" },
      { label: "Domain", value: "Retail POS" },
    ],
    features: [
      "Product inventory, order checkout, and receipt workflow",
      "Staff & customer record management",
      "Containerized MongoDB setup for predictable local runs",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Docker", "Bootstrap"],
    image: null,
    visualTag: "RETAIL POS",
    visualStat: "Express + Mongo",
    visualSub: "Inventory, orders & checkout for retail stores",
    github: "https://github.com/pauletop/point_of_sale_website",
    live: "",
  },
  {
    num: "07",
    slug: "job-portal-web",
    category: "fullstack",
    categoryLabel: "PHP · Web App",
    title: "Multi-Role Job Portal Web App",
    shortDesc:
      "Student & employer portal featuring job search, bookmarks, CV builder/upload, job posting, and application review flows.",
    description:
      "Clean, responsive multi-role web application connecting students and recruiters. Supports registration/login, public search, saved bookmarks, lightweight CV authoring, PDF upload/download, and employer application responses.",
    duration: "Apr – May 2023",
    role: "Full-Stack Developer",
    highlight: "Dual-role portal · CV workflows",
    metrics: [
      { label: "Roles", value: "Student + Employer" },
      { label: "Database", value: "MySQL" },
      { label: "Key Flow", value: "CV + Applications" },
    ],
    features: [
      "Job search, filtering, bookmarking, and one-click apply",
      "Built-in simple CV creator with upload/download support",
      "Employer dashboard for postings and candidate replies",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    image: null,
    visualTag: "WEB PORTAL",
    visualStat: "2-Role Job Board",
    visualSub: "Search, CV builder, bookmarks & recruiter inbox",
    github: "https://github.com/pauletop/web_programming_final_proj",
    live: "",
  },
];

export const CONTACT_SCOPES = [
  "Web App / Landing Page",
  "Python Script / Automation",
  "Backend API / Database",
  "AI / Gemini Integration",
  "Code Review / Debugging",
  "Remote Role / Contract",
  "Other",
];

export const QUICK_PROMPTS = [
  {
    label: "Freelance project",
    text: "Hi Paul,\nI'm looking for help building [brief description].\nTimeline: [target date]. Budget range: [optional].\nWould you be available for a quick async chat?",
  },
  {
    label: "Python / Automation",
    text: "Hi Paul,\nWe have a manual workflow around [data/sheets/API] that we'd like to automate with Python or Apps Script. Could you take a look and estimate the scope?",
  },
  {
    label: "Code review / Bug fix",
    text: "Hi Paul,\nI need a second pair of eyes on a [Python/JS/SQL] issue where [symptom]. Let me know how you prefer to review the repo.",
  },
  {
    label: "Remote contract",
    text: "Hi Paul,\nWe're hiring for a remote [contract/part-time] role involving [stack]. Here's a quick overview—let me know if it fits your schedule.",
  },
];
