export interface SkillNode {
  id: string;
  name: string;
  category: 'WEB DEV' | 'ML & DL' | 'GEN AI' | 'TOOLS';
  level: number;
  proficiency: number;
  years: number;
  color: string;
  requires?: string[];
  projects: string[];
}

export interface Quest {
  id: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
  techStack: string[];
  github?: string;
  live?: string;
  image: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  boss: { title: string; description: string };
  learnings: string[];
  xp: number;
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience' | 'achievement' | 'certification';
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'email';
  color: string;
}

export interface CoinSpot {
  id: string;
  section: string;
  x: number;
  y: number;
  label: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  glyph: string;
}

/* ================= Site identity =================
   Rebrand the whole site from here — every screen reads these values.
   exeName  → boot screen, footer marquee, anywhere the ".exe" branding shows
   title    → browser tab / document title
   version  → build string shown on the boot screen                       */
export const siteConfig = {
  exeName: 'Danish',
  title: 'Danish Ansari',
  version: 'v3.2',
};

export const personalInfo = {
  name: 'Danish',
  fullName: 'Danish Nazib Ansari',
  handle: 'RadishDankish',
  role: 'Software Engineer',
  class: 'ENGINEER SUPREME',
  difficulty: 5,
  website: 'dankishradish.vercel.app',
  taglines: [
    'Software Developer',
    'AI Engineer',
    'Machine Nerd',
  ],
  email: ['danishansari27032005@gmail.com', 'danish23184@iiitd.ac.in'],
  location: 'Nashik, Maharashtra',
  resumeUrl: '/resume.pdf',
  /* Base stats show evidence, not self-ratings: what each area has actually been used for. */
  stats: [
    {
      label: 'DSA', name: 'Data Structures', color: '#2E5BFF',
      score: '500+', unit: 'PROBLEMS',
      proof: ['LeetCode', 'GeeksforGeeks', 'Codeforces'],
    },
    {
      label: 'WEB', name: 'Web Development', color: '#FF3E6C',
      score: '4', unit: 'BUILDS',
      proof: ['Auction Platform', 'CareerOS Job Finder', 'Equity Research UI', 'This site'],
    },
    {
      label: 'ML', name: 'Machine Learning', color: '#7B2FFF',
      score: '3', unit: 'BUILDS',
      proof: ['Drug Repurposing Predictor', 'Equity Research walk-forward model', 'CareerOS TF-IDF matching'],
    },
    {
      label: 'DL', name: 'Deep Learning', color: '#4CC9F0',
      score: '5', unit: 'PROJECTS',
      proof: ['Retina model', 'Diffusion E-field', 'Age CV pipeline', 'Image to LaTeX OCR', 'Plant Disease CNN'],
    },
    {
      label: 'GEN', name: 'Generative AI', color: '#3DDC97',
      score: '4', unit: 'BUILDS',
      proof: ['PDF Reader Agent', 'Research Paper Digest', 'Research Agent', 'Equity Research System'],
    },
    {
      label: 'AGT', name: 'Agentic AI', color: '#FFD23F',
      score: '3', unit: 'SYSTEMS',
      proof: ['Research Agent', 'Equity Research System', 'Research Paper Digest'],
    },
  ],
  about: {
    story:
      "I'm a developer who loves learning and building. Whether it's training AI models or making things to make my life easier, I enjoy turning ideas into real projects. You'll often find me reading machine learning research papers, experimenting with generative AI, and constantly exploring new technologies to understand how they work.",
    experience:
      "I'm an undergraduate researcher at IIIT Delhi working across deep learning, generative AI and Computer Vision - from CNNs to conditional diffusion models. Alongside research, I built full-stack products like a real-time MERN auction platform and a job-discovery pipeline over 10 ATS APIs, plus multi-agent systems with LangGraph, RAG, and automated fact-checking.",
    interests: [
      'Convolutional Networks',
      'Deep Learning',
      'Agentic AI',
      'Gen AI',
      'Large Language Models',
    ],
    goals:
      'To push the boundaries of what is possible when AI meets exceptional user experience - building tools that feel magical yet remain accessible to everyone. The ultimate goal is to achieve a state of perpetual learning.',
  },
};

