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
  stats: [
    { label: 'DSA', name: 'Data Structures', value: 69, color: '#2E5BFF' },
    { label: 'WEB', name: 'Web Development', value: 76, color: '#FF3E6C' },
    { label: 'ML', name: 'Machine Learning', value: 91, color: '#7B2FFF' },
    { label: 'DL', name: 'Deep Learning', value: 92, color: '#4CC9F0' },
    { label: 'GEN', name: 'Generative AI', value: 89, color: '#3DDC97' },
    { label: 'AGT', name: 'Agentic AI', value: 88, color: '#FFD23F' },
  ],
  about: {
    story:
      "I'm a developer who loves learning and building. Whether it's training AI models or making things to make my life easier, I enjoy turning ideas into real projects. You'll often find me reading machine learning research papers, experimenting with generative AI, and constantly exploring new technologies to understand how they work.",
    experience:
      "I'm an undergraduate researcher at IIIT Delhi working across deep learning, generative AI and Computer Vision - from CNNs to conditional diffusion models. Alongside research, I built full-stack products like a real-time MERN auction platform and multi-agent research systems with LangGraph, RAG, and automated fact-checking.",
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
    projects: ['Portfolio Website', 'Auction Platform'],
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
    projects: ['Portfolio Website', 'Auction Platform'],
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
    projects: ['Portfolio Website'],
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
    projects: ['Auction Platform'],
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
    projects: ['Auction Platform'],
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
    projects: ['Auction Platform'],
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
    projects: ['Auction Platform', 'Plant Disease Predictor'],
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
    projects: ['Age Prediction CV Pipeline'],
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
    projects: ['Plant Disease Predictor', 'Drug Repurposing Predictor', 'Image to LaTeX OCR', 'Retina Model'],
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
    projects: ['Drug Repurposing Predictor'],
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
    projects: ['Image to LaTeX OCR'],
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
    projects: [],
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
    projects: [],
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
    projects: [],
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
    projects: ['Equity Research System', 'Research Agent'],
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
    projects: ['Research Agent'],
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
    projects: [],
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
    summary: 'Autonomous multi-agent system that generates fact-checked equity research reports.',
    description:
      'Built a multi-agent stock analysis system using LangGraph that combines financial data, technical indicators, news, company filings, and peer analysis to generate research reports with source-backed insights. Added automated fact-checking, citation verification, bull-vs-bear analysis, and historical backtesting to evaluate the accuracy and reliability of the generated reports.',
    features: [
      'Multi-agent pipeline over financial data, indicators, news and filings',
      'Source-backed report generation with citations',
      'Automated fact-checking and citation verification',
      'Bull-vs-bear analysis plus historical backtesting for reliability',
    ],
    techStack: ['LangGraph', 'RAG', 'MCP', 'Python'],
    github: '',
    live: '',
    image: '/img/quest-equity.svg',
    difficulty: 5,
    boss: {
      title: 'BOSS: The Hallucination Chimera',
      description:
        'Forced every claim to survive automated fact-checking, citation verification and backtesting before it could reach the report.',
    },
    learnings: [
      'Architected multi-agent orchestration with LangGraph state machines',
      'Learned to evaluate LLM output quality with backtesting and citation checks',
    ],
    xp: 600,
  },
  {
    id: 'research-agent',
    title: 'Research Agent',
    summary: 'Multi-agent system that turns research papers into summaries, code, and talk scripts.',
    description:
      'Designed a multi-agent research automation system in LangGraph with an orchestrator managing three specialized agents for paper retrieval and summarization, code implementation, and presentation scripting. Enabled end-to-end conversion of research papers into structured summaries, working code, and talk-ready scripts.',
    features: [
      'Orchestrator agent delegating to three specialized agents',
      'Paper retrieval and academic summarization',
      'Automatic code implementation from paper methods',
      'Presentation scripting for talk-ready output',
    ],
    techStack: ['LangGraph', 'Multi-Agent', 'GenAI', 'Python'],
    github: '',
    live: '',
    image: '/img/quest-research.svg',
    difficulty: 4,
    boss: {
      title: 'BOSS: Context Overflow',
      description:
        'Kept long papers inside context limits while preserving the details that matter for faithful summaries and working code.',
    },
    learnings: [
      'Designed orchestrator-worker multi-agent patterns',
      'Learned chunking and retrieval strategies for long technical documents',
    ],
    xp: 450,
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
    id: 'exp-retina',
    type: 'experience',
    title: 'Undergraduate Researcher',
    organization: 'Large-Scale Retina Model · Guide: Prof. Shamik Sarkar',
    period: 'Aug 2025 — Dec 2025',
    description:
      'Engineered and optimized CNN architectures with dilated convolutions and skip connections to predict retinal firing rates from salamander neural datasets — improving prediction correlation from 0.744 to 0.770, closing 68% of the gap to the 0.780 theoretical ceiling.',
  },
  {
    id: 'exp-auction',
    type: 'experience',
    title: 'Auction Platform',
    organization: 'Full-Stack Build · MERN',
    period: 'May 2026 — Present',
    description:
      'Built AuctionHub, a MERN auction platform with email-OTP auth, real-time Socket.IO bidding, a cron-driven auction lifecycle and atomic bid updates under concurrency.',
  },
  {
    id: 'exp-ocr',
    type: 'experience',
    title: 'Image to LaTeX OCR',
    organization: 'Deep Learning Build · PyTorch',
    period: 'Jun 2026',
    description:
      'CNN-LSTM with a bidirectional GRU row encoder and coverage attention for converting formula images into LaTeX, trained on im2latex-100k — 38.8% exact match and 80.4 BLEU-4 on the full test split.',
  },
  {
    id: 'exp-research-agent',
    type: 'experience',
    title: 'Research Agent',
    organization: 'Multi-Agent Systems · LangGraph',
    period: 'Jul 2026 — Present',
    description:
      'Orchestrator agent managing three specialized agents for paper retrieval, code implementation and presentation scripting.',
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
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin', color: '#2E5BFF' },
  { name: 'Twitter/X', url: 'https://twitter.com', icon: 'twitter', color: '#4CC9F0' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram', color: '#7B2FFF' },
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
  { id: 'timeline', label: 'CAMPAIGN', short: 'Campaign', level: 5, codename: 'ORIGIN STORY' },
  { id: 'devverse', label: 'DEVVERSE', short: 'World', level: 6, codename: 'THE DEVVERSE' },
  { id: 'terminal', label: 'DEBUG', short: 'Debug', level: 7, codename: 'DEBUG CONSOLE' },
  { id: 'socials', label: 'CONTINUE?', short: 'Continue', level: 8, codename: 'CONTINUE SCREEN' },
];

export const coins: CoinSpot[] = [
  { id: 'coin-hero', section: 'hero', x: 12, y: 70, label: 'HIDDEN IN PLAIN SIGHT' },
  { id: 'coin-about', section: 'about', x: 88, y: 25, label: 'BEHIND THE STATS' },
  { id: 'coin-skills', section: 'skills', x: 8, y: 40, label: 'TREE HUGGER' },
  { id: 'coin-projects', section: 'projects', x: 92, y: 60, label: 'LOOT GOBLIN' },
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
      'LLM-generated research reports are fast but untrustworthy — they hallucinate numbers and cite nothing. The question: can agents produce equity research you would actually stake a decision on?',
    approach:
      'Composed a multi-agent LangGraph pipeline that gathers financial data, technical indicators, news, filings and peer analysis — then forces every claim through automated fact-checking, citation verification, bull-vs-bear analysis and historical backtesting before it reaches the report.',
    architecture:
      'LangGraph orchestrator with specialized data agents · RAG over filings and news with citations · MCP-connected data tools · Fact-check + citation-verification agents · Backtesting harness scoring report conclusions against history.',
    results:
      'Reports are generated with source-backed insights and measurable reliability checks — accuracy is evaluated, not assumed.',
    contributions: [
      'Designed the multi-agent orchestration and state flow in LangGraph',
      'Built the fact-checking and citation-verification layer',
      'Implemented bull-vs-bear analysis and historical backtesting for report evaluation',
    ],
    links: [],
  },
  'research-agent': {
    problem:
      'Reading a research paper end-to-end takes hours; reproducing it takes days. I wanted an agent that turns a paper into a summary, a working implementation, and a talk — automatically.',
    approach:
      'Built an orchestrator agent in LangGraph that delegates to three specialized agents: one for paper retrieval and summarization, one for code implementation, and one for presentation scripting — each feeding the next.',
    architecture:
      'Orchestrator-worker pattern in LangGraph · Retrieval + summarization agent · Code-generation agent grounded in the paper\'s methods · Presentation-scripting agent producing talk-ready output.',
    contributions: [
      'Designed the orchestrator and the three-worker decomposition',
      'Built the retrieval and academic summarization pipeline',
      'Wired paper → code → script end-to-end conversion',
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
    lab: 'Neural Lab — IIIT Delhi',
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
    lab: 'Neural Lab — IIIT Delhi',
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
    lab: 'Neural Lab — IIIT Delhi',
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
      'Retrieval-augmented generation: ground model outputs in fetched documents. Used in the Equity Research System so every claim in a report can carry a citation instead of a hallucination.',
    usedIn: ['Equity Research System'],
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
  placeholder:
    '[PLACEHOLDER FOR DANISH TO FILL IN: the story of your first real commit — the project, the mistake, what it taught you. Swap this text in src/data/portfolio.ts.]',
  devJokes: [
    'It works on my machine.',
    'Works as intended. The intent changes weekly.',
    '99 little bugs in the code, 99 little bugs. Patch one down, 127 bugs in the code.',
    'A SQL query walks into a bar, approaches two tables, and asks: may I join you?',
  ],
};
