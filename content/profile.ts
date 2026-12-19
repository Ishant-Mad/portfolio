// Single source of truth for all portfolio content.
// Union of all resumes + extra info. Edit here, the site updates everywhere.

export type DiagramNode = { id: string; label: string; sub?: string; tone?: "blue" | "magenta" | "yellow" | "ink" };
export type Diagram = { nodes: DiagramNode[]; edges: [string, string][] };

export const profile = {
  name: "Ishant Madaan",
  shortName: "Ishant",
  taglines: ["builder", "system design nerd", "startup brain", "chai enthusiast", "edge-AI tinkerer"],
  intro:
    "Computer Engineering @ Thapar. I like taking fuzzy problems, drawing boxes and arrows around them, and shipping something that actually works — on a Raspberry Pi, an ESP32, or a production backend.",
  badges: [
    { label: "Incoming SDE Intern @ Razorpay", tone: "blue" },
    { label: "Ex-Research Intern @ IIT Patna", tone: "magenta" },
    { label: "Patent Published · RetinoView", tone: "yellow" },
  ] as const,
  email: "ishantmadaan123@gmail.com",
  resume: "/Ishant_Madaan_Resume.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/ishant-madaan",
    github: "https://github.com/Ishant-Mad",
    instagram: "https://www.instagram.com/self.ishant",
    instagramHandle: "@self.ishant",
  },
};

export const about = {
  paragraphs: [
    "I'm a Computer Engineering undergrad at Thapar Institute of Engineering & Technology (2023–2027, CGPA 8.06). I think in systems — trade-offs, bottlenecks, failure modes — whether it's an LLM pipeline, an embedded device, or a quick-commerce business model.",
    "I'm deeply into startups: I've walked mandis to collect pricing data, built financial models for delivery economics, and I'm currently building Droplet.AI. Outside code I geek out on behavioural economics, product strategy, and archery (yes, national medalist 🏹).",
    "Mostly, I'm insanely curious. If you are too — let's talk over a cup of chai.",
  ],
  facts: [
    { k: "based_in", v: "Patiala, India" },
    { k: "studying", v: "B.E. Computer Engg." },
    { k: "cgpa", v: "8.06 / 10" },
    { k: "fuel", v: "chai ☕ (non-negotiable)" },
    { k: "interests", v: "startups · behavioural econ · product" },
  ],
};

export type Experience = {
  org: string;
  role: string;
  period: string;
  location: string;
  tone: "blue" | "magenta" | "yellow" | "ink";
  status: string;
  points: string[];
  tags: string[];
  meme: string;
};

export const experience: Experience[] = [
  {
    org: "Razorpay",
    role: "Software Developer Intern (Incoming)",
    period: "Upcoming",
    location: "India",
    tone: "blue",
    status: "PENDING → DEPLOYING SOON",
    points: ["Joining Razorpay as a Software Developer Intern — excited to build payments infra at scale."],
    tags: ["Fintech", "Backend", "Scale"],
    meme: "me refreshing my offer letter every 5 min to check it's still real",
  },
  {
    org: "Droplet.AI",
    role: "Product & Technical Lead",
    period: "2025 – Present",
    location: "Remote",
    tone: "magenta",
    status: "RUNNING",
    points: [
      "Building a platform that lets users create small, task-specific AI models instead of paying for large commodity LLMs — keeps data private and cuts inference costs significantly.",
      "Coordinated a team of 4; broke the product into sprint-sized tasks and built the MVP.",
      "Talked to 100+ industry professionals to figure out what actually matters to them.",
    ],
    tags: ["Startup", "AI", "Product", "Leadership"],
    meme: "investors: what's your moat? me: vibes + 100 customer calls",
  },
  {
    org: "IIT Patna",
    role: "Research Intern · Prof. Somanath Tripathy",
    period: "Jun – Jul 2025",
    location: "Patna, India",
    tone: "yellow",
    status: "COMPLETED ✓",
    points: [
      "Designed and built Blind-Aid, an ESP32-based assistive navigation device for visually impaired users — problem statement to working prototype in 6 weeks.",
      "Compared cloud inference, edge ML and simple thresholds; chose on-device TinyML → 100% obstacle avoidance in blindfolded trials, reliable detection up to 3 m, sub-200 ms end-to-end latency.",
      "Wrote embedded C firmware: sensor polling, interrupt-driven audio + haptic feedback, duty-cycle power management for all-session battery life.",
      "Documented design trade-offs and presented results to a faculty panel.",
    ],
    tags: ["ESP32", "TinyML", "Embedded C", "Research"],
    meme: "the ESP32 had 520 KB of RAM. we made it count.",
  },
  {
    org: "FruitXpress",
    role: "Strategy & Operations",
    period: "2024 – 2025",
    location: "Patiala, India",
    tone: "ink",
    status: "PROFITABLE ✓",
    points: [
      "Visited 10+ local mandis for ground-level pricing data; studied Zepto, Blinkit and Instamart to understand why quick-commerce grocery struggles to turn a profit.",
      "Ideated a next-day, slot-based delivery model batching orders by area — ~40% better per-unit economics than instant-delivery players.",
      "Built a financial model (cost per delivery, AOV, margins) to find the break-even scale.",
      "Designed and led the marketing campaign, acquired customers and made the model profitable in the city.",
    ],
    tags: ["Unit Economics", "Ops", "Growth", "Q-Commerce"],
    meme: "10-minute delivery? bhaiya, mangoes need a night's sleep too 🥭",
  },
];