export const skills: SkillNode[] = [
  // WEB DEV
  {
    id: 'htmlcss',
    name: 'HTML5 / CSS',
    category: 'WEB DEV',
    level: 81,
    proficiency: 81,
    years: 2,
    color: '#FF6B35',
    projects: ['Portfolio Website', 'Auction Platform'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'WEB DEV',
    level: 76,
    proficiency: 76,
    years: 2,
    color: '#FFD23F',
    requires: ['htmlcss'],
    projects: ['Portfolio Website', 'Auction Platform', 'CareerOS Job Finder'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'WEB DEV',
    level: 74,
    proficiency: 74,
    years: 2,
    color: '#FF3E6C',
    requires: ['javascript'],
    projects: ['Portfolio Website', 'Auction Platform', 'CareerOS Job Finder', 'Equity Research System'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'WEB DEV',
    level: 71,
    proficiency: 71,
    years: 2,
    color: '#4CC9F0',
    requires: ['htmlcss'],
    projects: ['Portfolio Website', 'Auction Platform', 'CareerOS Job Finder'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'WEB DEV',
    level: 77,
    proficiency: 77,
    years: 2,
    color: '#3DDC97',
    requires: ['javascript'],
    projects: ['Auction Platform', 'CareerOS Job Finder'],
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'WEB DEV',
    level: 79,
    proficiency: 79,
    years: 2,
    color: '#4A3F75',
    requires: ['nodejs'],
    projects: ['Auction Platform', 'CareerOS Job Finder'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'WEB DEV',
    level: 78,
    proficiency: 78,
    years: 2,
    color: '#00A86B',
    requires: ['nodejs'],
    projects: ['Auction Platform', 'CareerOS Job Finder'],
  },
  {
    id: 'jwt',
    name: 'JWT Auth',
    category: 'WEB DEV',
    level: 84,
    proficiency: 84,
    years: 2,
    color: '#7B2FFF',
    requires: ['nodejs'],
    projects: ['Auction Platform'],
  },
  {
    id: 'restapi',
    name: 'REST APIs',
    category: 'WEB DEV',
    level: 86,
    proficiency: 86,
    years: 2,
    color: '#FF8C42',
    requires: ['express'],
    projects: ['Auction Platform', 'Equity Research System', 'Plant Disease Predictor'],
  },
  {
    id: 'socketio',
    name: 'Socket.io',
    category: 'WEB DEV',
    level: 81,
    proficiency: 81,
    years: 1,
    color: '#3DDC97',
    requires: ['nodejs'],
    projects: ['Auction Platform'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'WEB DEV',
    level: 74,
    proficiency: 74,
    years: 2,
    color: '#FFB020',
    projects: ['Age Prediction CV Pipeline', 'CareerOS Job Finder'],
  },

  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'WEB DEV',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#00B8A9',
    requires: ['restapi'],
    projects: ['Equity Research System'],
  },
  // ML & DL
  {
    id: 'python',
    name: 'Python',
    category: 'ML & DL',
    level: 91,
    proficiency: 91,
    years: 3,
    color: '#2E5BFF',
    projects: ['Equity Research System', 'Research Paper Digest', 'CareerOS Job Finder', 'Image to LaTeX OCR', 'Retina Model'],
  },
  {
    id: 'numpy_pandas',
    name: 'NumPy / Pandas',
    category: 'ML & DL',
    level: 79,
    proficiency: 79,
    years: 2,
    color: '#4CC9F0',
    requires: ['python'],
    projects: ['Drug Repurposing Predictor', 'Equity Research System'],
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'ML & DL',
    level: 84,
    proficiency: 84,
    years: 2,
    color: '#FF3E6C',
    requires: ['python', 'numpy_pandas'],
    projects: ['Image to LaTeX OCR', 'Diffusion E-Field Model', 'Retina Model'],
  },
  {
    id: 'cnn',
    name: 'CNN',
    category: 'ML & DL',
    level: 89,
    proficiency: 89,
    years: 2,
    color: '#FF8C42',
    requires: ['pytorch'],
    projects: ['Plant Disease Predictor', 'Image to LaTeX OCR', 'Retina Model'],
  },
  {
    id: 'transformers',
    name: 'Transformers',
    category: 'ML & DL',
    level: 91,
    proficiency: 91,
    years: 1,
    color: '#FFD23F',
    requires: ['pytorch'],
    projects: ['Equity Research System'],
  },
  {
    id: 'quantization',
    name: 'Quantization',
    category: 'ML & DL',
    level: 81,
    proficiency: 81,
    years: 1,
    color: '#7B2FFF',
    requires: ['pytorch'],
    projects: [],
  },
  {
    id: 'lora_qlora',
    name: 'LoRA / QLoRA',
    category: 'ML & DL',
    level: 81,
    proficiency: 81,
    years: 1,
    color: '#3DDC97',
    requires: ['quantization', 'transformers'],
    projects: [],
  },
  {
    id: 'mixed_precision',
    name: 'Mixed Precision Training',
    category: 'ML & DL',
    level: 77,
    proficiency: 77,
    years: 1,
    color: '#4A3F75',
    requires: ['pytorch'],
    projects: ['Image to LaTeX OCR'],
  },

  {
    id: 'rnn',
    name: 'RNN / LSTM / GRU',
    category: 'ML & DL',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#FF6B35',
    requires: ['pytorch'],
    projects: ['Image to LaTeX OCR'],
  },
  {
    id: 'computer_vision',
    name: 'Computer Vision (OpenCV, YOLOv8)',
    category: 'ML & DL',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#2E5BFF',
    requires: ['cnn'],
    projects: ['Age Prediction CV Pipeline'],
  },
  {
    id: 'diffusion',
    name: 'Diffusion Models',
    category: 'ML & DL',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#FF3E6C',
    requires: ['pytorch'],
    projects: ['Diffusion E-Field Model'],
  },
  // GEN / AGENTIC AI
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'GEN AI',
    level: 79,
    proficiency: 79,
    years: 1,
    color: '#3DDC97',
    requires: ['python'],
    projects: ['Research Agent'],
  },
  {
    id: 'langgraph',
    name: 'LangGraph',
    category: 'GEN AI',
    level: 89,
    proficiency: 89,
    years: 1,
    color: '#2E5BFF',
    requires: ['langchain'],
    projects: ['Research Agent', 'Equity Research System'],
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'GEN AI',
    level: 81,
    proficiency: 81,
    years: 1,
    color: '#FFB020',
    requires: ['python'],
    projects: ['Equity Research System'],
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'GEN AI',
    level: 88,
    proficiency: 88,
    years: 1,
    color: '#FF8C42',
    requires: ['langchain', 'huggingface'],
    projects: ['Equity Research System', 'PDF Reader Agent', 'Research Agent'],
  },
  {
    id: 'react_agent',
    name: 'ReACT',
    category: 'GEN AI',
    level: 86,
    proficiency: 86,
    years: 1,
    color: '#4CC9F0',
    requires: ['langgraph'],
    projects: [],
  },
  {
    id: 'mcp',
    name: 'MCP',
    category: 'GEN AI',
    level: 79,
    proficiency: 79,
    years: 1,
    color: '#7B2FFF',
    requires: ['langgraph'],
    projects: ['Equity Research System'],
  },

  {
    id: 'llm_apis',
    name: 'LLM APIs (OpenRouter)',
    category: 'GEN AI',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#FFD23F',
    requires: ['python'],
    projects: ['PDF Reader Agent', 'Research Agent', 'Research Paper Digest'],
  },
  {
    id: 'embeddings',
    name: 'Embeddings',
    category: 'GEN AI',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#7B2FFF',
    requires: ['huggingface'],
    projects: ['PDF Reader Agent', 'CareerOS Job Finder'],
  },
  {
    id: 'vector_db',
    name: 'Vector DBs (ChromaDB, FAISS)',
    category: 'GEN AI',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#4CC9F0',
    requires: ['embeddings'],
    projects: ['PDF Reader Agent', 'Age Prediction CV Pipeline'],
  },
  {
    id: 'llm_eval',
    name: 'LLM Evaluation',
    category: 'GEN AI',
    level: 75,
    proficiency: 75,
    years: 1,
    color: '#3DDC97',
    requires: ['langchain'],
    projects: ['Equity Research System', 'Research Agent'],
  },
  // TOOLS
  {
    id: 'dsa',
    name: 'DSA',
    category: 'TOOLS',
    level: 69,
    proficiency: 69,
    years: 3,
    color: '#7B2FFF',
    projects: [],
  },
  {
    id: 'git_github',
    name: 'Git / GitHub',
    category: 'TOOLS',
    level: 76,
    proficiency: 76,
    years: 2,
    color: '#FF6B35',
    projects: ['Research Paper Digest'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'TOOLS',
    level: 84,
    proficiency: 84,
    years: 3,
    color: '#00599C',
    projects: [],
  },
];

export const projects: Quest[] = [
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    summary: 'This site - a playable portfolio built with React, TypeScript and a custom canvas game engine.',
    description:
      'Built my portfolio as a playable site instead of a static page: the resume lives in scrollable arcade sections, layered with XP, hidden coins, quests, achievements and a skill tree wired by prerequisites. The optional Devverse world, the debug console and every collectible are extras — nothing is locked behind playing.',
    features: [
      'Arcade shell: XP bar, level ticker, hidden coins, achievements and toasts',
      'Skill tree wired by real prerequisites, with a dossier per project',
      'Custom canvas Devverse: tilemap, AABB collision, zone discovery and fast travel',
      'Interactive debug console with working commands and shell history',
      'Keyboard support, reduced-motion handling and per-section deep links',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/RadishDankish/portfolio',
    live: 'https://dankishradish.vercel.app',
    image: '/img/quest-portfolio.svg',
    difficulty: 4,
    boss: {
      title: 'BOSS: The Engagement Grind',
      description:
        'Kept the game layer fun without turning the resume into a toy',
    },
    learnings: [
      'Centralised game state in a React context so unlocks, XP and achievements stay consistent across every section',
    ],
    xp: 500,
  },
  {
    id: 'auction-platform',
    title: 'Auction Platform',
    summary: 'Full-stack MERN auction house with OTP auth, real-time bidding and a cron-driven lifecycle.',
    description:
      'Built AuctionHub, a MERN auction platform where sellers list items and schedule timed auctions, bidders compete in real time over Socket.IO rooms, and a per-minute cron scheduler opens and closes auctions automatically. Auth is a two-step email OTP flow with JWT sessions, bids are guarded by an atomic conditional update, and winners complete a simulated checkout with email notifications.',
    features: [
      'Email OTP two-factor auth — signup and login both require a 6-digit code',
      'Real-time bidding over per-auction Socket.IO rooms with anti-sniping extensions',
      'Cron scheduler starts and ends auctions and enforces reserve prices',
      'Seller dashboard: image uploads, watchlist, auction start and winner checkout',
      'Admin panel for users and live auctions, enforced server-side',
    ],
    techStack: ['MongoDB', 'Express', 'React', 'Node.js', 'Socket.IO', 'JWT'],
    github: 'https://github.com/RadishDankish/auction',
    live: '',
    image: '/img/quest-auction.svg',
    difficulty: 5,
    boss: {
      title: 'BOSS: The Sniping Bidder',
      description:
        'Two bidders can hit the same price in the same millisecond. One conditional MongoDB update makes the comparison and write atomic, and late snipes extend the auction by two minutes.',
    },
    learnings: [
      'Enforced a bidding invariant in one atomic MongoDB operation instead of read-then-write',
      'Built a real-time layer with Socket.IO rooms, cron-driven state transitions and notification emails',
      'Verified the whole flow with a 46-check API smoke test and a full browser walkthrough',
    ],
    xp: 500,
  },
  {
    id: 'equity-research-system',
    title: 'Equity Research System',
    summary: 'Point-in-time multi-agent equity research that checks every claim, grades itself, and measures whether its calls were right.',
    description:
      'Built a multi-agent stock analysis system in LangGraph: give it a ticker and a past date, and specialist agents research the company using only information public on that date — SEC financials, prices, FinBERT-scored news, peers and risks — before bull, bear and debate agents argue it out and a synthesis agent issues a Buy/Hold/Sell rating. Every number is recomputed and every text claim is checked against its cited evidence with an NLI model, then the report is graded and compared with what the stock actually did next.',
    features: [
      'Point-in-time data everywhere — filings by filing date, news by publish date, RAG by chunk date',
      'Fundamental, technical, news, peer and risk agents plus bull, bear and debate agents',
      'NLI claim verification: 95% accuracy, catches 99.4% of unsupported citations',
      '120-case real-data benchmark, ablations and a portfolio simulation against baselines',
      'FastAPI backend, React UI and an MCP server exposing the data tools',
    ],
    techStack: ['LangGraph', 'RAG', 'NLI', 'FinBERT', 'FastAPI', 'React', 'MCP'],
    github: '',
    live: '',
    image: '/img/quest-equity.svg',
    difficulty: 5,
    boss: {
      title: 'BOSS: The Look-Ahead Phantom',
      description:
        'A backtest that reads one headline from the future looks brilliant and means nothing. Every data source is filtered by the date the public could see it, and a temporal audit flags anything dated after the analysis date.',
    },
    learnings: [
      'Architected multi-agent orchestration as a LangGraph DAG where every number comes from code, not the LLM',
      'Replaced a lexical claim checker (55% accuracy) with NLI verification (95%), measured on 278 labelled pairs',
      'Reported an honest negative result: across 120 real cases the ratings had no predictive skill over "always Buy"',
    ],
    xp: 600,
  },
  {
    id: 'research-agent',
    title: 'Research Agent',
    summary: 'LangGraph pipeline that turns a research paper into a summary, a talk-ready script and runnable code.',
    description:
      'Designed a multi-agent research automation system in LangGraph. A Paper Finder agent retrieves a paper from arXiv or Semantic Scholar (or parses a PDF), pauses for human review, then writes a human summary and an implementation spec, looping with an LLM judge until the spec is implementable. A Scripting agent turns the summary into a talk-ready script, and a Coding agent plans, generates and syntax-checks runnable Python. An orchestrator runs the three stages with a hard gate so nothing is built on a rejected spec.',
    features: [
      'Orchestrator over three specialist graphs: Paper Finder, Scripting and Coding',
      'Paper retrieval via the arXiv SDK and Semantic Scholar, PDF parsing with PyMuPDF',
      'Human-in-the-loop checkpoints for the paper choice and the code plan',
      'LLM-as-judge retry loops on every stage',
      'Deterministic ast.parse syntax gate before any LLM code review',
    ],
    techStack: ['LangGraph', 'LangChain', 'OpenRouter', 'PyMuPDF', 'Python'],
    github: '',
    live: '',
    image: '/img/quest-research.svg',
    difficulty: 4,
    boss: {
      title: 'BOSS: The Confident Compiler',
      description:
        'An LLM judge will happily approve code that does not even parse. A cheap deterministic ast.parse gate runs first, so the judge only ever reviews code that is syntactically valid.',
    },
    learnings: [
      'Designed orchestrator-worker multi-agent patterns with LangGraph state, interrupts and MemorySaver checkpoints',
      'Used first-class review handlers so the same graph runs interactive, unattended or UI-driven',
      'Learned where deterministic checks beat LLM judges — and where they only complement them',
    ],
    xp: 450,
  },
  {
    id: 'research-digest-agent',
    title: 'Research Paper Digest',
    summary: 'Daily email agent that picks three applied, reproducible papers from peer-reviewed venues — and learns from your votes.',
    description:
      'Built an agent that emails three papers a day from peer-reviewed journals, conferences and workshops, chosen to be applied and reproducible rather than theoretical, plus five one-line runners-up. It schedules 24 research domains by weighted deficit, discovers candidates across 116 venues through OpenAlex, OpenReview and Semantic Scholar, ranks them by venue tier, paper genre, recency and citations, and has an LLM write a plain-terms explainer, the research gap and future uses for each pick. Thumbs-up and thumbs-down votes feed back into the domain, venue and genre weights.',
    features: [
      '116 venues matched on stable OpenAlex source ids, never on display names',
      'Three discovery sources: OpenAlex, OpenReview (ICLR, ICML, COLM, TMLR) and Semantic Scholar',
      'Deficit-based domain scheduling — within 0.1% of target over 400 simulated sends',
      'Genre classifier (dataset / evaluation / application / method / theory / survey) feeding a readable score',
      'Feedback loop via a small vote server or a GitHub-issue workflow, run daily on GitHub Actions',
    ],
    techStack: ['Python', 'OpenAlex', 'OpenReview', 'Semantic Scholar', 'OpenRouter', 'GitHub Actions'],
    github: 'https://github.com/RadishDankish/researchpaper_newsletter',
    live: '',
    image: '/img/quest-digest.svg',
    difficulty: 4,
    boss: {
      title: 'BOSS: The Name Impostor',
      description:
        'Searching OpenAlex sources for "Pattern Recognition" returns CVPR first. Matching venues on stable source ids — with a token-F1 audit tool and a known-confusion blocklist — stopped the wrong journals from leaking into the digest.',
    },
    learnings: [
      'Designed deficit-based scheduling that self-corrects after failed runs, with cooldowns for empty domains',
      'Built a relevance gate from 31 concept groups instead of a brittle keyword match',
      'Made a daily cron job safe: history saved before failure points, failure-alert emails and 62 unit tests',
    ],
    xp: 500,
  },
  {
    id: 'careeros-job-finder',
    title: 'CareerOS Job Finder',
    summary: 'Python job-discovery pipeline over 10 ATS APIs with a MERN dashboard to rank, track and apply.',
    description:
      "Built a personal job-discovery system in two halves. A Python agent reads every target company's job board through public ATS JSON APIs (Greenhouse, Lever, Workday, Eightfold and six more), stores postings in SQLite with a state machine that tracks new and expired jobs, then filters them with a country-aware location resolver and a tiered rule-based role classifier before giving each a 0–100 fit score. A MERN web app syncs only approved jobs and adds a Kanban tracker, outreach helpers, a resume matcher and a manual-check list for companies no API can read.",
    features: [
      'Scrapers for 10 ATS platforms normalised into one Job model',
      'SQLite change detection: NEW → ACTIVE → SUSPECTED_CLOSED → EXPIRED',
      'Gazetteer location resolver (86 countries) with three-valued match / ambiguous / reject logic',
      'Explainable 0–100 fit score from role tier, seniority, skills and visa constraints',
      'LLM only for ambiguous titles, every verdict cached; shared JSON rules kept honest by contract tests',
    ],
    techStack: ['Python', 'SQLite', 'MongoDB', 'Express', 'React', 'Node.js', 'scikit-learn'],
    github: '',
    live: '',
    image: '/img/quest-careeros.svg',
    difficulty: 5,
    boss: {
      title: 'BOSS: The Silent Zero',
      description:
        'About 150 of 340 companies returned zero real jobs. Grouping the failures exposed four scraper bugs — including Workday rejecting page sizes over 20 — and fixing them took NVIDIA, Microsoft and Amazon from junk results to hundreds of real postings.',
    },
    learnings: [
      'Debugged by measuring first: symptom → group the failures → root causes → fix → verify on live APIs → add a guard',
      'Kept a Python and a Node implementation in agreement with shared JSON rules and contract tests',
      'Spent expensive intelligence only on the hard 10%: rules first, TF-IDF and embeddings next, an LLM last',
    ],
    xp: 600,
  },
  {
    id: 'image-to-latex-ocr',
    title: 'Image to LaTeX OCR',
    summary: 'PyTorch CNN-LSTM with a row encoder and coverage attention that turns formula images into LaTeX.',
    description:
      'Built an image-to-LaTeX system with a 6.57M-parameter CNN-LSTM: a four-block CNN extracts visual features, a bidirectional GRU row encoder captures horizontal layout, and a Bahdanau attention decoder with coverage generates the LaTeX token by token. Trained on im2latex-100k with aspect-preserving size buckets and decoded with beam search, it reaches 38.8% exact match and 80.4 BLEU-4 on the full 10,284-formula test split.',
    features: [
      'Row encoder (bi-GRU) over CNN features to model horizontal formula layout',
      'Bahdanau attention with a coverage vector to reduce repetition on long formulas',
      '19 aspect-preserving size buckets instead of one stretched canvas',
      'Beam search (k=5) with GNMT length normalization at inference',
      '544-token vocabulary built from the train split only',
    ],
    techStack: ['Python', 'PyTorch', 'CNN', 'GRU', 'LSTM', 'Beam Search'],
    github: 'https://github.com/RadishDankish/LATEX_OCR',
    live: '',
    image: '/img/quest-latex.svg',
    difficulty: 5,
    boss: {
      title: 'BOSS: The Stretched Canvas',
      description:
        'The v1 model exact-matched just 8% of test formulas because a fixed 64×400 resize squashed tall fractions and matrices. Rebuilding the input pipeline and adding layout encoding took it to 38.8%.',
    },
    learnings: [
      'Diagnosed a data-pipeline failure as the real bottleneck, not the decoder',
      'Learned how row encoders and coverage attention stabilize long-sequence generation',
      'Tuned the full training recipe — cosine LR, AMP, early stopping and beam search',
    ],
    xp: 600,
  },
  {
    id: 'dengue-drug-efficacy-predictor',
    title: 'Drug Repurposing Predictor',
    summary: 'ML pipeline predicting existing drug efficacy against dengue using ChEMBL bioactivity data.',
    description:
      'Designed and implemented a machine learning pipeline to predict the efficacy of existing drugs against the dengue virus using curated datasets from ChEMBL. Extracted molecular descriptors and bioactivity features, and evaluated multiple classification algorithms including Random Forest, XGBoost, SVM and Linear Regression.',
    features: [
      'Data extraction and curation of bioactivity datasets from ChEMBL',
      'Molecular descriptor and bioactivity feature engineering',
      'Comparative evaluation of Random Forest, XGBoost, SVM and Linear Regression',
      'Cross-validation evaluation for optimal model selection',
    ],
    techStack: ['Python', 'Scikit-Learn', 'XGBoost', 'Pandas'],
    github: '',
    live: '',
    image: '/img/quest-dengue.svg',
    difficulty: 4,
    boss: {
      title: 'BOSS: The Imbalance Hydra',
      description:
        'Tamed a highly imbalanced bioactivity dataset with high-dimensional molecular descriptors without letting the metric mislead.',
    },
    learnings: [
      'Parsing bioactivity data and using molecular descriptors for drug discovery',
      'Feature selection and comparative classification pipeline evaluation',
    ],
    xp: 400,
  },
  {
    id: 'plant-disease-predictor',
    title: 'Plant Disease Predictor',
    summary: 'A CNN trained from scratch that diagnoses plant diseases from leaf images.',
    description:
      'This model was trained by me from scratch on a dataset of plant leaf images. The model can predict various diseases in plants and can be used by farmers to identify diseases in their crops and take appropriate measures. I created a simple Flask API for the model and a simple frontend to interact with the model.',
    features: [
      'Prediction of various diseases in plants',
      'Identifies diseases in crops via a Flask API',
    ],
    techStack: ['Python', 'TensorFlow', 'Flask', 'CNN'],
    github: 'https://github.com/RadishDankish/plant_disease_predictor',
    live: '',
    image: '/img/quest-plant.svg',
    difficulty: 3,
    boss: {
      title: 'BOSS: The Rot Lord',
      description:
        'Battled noisy real-world leaf photos with inconsistent lighting to reach reliable accuracy across 15+ disease classes.',
    },
    learnings: [
      'Trained a CNN model from scratch on an imagedataset',
      'Built and served a Flask API for model inference',
    ],
    xp: 300,
  },
  {
    id: 'angry-birds-clone',
    title: 'Angry Birds Clone',
    summary: 'Desktop replica of Angry Birds built in Java with libGDX and classic OOP patterns.',
    description:
      'A recreation of Angry Birds built using Java and the libGDX game development framework. It implements core game design patterns and Object-Oriented Programming concepts like inheritance, polymorphism, encapsulation, and composition to manage game states, bird behaviors, pig behaviors, and destructible structures. The game features realistic slingshot physics, collision detection, and score tracking.',
    features: [
      'Slingshot physics with trajectory path prediction',
      'Distinct bird types with unique abilities leveraging polymorphism',
      'Destructible structures and pigs with health/collision handling',
      'Game state management (Menu, Level Select, Playing, Pause, Game Over)',
    ],
    techStack: ['Java', 'libGDX', 'OOP'],
    github: 'https://github.com/IIItd-stu/angrybirds/',
    live: '',
    image: '/img/quest-angrybirds.svg',
    difficulty: 3,
    boss: {
      title: 'BOSS: Physics Chaos',
      description:
        'Achieved stable collision responses and cascading destruction without a heavy external physics engine.',
    },
    learnings: [
      'Mastered inheritance and polymorphism for modular game entities',
      'Learned scene graphs, rendering pipelines and asset lifecycle in libGDX',
    ],
    xp: 350,
  },
  {
    id: 'pdf-reader-agent',
    title: 'PDF Reader Agent',
    summary: 'Local-first RAG chatbot that chats with your PDF, Markdown and Text files — with cited answers.',
    description:
      'Built a local-first RAG chatbot that natively ingests PDF, Markdown and Text files and answers questions about them with citations. Documents are split at heading boundaries, embedded locally with ONNX MiniLM into a persistent ChromaDB vector store, and retrieved with top-k vector search before a free-tier LLM streams a grounded answer back.',
    features: [
      'Native PDF parsing via PyMuPDF and Docling',
      'Dual interface: Streamlit web UI + Rich terminal CLI with live Markdown streaming',
      'Source transparency — every answer cites the exact chunks it was grounded on',
      'Local embeddings in a persistent vector store — free, private and offline',
      'Automatic failover across free-tier models when one rate-limits or retires',
    ],
    techStack: ['Python', 'ChromaDB', 'ONNX MiniLM', 'OpenRouter', 'Rich', 'Docling'],
    github: 'https://github.com/RadishDankish/pdf_reader_agent',
    live: '',
    image: '/img/quest-pdf-reader.svg',
    difficulty: 4,
    boss: {
      title: 'BOSS: The Paper Cut',
      description:
        'PDFs are hostile to ingestion — tables, columns and fonts all fight the parser. Making sure nothing important got cut out of the document was the whole fight.',
    },
    learnings: [
      'Designed a full RAG pipeline — parse, chunk, embed, retrieve and ground the answer with citations',
      'Implemented heading-aware chunking for Markdown and PDF so retrieved chunks stay semantically intact',
      'Built a model failover chain that swaps providers only before any tokens are streamed',
      'Gained practical experience with ChromaDB HNSW, ONNX embeddings, SSE streaming and Rich live rendering',
    ],
    xp: 450,
  },
];

export const timeline: TimelineItem[] = [
  {
    id: 'edu-x',
    type: 'education',
    title: 'CBSE (Class X)',
    organization: 'Delhi Public School, Nashik',
    period: '2020 — 2021',
    description: 'Scored 97%. First contact with code — and with arcade games.',
  },
  {
    id: 'edu-xii',
    type: 'education',
    title: 'HSC (Class XII)',
    organization: 'Matoshri Junior College, Nashik',
    period: '2022 — 2023',
    description: 'Scored 84%. Physics, chemistry and maths — the original skill tree.',
  },
  {
    id: 'ach-jee',
    type: 'achievement',
    title: '99.34 Percentile — JEE Main',
    organization: 'National Testing Agency',
    period: '2023',
    description: 'Cleared the national engineering entrance in the top 0.66% — the boss fight that unlocked IIIT Delhi.',
  },
  {
    id: 'ach-odyssey',
    type: 'achievement',
    title: 'Organizer — Arcade Games',
    organization: "Odyssey '24, IIIT Delhi",
    period: 'Jan 2024',
    description: 'Ran the arcade games stall at the college fest. Also volunteered across the event.',
  },
  {
    id: 'edu-college',
    type: 'education',
    title: 'B.Tech — CS & Biosciences',
    organization: 'IIIT Delhi',
    period: '2023 — Present',
    description: 'CGPA 8.72. Focus on machine learning, deep learning and software engineering.',
  },
  {
    id: 'ach-dsa',
    type: 'achievement',
    title: '500+ Problems Solved',
    organization: 'LeetCode · GeeksforGeeks · Codeforces',
    period: '2023 — Present',
    description: 'Grinding data structures and algorithms one problem at a time — 500+ cleared across three judges.',
  },
  {
    id: 'exp-retina',
    type: 'experience',
    title: 'Undergraduate Researcher',
    organization: 'Large-Scale Retina Model · Guide: Prof. Shamik Sarkar',
    period: 'Aug 2025 — Dec 2025',
    description:
      'Engineered and optimized CNN architectures with dilated convolutions and skip connections to predict retinal firing rates from salamander neural datasets — improving prediction correlation from 0.744 to 0.770, closing 68% of the gap to the 0.780 theoretical ceiling.',
  },
  {
    id: 'exp-diffusion',
    type: 'experience',
    title: 'Undergraduate Researcher',
    organization: 'Diffusion-Based E-Field Prediction · Guide: Prof. Shamik Sarkar',
    period: 'Aug 2026 — Present',
    description:
      'Developing a conditional diffusion model to predict 3D electric fields from peripheral nerve anatomy and magnetic coil configurations, evaluated against EM-solver ground truth using field reconstruction error.',
  },
  {
    id: 'exp-age-cv',
    type: 'experience',
    title: 'Undergraduate Assistant',
    organization: 'CV Pipeline for Age Prediction · Guide: Prof. Gaurav Ahuja',
    period: 'Aug 2026 — Present',
    description:
      'Building an end-to-end computer vision pipeline for automated facial recognition using YOLOv8, OpenCV, DeepFace and ArcFace, with FAISS vector similarity search and PostgreSQL storage.',
  },
  {
    id: 'ach-placement',
    type: 'achievement',
    title: 'Placement Committee Member',
    organization: 'IIIT Delhi',
    period: 'Aug 2026 — Present',
    description: 'Coordinating placement activities and industry outreach for the batch.',
  },
];

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/RadishDankish', icon: 'github', color: '#FF3E6C' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/danish-ansari-3520a1278/', icon: 'linkedin', color: '#2E5BFF' },
  { name: 'Twitter/X', url: 'https://x.com/bootedradish/', icon: 'twitter', color: '#4CC9F0' },
  { name: 'Instagram', url: 'https://instagram.com/dankishradish', icon: 'instagram', color: '#7B2FFF' },
  { name: 'Email', url: `mailto:${personalInfo.email[0]}`, icon: 'email', color: '#FFD23F' },
];

export interface SectionLevel {
  id: string;
  label: string;
  short: string;
  level: number;
  codename: string;
}

export const navLinks: SectionLevel[] = [
  { id: 'hero', label: 'START', short: 'Start', level: 1, codename: 'ATTRACT MODE' },
  { id: 'about', label: 'CHARACTER', short: 'Character', level: 2, codename: 'CHARACTER SELECT' },
  { id: 'skills', label: 'SKILL TREE', short: 'Skills', level: 3, codename: 'SKILL TREE' },
  { id: 'projects', label: 'QUESTS', short: 'Quests', level: 4, codename: 'QUEST LOG' },
  { id: 'research', label: 'RESEARCH', short: 'Research', level: 5, codename: 'RESEARCH LAB' },
  { id: 'timeline', label: 'CAMPAIGN', short: 'Campaign', level: 6, codename: 'ORIGIN STORY' },
  { id: 'devverse', label: 'DEVVERSE', short: 'World', level: 7, codename: 'THE DEVVERSE' },
  { id: 'terminal', label: 'DEBUG', short: 'Debug', level: 8, codename: 'DEBUG CONSOLE' },
  { id: 'socials', label: 'CONTINUE?', short: 'Continue', level: 9, codename: 'CONTINUE SCREEN' },
];

/** Look a section's level metadata up by id, so inserting a level never shifts another section's header. */
export const sectionMeta = (id: string): SectionLevel => navLinks.find((l) => l.id === id) ?? navLinks[0];

export const coins: CoinSpot[] = [
  { id: 'coin-hero', section: 'hero', x: 12, y: 70, label: 'HIDDEN IN PLAIN SIGHT' },
  { id: 'coin-about', section: 'about', x: 88, y: 25, label: 'BEHIND THE STATS' },
  { id: 'coin-skills', section: 'skills', x: 8, y: 40, label: 'TREE HUGGER' },
  { id: 'coin-projects', section: 'projects', x: 92, y: 60, label: 'LOOT GOBLIN' },
  { id: 'coin-research', section: 'research', x: 7, y: 30, label: 'PEER REVIEWED' },
  { id: 'coin-timeline', section: 'timeline', x: 6, y: 75, label: 'TIME TRAVELER' },
  { id: 'coin-devverse', section: 'devverse', x: 93, y: 30, label: 'OTHER SIDE OF THE MAP' },
  { id: 'coin-terminal', section: 'terminal', x: 90, y: 30, label: 'CONSOLE COWBOY' },
  { id: 'coin-socials', section: 'socials', x: 10, y: 50, label: 'SOCIAL BUTTERFLY' },
];

export const achievements: Achievement[] = [
  { id: 'boot', title: 'BOOT SEQUENCE', description: 'Inserted coin and started the game', glyph: '▶' },
  { id: 'explorer', title: 'EXPLORER', description: 'Visited every level on the map', glyph: '★' },
  { id: 'hoarder', title: 'COIN HOARDER', description: 'Collected every hidden coin', glyph: '◆' },
  { id: 'curious', title: 'QUEST ARCHIVIST', description: 'Opened every quest dossier', glyph: '?' },
  { id: 'skillmaster', title: 'SKILL MASTER', description: 'Unlocked every skill in the tree', glyph: '✦' },
  { id: 'hacker', title: '1337 H4X0R', description: 'Typed a command in the debug console', glyph: '$' },
  { id: 'worldwalker', title: 'WORLD WALKER', description: 'Discovered every zone in the Devverse', glyph: '⌂' },
  { id: 'social', title: 'PARTY LEADER', description: 'Reached the continue screen', glyph: '@' },
];

/** Debug console: the commands that actually do something, plus the aliases people actually try. */
export const terminalCommands = [
  'help',
  'about',
  'skills',
  'stack',
  'projects',
  'research',
  'timeline',
  'stats',
  'achievements',
  'resume',
  'contact',
  'clear',
];

export const terminalAliases: Record<string, string> = {
  whoami: 'about',
  bio: 'about',
  me: 'about',
  tech: 'stack',
  techstack: 'stack',
  ls: 'projects',
  quests: 'projects',
  lab: 'research',
  papers: 'research',
  cv: 'resume',
  savedata: 'resume',
  email: 'contact',
  socials: 'contact',
  reach: 'contact',
  score: 'stats',
  progress: 'stats',
  xp: 'stats',
  history: 'timeline',
  awards: 'achievements',
  cls: 'clear',
};

/** Easter eggs — runnable, but never advertised. */
export const terminalSecrets = ['sudo hire me'];

/* ================= Devverse world metadata ================= */

export interface WorldZone {
  id: string;
  name: string;
  color: string;
  blurb: string;
}

export const worldZones: WorldZone[] = [
  { id: 'neural-lab', name: 'Neural Lab', color: '#2E5BFF', blurb: 'CNN research & experiments' },
  { id: 'build-district', name: 'Build District', color: '#FF3E6C', blurb: 'Full-stack applications' },
  { id: 'agent-factory', name: 'Agent Factory', color: '#FFD23F', blurb: 'AI agents & automation' },
  { id: 'arcade', name: 'The Arcade', color: '#7B2FFF', blurb: 'Experiments & play' },
  { id: 'rooftop', name: 'The Rooftop', color: '#4CC9F0', blurb: 'About, resume & contact' },
];

export const spiralNodes = navLinks.map((l) => ({
  id: l.id,
  label: l.label,
  short: l.short,
  section: l.id,
  preview: l.codename,
  angle: 0,
}));

/* ================= Dossier data (world + quest log share this) ================= */

export interface DossierLink {
  label: string;
  url: string;
  kind: 'github' | 'live' | 'paper' | 'doc';
}

export interface QuestDoc {
  problem: string;
  approach: string;
  architecture: string;
  results?: string;
  contributions: string[];
  links: DossierLink[];
}

/** Extended per-project dossier content. Merged with `projects` entries. */
export const questDocs: Record<string, QuestDoc> = {
  'portfolio-website': {
    problem:
      'Most portfolios are a static page. I wanted one that shows how I actually build — systems, state, game feel — without burying the resume under the gimmick.',
    approach:
      'Built a resume-first, scrollable portfolio and layered an arcade shell on top: XP, coins, quests, achievements and a skill tree gated by real prerequisites. The Devverse world, the debug console and every collectible are optional extras — no content is locked behind playing.',
    architecture:
      'React 19 + TypeScript + Vite with Tailwind CSS and Framer Motion · React context holding game state (XP, coins, unlocks, achievements) · Custom canvas engine for the Devverse (tilemap, AABB collision, zone discovery, fixed loop) · All content in one data file · One dossier modal shared by the quest log and the world.',
    results:
      'A single deployable site where the resume, every project dossier and the interactive world all read from the same source of truth.',
    contributions: [
      'Built the arcade shell — XP, level ticker, coins, achievements and the toast system',
      'Designed the skill tree with prerequisite gating and the shared dossier modal',
      'Wrote the canvas world engine — movement, collision, zone discovery and travel',
      'Added the debug console, shell history, deep links and reduced-motion support',
    ],
    links: [],
  },
  'auction-platform': {
    problem:
      'Most auction demos fake the "live" part — no real-time bidding, weak auth, and nothing stopping two bidders from overwriting each other at the same price. I wanted the whole loop: listing, scheduling, live bidding, payment and admin oversight.',
    approach:
      'Built the platform MERN-stack-first, then layered the hard parts: two-step email OTP auth, real-time bidding over per-auction Socket.IO rooms, a per-minute cron scheduler for start/end and reserve checks, and a simulated checkout for winners. Every bid goes through a single conditional MongoDB update so concurrent requests cannot overwrite a higher price.',
    architecture:
      'React 19 SPA (Vite, React Router, Tailwind) · Express 5 REST API with Helmet, CORS and rate limiting · MongoDB + Mongoose models for User, Category, Item, Auction and Bid · Socket.IO rooms per auction · node-cron scheduler for state transitions · Nodemailer for OTP and auction emails · Multer disk uploads.',
    results:
      'The full auction lifecycle works end to end — OTP signup, item upload, scheduled auction, live bidding, winner payment and admin oversight — verified with a 46-check API smoke test and a complete browser flow.',
    contributions: [
      'Built the auth flow: bcrypt passwords, hashed 6-digit OTPs with expiry, timing-safe verification and 30-day JWTs',
      'Implemented the atomic bid guard, anti-sniping and the Socket.IO real-time layer',
      'Built the cron auction scheduler with reserve-price handling and winner emails',
      'Shipped the seller dashboard, watchlist, simulated checkout and admin panel',
      'Fixed multipart validation ordering, missing user fields and the payment email import found during verification',
    ],
    links: [],
  },
  'equity-research-system': {
    problem:
      'Most "AI stock pickers" just ask a chatbot. That hallucinates numbers, cites nothing, and nobody measures whether the advice was right. The question: can agents produce equity research where every claim is checkable and the calls are graded against reality?',
    approach:
      'Evaluation first. Run the analysis as of a past date using only information public on that date, let specialist agents build the case, verify every claim against its cited evidence, grade the report on five dimensions, then look up what actually happened over 3, 6 and 12 months and compare with simple baselines.',
    architecture:
      'LangGraph DAG: planner → ingestion → fundamental → technical → news → peer → risk → bull / bear → debate → synthesis → verification → judges → evaluation · Point-in-time RAG over filings and news · FinBERT headline sentiment · NLI claim verifier with optional LLM second opinion · Walk-forward ML model · FastAPI + React + Tailwind UI · MCP server for the data tools · 72 pytest tests.',
    results:
      'NLI verification reached 95.0% accuracy on 278 labelled claim/evidence pairs, catching 99.4% of unsupported citations (the old lexical check: 54.7%). On 120 real cases across 10 large US stocks from 2019–2024 the reports scored a mean 96.8 from the judges — but the ratings had no predictive skill over always saying "Buy", and that negative result is documented rather than hidden.',
    contributions: [
      'Designed the point-in-time data layer and the temporal audit that flags any future-dated input',
      'Built the 13-stage LangGraph pipeline where every number and rating comes from code, not the LLM',
      'Replaced lexical claim checking with NLI verification and measured both on a labelled set',
      'Ran the 120-case benchmark, the architecture ablation and the portfolio simulation',
      'Shipped the FastAPI backend, React frontend and MCP server',
    ],
    links: [],
  },
  'research-agent': {
    problem:
      'Reading a research paper end-to-end takes hours; reproducing it takes days. I wanted an agent that turns a paper into a summary, a working implementation and a talk — without silently building on a bad reading of the paper.',
    approach:
      'Split the job into three LangGraph agents under an orchestrator. The Paper Finder retrieves the paper, pauses for human review, writes a human summary plus an implementation spec and loops with an LLM judge until the spec is implementable. Only then do the Scripting and Coding agents run — the orchestrator hard-gates them on an approved spec.',
    architecture:
      'Four LangGraph graphs (orchestrator, Paper Finder, Scripting, Coding) · arXiv SDK + Semantic Scholar Graph API + PyMuPDF for retrieval · LangChain + OpenRouter LLM layer · Coding flow: plan → human plan review → generate → ast.parse syntax gate → LLM judge → write to disk · MemorySaver checkpoints and run_summary.json.',
    results:
      'One run turns a topic, PDF or Markdown paper into a plain-English summary, a short talk script and runnable code — demoed end to end on DeepLabV3.',
    contributions: [
      'Designed the orchestrator and the three-agent decomposition with a hard gate between stages',
      'Built paper retrieval, PDF extraction and the dual summary (human + implementation spec)',
      'Added human-in-the-loop checkpoints with pluggable review handlers',
      'Implemented the judge retry loops and the deterministic syntax gate for generated code',
    ],
    links: [],
  },
  'research-digest-agent': {
    problem:
      'Paper feeds are either a firehose of preprints or a list of theory you can\'t build on. I wanted three peer-reviewed papers a day that a student could actually extend — a dataset to grow, an evaluation to redo, or a method to apply to a new problem.',
    approach:
      'Turned a hand-curated master list of research domains and venues into config, then built a daily pipeline: pick the domain furthest behind its target share, discover candidates only from accepted papers at known venues, score them with separate readable terms, and let an LLM explain the top three from their abstracts alone. Votes on each pick nudge the weights, bounded so one click never rewrites them.',
    architecture:
      'Weighted deficit scheduler over 24 domains · Venue-gated discovery: OpenAlex (pinned source ids), OpenReview (exact content.venueid acceptance, cached listings) and Semantic Scholar · Genre classifier + 31 concept-group relevance gate · Ranking: venue tier + genre + dataset mention + recency + citations (missing citations imputed, not zeroed) · OpenRouter LLM with three-model fallback · Feedback server or GitHub-issue workflow · GitHub Actions daily cron.',
    results:
      'All 116 venues are wired with zero unresolved, the schedule stays within 0.1% of every domain\'s target over 400 simulated sends, and the run falls through to the next domain instead of failing when one comes back empty.',
    contributions: [
      'Built venue resolution and the audit tool that accepts a candidate only on a close token-F1 name match and recent works',
      'Wired OpenReview acceptance by exact venue id, with offset-paginated search as a token-free fallback',
      'Designed the ranking terms, the genre classifier and the concept-group relevance gate',
      'Built the feedback loop, domain cooldowns, failure alerts and duplicate-proof history',
      'Wrote 62 unit tests, including vocabulary tests against cross-domain leakage',
    ],
    links: [],
  },
  'careeros-job-finder': {
    problem:
      'Job hunting means opening 200+ careers pages, most showing senior roles in other countries. And my first version leaked jobs in China onto the dashboard while silently returning nothing for half the companies.',
    approach:
      'Read job data at the source — the public JSON APIs of each company\'s applicant tracking system — then judge every new posting in order: right location, right role family, right seniority, then a fit score that ranks rather than decides. Rules handle the easy 90%; similarity and an LLM handle only the uncertain titles, with every answer cached.',
    architecture:
      'Python collector: discovery (verified boards first) → 10 ATS scrapers → SQLite with a job-status state machine → geo resolver → role classifier → fit scorer → email digest · Shared geo.json and role_rules.json read by both Python and Node · Node/Express API syncing approved jobs into MongoDB · React + Vite + Tailwind website with Jobs, Tracker, Companies and Manual-check views.',
    results:
      '174 of 268 target companies are now tracked automatically, the rest go to a 7-day manual checklist, and the website holds about 2,000 jobs that all match the location and role preferences — backed by 220 Python tests and 147 shared contract-test cases.',
    contributions: [
      'Wrote the ATS scrapers and the discovery logic that prefers verified boards over marketing pages',
      'Replaced a "foreign words" blocklist with a gazetteer-based, three-valued location resolver',
      'Designed the tiered role classifier and the explainable fit score',
      'Kept the Python and Node filters in sync with shared rule files and contract tests',
      'Traced the zero-results problem to four scraper bugs and fixed each against the live API',
    ],
    links: [],
  },
  'image-to-latex-ocr': {
    problem:
      'Math formulas are 2D — fractions, subscripts and superscripts break the left-to-right assumption of normal OCR. Turning a formula image into correct LaTeX is a sequence problem with no clean alignment between pixels and tokens.',
    approach:
      'Built a CNN-LSTM encoder-decoder with two upgrades that mattered most: an aspect-preserving size-bucket pipeline instead of one stretched canvas, and a bidirectional GRU row encoder that captures horizontal layout before attention. Added coverage attention and beam search to stop long formulas from repeating or dropping terms.',
    architecture:
      'Four-block CNN (1→64→128→256→512) · bidirectional GRU row encoder · Bahdanau additive attention with a coverage vector · LSTMCell decoder over a 544-token vocabulary · 19 im2latex size buckets with per-batch dynamic padding · beam search k=5 with GNMT length normalization.',
    results:
      '38.80% token exact match, 80.37 BLEU-4, 89.70% token accuracy and 89.16% edit similarity across all 10,284 test formulas — pix2tex-level exact match with roughly 4× fewer parameters.',
    contributions: [
      'Diagnosed the v1 bottleneck as input preprocessing plus a missing layout encoder, not the decoder',
      'Implemented the row encoder, coverage attention and size-bucketed input pipeline',
      'Added beam-search decoding, a train-only vocabulary and a v1→v2 checkpoint guard',
      'Built the evaluation harness for exact match, aligned token accuracy, edit similarity and BLEU-4',
    ],
    links: [],
  },
  'dengue-drug-efficacy-predictor': {
    problem:
      'Drug discovery against dengue means screening enormous compound libraries. Could existing, already-approved drugs be repurposed instead of starting from zero?',
    approach:
      'Built an ML pipeline over curated ChEMBL bioactivity data: extract molecular descriptors and bioactivity features, then race multiple classifiers — Random Forest, XGBoost, SVM and Linear Regression — under cross-validation to find the most reliable predictor of efficacy.',
    architecture:
      'ChEMBL data extraction and curation · Molecular descriptor + bioactivity feature engineering · Comparative model evaluation with cross-validation.',
    results:
      'A working comparative pipeline that classifies compounds as potentially effective or ineffective for dengue treatment.',
    contributions: [
      'Designed the bioactivity data extraction and curation pipeline',
      'Implemented feature engineering over molecular descriptors',
      'Ran comparative model evaluation and selection',
    ],
    links: [],
  },
  'plant-disease-predictor': {
    problem:
      'Farmers often can\'t identify crop disease until the damage is done. A CNN trained to read leaf images could catch it early.',
    approach:
      'Trained a CNN from scratch on plant leaf imagery to classify diseases, then served it through a Flask API with a simple frontend so it\'s actually usable from a phone in a field.',
    architecture:
      'Custom CNN classifier trained from scratch · Flask inference API · Minimal frontend for image upload and prediction.',
    results:
      'The model predicts various plant diseases from leaf images and is usable via a simple API + frontend.',
    contributions: [
      'Trained the CNN from scratch on the leaf dataset',
      'Built the Flask API and interaction frontend',
    ],
    links: [],
  },
  'angry-birds-clone': {
    problem:
      'Could I rebuild the physics-driven destruction of Angry Birds — slings, collisions, collapsing structures — using only clean OOP design and no heavy physics engine?',
    approach:
      'Recreated Angry Birds in Java with libGDX, modeling birds, pigs and structures with inheritance and polymorphism, and hand-rolling stable collision responses and destruction cascades.',
    architecture:
      'libGDX scene graph and rendering pipeline · Game state machine (Menu, Level Select, Playing, Pause, Game Over) · Entity hierarchy with polymorphic bird abilities · Custom collision and destruction handling.',
    contributions: [
      'Designed the entity hierarchy and game state machine',
      'Implemented slingshot physics with trajectory prediction',
      'Built collision response and cascading destruction',
    ],
    links: [],
  },
  'pdf-reader-agent': {
    problem:
      'LLMs don\'t know my private documents. Pasting a whole paper into every prompt wastes tokens, blows past context limits on free tiers, and produces answers with no citations. I wanted a system that embeds once, retrieves only the relevant slices per question, and shows its sources.',
    approach:
      'Built a local-first RAG pipeline: parse and chunk once at ingestion, embed locally into a persistent vector store, then retrieve the top-k chunks per question and ground the answer in them. Shipped it as both a terminal CLI and a web UI over the same backend, with automatic failover so a dead free model never kills the session.',
    architecture:
      'ChromaDB with an ONNX MiniLM embedding function and HNSW index · PyMuPDF and Docling for PDF parsing with font-based heading detection · Heading-aware chunking with 150-char overlap · OpenRouter streaming client with model failover · Rich CLI and Streamlit web UI over one shared agent.',
    results:
      'Answers come back with citations that map to exact document chunks, and retrieval stays entirely local — only the final prompt leaves the machine.',
    contributions: [
      'Designed the end-to-end RAG pipeline — ingestion, retrieval, grounded generation and citations',
      'Built heading-aware chunking for Markdown and PDF so retrieved chunks stay semantically intact',
      'Implemented model failover with a retry classification and an emitted-token guard',
      'Solved Windows console encoding failures by reconfiguring stdout to UTF-8 at startup',
      'Shipped both a streaming Rich CLI and a zero-frontend-code Streamlit web UI',
    ],
    links: [],
  },
};

/* ---------- Research dossiers (Neural Lab interactables) ---------- */

export interface ResearchDoc {
  id: string;
  title: string;
  role: string;
  status: 'complete' | 'ongoing';
  /** One headline number or state for the research card. */
  highlight: { value: string; label: string };
  lab: string;
  period: string;
  guide: string;
  problem: string;
  approach: string;
  architecture: string;
  results: string;
  contributions: string[];
  techStack: string[];
  links: DossierLink[];
}

export const researchDocs: ResearchDoc[] = [
  {
    id: 'research-retina',
    title: 'Large-Scale Model of the Retina',
    role: 'Undergraduate Researcher',
    status: 'complete',
    highlight: { value: '0.744 → 0.770', label: 'PREDICTION CORRELATION · 68% OF THE GAP TO THE 0.780 CEILING' },
    lab:'Neural Lab — IIIT Delhi',
    period: 'Aug 2025 — Dec 2025',
    guide: 'Prof. Shamik Sarkar',
    problem:
      'Predict how retinal ganglion cells fire in response to visual stimuli — a core problem in computational neuroscience, and one where every fraction of correlation matters.',
    approach:
      'Engineered and optimized CNN architectures incorporating dilated convolutions and skip connections, trained against salamander neural datasets, and iterated on architecture choices experimentally.',
    architecture:
      'CNN with dilated convolutions for wider receptive fields · Skip connections stabilizing deep signal flow · Trained on salamander retinal spike data.',
    results:
      'Improved prediction correlation from 0.744 to 0.770 — closing 68% of the gap to the 0.780 theoretical performance ceiling.',
    contributions: [
      'Designed and optimized the CNN architecture',
      'Implemented dilated convolution and skip-connection experiments',
      'Ran the iteration loop that improved correlation 0.744 → 0.770',
    ],
    techStack: ['Python', 'PyTorch', 'CNN', 'NumPy'],
    links: [],
  },
  {
    id: 'research-diffusion',
    title: 'Diffusion-Based Electric Field Prediction',
    role: 'Undergraduate Researcher',
    status: 'ongoing',
    highlight: { value: '3D E-FIELDS', label: 'LEARNED SURROGATE FOR EM SIMULATION · BENCHMARKED VS SOLVER' },
    lab:'Neural Lab — IIIT Delhi',
    period: 'Aug 2026 — Present',
    guide: 'Prof. Shamik Sarkar',
    problem:
      'Simulating 3D electric fields from peripheral nerve anatomy and magnetic coil configurations with EM solvers is slow. Can a learned model replace the simulation?',
    approach:
      'Developing a conditional diffusion model that predicts 3D electric fields directly from anatomy + coil configuration inputs, evaluated against EM-solver ground truth using field reconstruction error.',
    architecture:
      'Conditional diffusion model over 3D field volumes · Anatomy + coil-configuration conditioning · Field reconstruction error evaluation vs EM solver.',
    results:
      'Ongoing research — generated fields are being benchmarked against EM-solver ground truth.',
    contributions: [
      'Developing the conditional diffusion architecture',
      'Building the evaluation harness against EM-solver outputs',
    ],
    techStack: ['Python', 'PyTorch', 'Diffusion Models'],
    links: [],
  },
  {
    id: 'research-age-cv',
    title: 'CV Pipeline for Age Prediction',
    role: 'Undergraduate Assistant',
    status: 'ongoing',
    highlight: { value: 'DETECT → EMBED → MATCH', label: 'YOLOv8 · ARCFACE · FAISS · POSTGRESQL' },
    lab:'Neural Lab — IIIT Delhi',
    period: 'Aug 2026 — Present',
    guide: 'Prof. Gaurav Ahuja',
    problem:
      'Automated facial recognition needs a reliable age-signal pipeline that can scale beyond in-memory feature matching.',
    approach:
      'Building an end-to-end CV pipeline with YOLOv8 detection, OpenCV preprocessing, DeepFace and ArcFace embeddings, and FAISS vector similarity search for identity matching at scale.',
    architecture:
      'YOLOv8 face detection · OpenCV preprocessing · ArcFace embeddings with DeepFace · FAISS vector similarity search · PostgreSQL structured image storage.',
    results:
      'Ongoing — pipeline in active development.',
    contributions: [
      'Building the detection-to-embedding pipeline',
      'Integrating FAISS similarity search and PostgreSQL storage',
    ],
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'DeepFace', 'ArcFace', 'FAISS', 'PostgreSQL'],
    links: [],
  },
];

/* ---------- Concept notes (Agent Factory interactables — NOT projects) ---------- */

export interface ConceptDoc {
  id: string;
  title: string;
  note: string;
  detail: string;
  usedIn: string[];
}

export const conceptDocs: ConceptDoc[] = [
  {
    id: 'concept-langgraph',
    title: 'LangGraph',
    note: 'CONCEPT NOTE — NOT A PROJECT',
    detail:
      'The orchestration layer under my multi-agent systems. Agents as graph nodes, state passed between them, cycles where needed — how the Research Agent and Equity Research System delegate work.',
    usedIn: ['Equity Research System', 'Research Agent'],
  },
  {
    id: 'concept-rag',
    title: 'RAG',
    note: 'CONCEPT NOTE — NOT A PROJECT',
    detail:
      'Retrieval-augmented generation: ground model outputs in fetched documents. Used in the Equity Research System so every claim in a report can carry a citation instead of a hallucination, and in the PDF Reader Agent to answer from the exact chunks it cites.',
    usedIn: ['Equity Research System', 'PDF Reader Agent'],
  },
  {
    id: 'concept-mcp',
    title: 'MCP',
    note: 'CONCEPT NOTE — NOT A PROJECT',
    detail:
      'Model Context Protocol — a standard way to expose tools and data to agents. The Equity Research System uses it to plug agents into financial data sources cleanly.',
    usedIn: ['Equity Research System'],
  },
  {
    id: 'concept-orchestrator',
    title: 'Orchestrator–Worker',
    note: 'CONCEPT NOTE — NOT A PROJECT',
    detail:
      'A pattern where one planner agent decomposes a task and delegates to specialized workers. My Research Agent runs an orchestrator over retrieval, coding, and scripting agents.',
    usedIn: ['Research Agent', 'Equity Research System'],
  },
  {
    id: 'concept-eval',
    title: 'Backtesting & Fact-Checking',
    note: 'CONCEPT NOTE — NOT A PROJECT',
    detail:
      'Agents that grade other agents. Automated fact-checking, citation verification, bull-vs-bear analysis and historical backtesting are how the Equity Research System measures its own reliability.',
    usedIn: ['Equity Research System'],
  },
];

/* ---------- Secret dossier (hidden room behind the corrupted wall) ---------- */

export const secretDoc = {
  id: 'secret-first-commit',
  title: 'THE FIRST COMMIT',
  tagline: 'RESTRICTED — SIMULATION LAYER',
  body: 'The corrupted wall finally flickers out. Behind it, a single terminal is still on. The screen reads:',
  quote: 'git commit -m "first" — everyone starts somewhere.',
  note:
    'You discovered all five zones to open this wall — more exploring than most visitors ever do. Thanks for playing this far. If you liked the ride, the Continue screen is one scroll away.',
  devJokes: [
    'It works on my machine.',
    'Works as intended. The intent changes weekly.',
    '99 little bugs in the code, 99 little bugs. Patch one down, 127 bugs in the code.',
    'A SQL query walks into a bar, approaches two tables, and asks: may I join you?',
  ],
};