export type Project = {
  name: string;
  tagline: string;
  stack: string[];
  year?: string;
  highlight?: string;
  points: string[];
  meme: string;
  diagram: Diagram;
};

export const projects: Project[] = [
  {
    name: "Talk to Data",
    tagline: "NL analytics platform — ask in English, get SQL, charts & reasoning.",
    stack: ["Python", "FastAPI", "Next.js", "DuckDB", "LLMs", "SSE"],
    year: "2025",
    points: [
      "LLM agent translates plain-English questions → SQL, runs on DuckDB in-memory, returns a summary, auto-picked chart (by schema + cardinality), reasoning trace and confidence score.",
      "DuckDB over a DB server: zero schema-setup, queries CSVs directly, <200 ms average execution.",
      "Multi-provider LLM rotation (OpenRouter, Groq, GitHub Models) with transparent failover on HTTP 429 — a lightweight load balancer over a key pool.",
      "Live data profiling via SSE streaming keeps TTFB < 300 ms regardless of CSV size.",
    ],
    meme: "429 Too Many Requests? never heard of her.",
    diagram: {
      nodes: [
        { id: "u", label: "User", sub: "plain English", tone: "ink" },
        { id: "fe", label: "Next.js", sub: "UI + SSE", tone: "blue" },
        { id: "api", label: "FastAPI", sub: "orchestrator", tone: "blue" },
        { id: "llm", label: "LLM Rotation", sub: "OpenRouter·Groq·GH", tone: "magenta" },
        { id: "db", label: "DuckDB", sub: "in-memory <200ms", tone: "yellow" },
        { id: "out", label: "Answer", sub: "chart + trace", tone: "ink" },
      ],
      edges: [["u", "fe"], ["fe", "api"], ["api", "llm"], ["llm", "db"], ["db", "out"]],
    },
  },
  {
    name: "RetinoView",
    tagline: "Embedded on-device diagnostic screening system on a Raspberry Pi.",
    stack: ["Python", "PySide6", "TensorFlow Lite", "Raspberry Pi 4B", "ReportLab"],
    highlight: "Patent Published",
    points: [
      "Layered architecture (UI → services → core pipeline) separating camera capture, TFLite inference and file I/O into independent, testable modules.",
      "Fully on-device inference — three sequential TFLite models within the Pi 4B's compute & thermal budget; background-threaded worker keeps the touchscreen UI responsive.",
      "End-to-end capture → preprocessing → multi-model inference → automated PDF report, at a fraction of the cost of commercial devices.",
    ],
    meme: "it works on my Raspberry Pi. literally.",
    diagram: {
      nodes: [
        { id: "cam", label: "Camera", sub: "capture", tone: "ink" },
        { id: "ui", label: "PySide6 UI", sub: "touchscreen", tone: "blue" },
        { id: "svc", label: "Services", sub: "threaded worker", tone: "blue" },
        { id: "ml", label: "3× TFLite", sub: "on Pi 4B", tone: "magenta" },
        { id: "pdf", label: "PDF Report", sub: "ReportLab", tone: "yellow" },
      ],
      edges: [["cam", "ui"], ["ui", "svc"], ["svc", "ml"], ["ml", "pdf"]],
    },
  },
  {
    name: "Multi-Policy Cache Library",
    tagline: "LRU, LFU, FIFO & Random behind one ICache interface. C++17.",
    stack: ["C++17", "STL", "CMake"],
    year: "2025",
    points: [
      "Four eviction policies behind a single abstract ICache interface; LRU hits O(1) get/put by pairing an unordered_map with a std::list and storing iterators.",
      "Interface segregation + virtual destructors for safe cleanup; deliberate list vs deque vs vector trade-offs documented in code.",
      "<cassert> unit tests for zero-capacity, single-element and high-churn stress cases; CMake separates headers from implementation for drop-in substitution.",
    ],
    meme: "O(1) or I riot.",
    diagram: {
      nodes: [
        { id: "c", label: "Client", sub: "get / put", tone: "ink" },
        { id: "i", label: "ICache", sub: "interface", tone: "blue" },
        { id: "lru", label: "LRU", sub: "map + list O(1)", tone: "magenta" },
        { id: "lfu", label: "LFU · FIFO", sub: "· Random", tone: "yellow" },
      ],
      edges: [["c", "i"], ["i", "lru"], ["i", "lfu"]],
    },
  },
  {
    name: "Blind-Aid",
    tagline: "Assistive navigation wearable for the visually impaired (IIT Patna).",
    stack: ["ESP32", "TinyML", "Embedded C", "Ultrasonic"],
    year: "2025",
    points: [
      "Ultrasonic sensing + custom TinyML obstacle model: 100% avoidance in blindfolded trials, 3 m range.",
      "Edge inference over cloud — no network latency, full privacy; audio + haptic feedback at < 200 ms.",
    ],
    meme: "edge computing, but make it wearable.",
    diagram: {
      nodes: [
        { id: "s", label: "Ultrasonic", sub: "3 m range", tone: "ink" },
        { id: "e", label: "ESP32", sub: "TinyML", tone: "blue" },
        { id: "a", label: "Audio", sub: "<200 ms", tone: "magenta" },
        { id: "h", label: "Haptic", sub: "vibration", tone: "yellow" },
      ],
      edges: [["s", "e"], ["e", "a"], ["e", "h"]],
    },
  },
  {
    name: "Droplet.AI",
    tagline: "Small, task-specific models instead of renting giant LLMs.",
    stack: ["AI/ML", "Product", "MVP"],
    year: "2025 –",
    points: [
      "Users bring their data, get a small specialised model — private by design, a fraction of the inference cost.",
      "Led a team of 4 from customer discovery (100+ conversations) to MVP.",
    ],
    meme: "why rent a GPU cluster when a droplet will do?",
    diagram: {
      nodes: [
        { id: "d", label: "Your Data", sub: "stays private", tone: "ink" },
        { id: "t", label: "Train", sub: "small model", tone: "blue" },
        { id: "m", label: "Droplet", sub: "task-specific", tone: "magenta" },
        { id: "inf", label: "Inference", sub: "cheap + fast", tone: "yellow" },
      ],
      edges: [["d", "t"], ["t", "m"], ["m", "inf"]],
    },
  },
];

export const skills: { group: string; items: string[]; meme: string }[] = [
  { group: "Languages", items: ["C/C++", "Python", "JavaScript", "SQL", "C", "HTML/CSS"], meme: "segfault? never met her (lie)" },
  { group: "Web & Infra", items: ["FastAPI", "Next.js", "React.js", "Node.js", "Express.js", "REST APIs", "Git/GitHub", "CMake", "Postman"], meme: "it's not a bug, it's an undocumented API" },
  { group: "Data & DB", items: ["DuckDB", "PostgreSQL", "Excel", "Matplotlib", "Chart.js"], meme: "SELECT * FROM life WHERE sleep > 0; -- 0 rows" },
  { group: "Embedded & ML", items: ["ESP32", "Raspberry Pi", "TensorFlow Lite", "TinyML", "Arduino IDE", "PySide6"], meme: "my Raspberry Pi runs hotter than my chai" },
  { group: "Core CS", items: ["DSA", "OOP & Design Patterns", "Async/Concurrent Programming", "System Design", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering"], meme: "just add a cache. and a queue. and another cache." },
  { group: "Business", items: ["Market Sizing", "Unit Economics", "Guesstimation", "Competitive Analysis", "Product Strategy"], meme: "how many golf balls fit in a bus? depends on the TAM." },
];

export const achievements: { title: string; detail: string; period: string; icon: string }[] = [
  { icon: "📜", title: "Patent Published — RetinoView", detail: "Low-cost, on-device retinal diagnostic screening system.", period: "Patent" },
  { icon: "🏆", title: "Finalist, UIDAI Data Hackathon 2026", detail: "Top 20 of 1500+ teams nationally — data pipeline uncovering trends in Aadhaar enrolments & biometric updates.", period: "2026" },
  { icon: "🏹", title: "National Medalist, Archery", detail: "State Gold & National Team Bronze, School Games Federation of India — against 160+ athletes over 4 seasons.", period: "2016 – 2020" },
  { icon: "📈", title: "Media Head, MarkFin Society (TIET)", detail: "Led media for a 60-member finance & investment cell; grew digital reach 35% with an analytics-driven content calendar.", period: "2024 – 2025" },
];

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Wins" },
  { id: "archery", label: "Archery 🏹" },
  { id: "chai", label: "Chai ☕" },
];

export const archery = {
  headline: "National medalist. Still aims for the bullseye — in code too.",
  story:
    "Before I drew system diagrams, I drew a bow. Four seasons of competitive archery with the School Games Federation of India taught me what no textbook did: calm under pressure, obsessive consistency, and that the result is decided long before the release.",
  stats: [
    { value: "🥇", label: "State Gold" },
    { value: "🥉", label: "National Team Bronze" },
    { value: "4", label: "competitive seasons (2016–2020)" },
    { value: "160+", label: "athletes faced across India" },
  ],
  lessons: [
    { k: "stance", v: "solid foundations > clever hacks" },
    { k: "anchor", v: "same process, every single time" },
    { k: "release", v: "ship it — then trust the follow-through" },
    { k: "wind", v: "adjust for real-world conditions (aka prod)" },
  ],
};
