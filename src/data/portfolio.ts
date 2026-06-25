export interface Skill {
  name: string;
  proficiency: number;
  years: number;
  color: string;
  orbitRadius: number;
  orbitSpeed: number;
  orbitOffset: number;
  projects: string[];
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
  techStack: string[];
  github?: string;
  live?: string;
  image: string;
  challenges: string[];
  learnings: string[];
  x: number;
  y: number;
  size: number;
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

export const personalInfo = {
  name: 'Danish',
  fullName: 'Danish Nazib Ansari',
  role: 'Software Engineer',
  taglines: [
    'Software Developer',
    'AI Engineer',
    'Fitness Nerd'
  ],
  email: ['danishansari27032005@gmail.com','danish2732005@gmail.com'],
  location: 'Nashik,Maharashtra',
  resumeUrl: '/resume.pdf',
  about: {
    story:
      "I'm a developer who loves learning and building. Whether it's training AI models or making things to make my life easier, I enjoy turning ideas into real projects. You'll often find me reading machine learning research papers, experimenting with generative AI, and constantly exploring new technologies to understand how they work.",
    experience:
      "I have experience working on CNN-based deep learning research, where I implemented and improved models through experimentation, analysis, and research-driven development. Beyond my research experience, I've independently built projects in full-stack development, AI agents, and generative AI, continuously learning by turning ideas into real-world applications.",
    interests: [
      'Convolutional Networks',
      'Web development',
      'Agentic AI',
      'Gen AI',
      'Large Language Models',
    ],
    goals:
      'To push the boundaries of what is possible when AI meets exceptional user experience — building tools that feel magical yet remain accessible to everyone.',
  },
  video: {
    type: 'youtube' as const,
    url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    mp4: '',
  },
};

export const skills: Skill[] = [
  {
    name: 'React',
    proficiency: 95,
    years: 4,
    color: '#61DAFB',
    orbitRadius: 120,
    orbitSpeed: 0.3,
    orbitOffset: 0,
    projects: ['Auction platform'],
  },
  {
    name: 'Node.js',
    proficiency: 90,
    years: 4,
    color: '#68A063',
    orbitRadius: 140,
    orbitSpeed: 0.25,
    orbitOffset: 45,
    projects: ['Auction platform'],
  },
  {
    name: 'Express',
    proficiency: 88,
    years: 3,
    color: '#888888',
    orbitRadius: 160,
    orbitSpeed: 0.22,
    orbitOffset: 90,
    projects: ['Auction platform'],
  },
  {
    name: 'MongoDB',
    proficiency: 85,
    years: 3,
    color: '#47A248',
    orbitRadius: 180,
    orbitSpeed: 0.2,
    orbitOffset: 135,
    projects: ['Auction platform'],
  },
  {
    name: 'Python',
    proficiency: 92,
    years: 5,
    color: '#3776AB',
    orbitRadius: 200,
    orbitSpeed: 0.18,
    orbitOffset: 180,
    projects: ['Drug respurposing predictor'],
  },
  {
    name: 'TensorFlow',
    proficiency: 80,
    years: 2,
    color: '#FF6F00',
    orbitRadius: 220,
    orbitSpeed: 0.16,
    orbitOffset: 225,
    projects: ['Plant Disease Predictor'],
  },
  {
    name: 'PyTorch',
    proficiency: 78,
    years: 2,
    color: '#EE4C2C',
    orbitRadius: 240,
    orbitSpeed: 0.14,
    orbitOffset: 270,
    projects: ['Retinal firing rate predictor'],
  },
  {
    name: 'C++',
    proficiency: 75,
    years: 3,
    color: '#00599C',
    orbitRadius: 260,
    orbitSpeed: 0.12,
    orbitOffset: 315,
    projects: [''],
  },
  {
    name: 'JavaScript',
    proficiency: 95,
    years: 5,
    color: '#F7DF1E',
    orbitRadius: 130,
    orbitSpeed: 0.28,
    orbitOffset: 30,
    projects: ['Portfolio Website','Auction Platform'],
  },
  {
    name: 'Tailwind CSS',
    proficiency: 90,
    years: 3,
    color: '#06B6D4',
    orbitRadius: 170,
    orbitSpeed: 0.21,
    orbitOffset: 120,
    projects: ['Portfolio Universe', 'Design System'],
  },
  {
    name: 'Git',
    proficiency: 85,
    years: 4,
    color: '#F05032',
    orbitRadius: 150,
    orbitSpeed: 0.24,
    orbitOffset: 75,
    projects: [],
  },
  {
    name: 'GitHub',
    proficiency: 90,
    years: 4,
    color: '#ffffff',
    orbitRadius: 190,
    orbitSpeed: 0.19,
    orbitOffset: 160,
    projects: [],
  },
  {
    name: 'LangChain',
    proficiency: 80,
    years: 1,
    color: '#32CD32',
    orbitRadius: 210,
    orbitSpeed: 0.17,
    orbitOffset: 200,
    projects: [],
  },
  {
    name: 'Hugging Face',
    proficiency: 85,
    years: 1,
    color: '#FFD21E',
    orbitRadius: 230,
    orbitSpeed: 0.15,
    orbitOffset: 250,
    projects: [],
  },
];

export const projects: Project[] = [
  {
    id: 'nebula',
    title: 'Nebula Dashboard',
    summary: 'Real-time analytics dashboard with ML-powered insights',
    description:
      'A comprehensive analytics platform that processes millions of events in real-time, featuring ML-powered anomaly detection and beautiful data visualizations.',
    features: [
      'Real-time WebSocket data streaming',
      'ML anomaly detection pipeline',
      'Interactive D3.js visualizations',
      'Role-based access control',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'TensorFlow'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    challenges: [
      'Handling 10K+ concurrent WebSocket connections',
      'Sub-100ms query response times on large datasets',
    ],
    learnings: [
      'Optimized MongoDB aggregation pipelines for 40x faster queries',
      'Implemented edge caching strategy reducing load by 60%',
    ],
    x: 15,
    y: 20,
    size: 1.2,
  },
  {
    id: 'quantum',
    title: 'Quantum Chat',
    summary: 'End-to-end encrypted messaging with AI moderation',
    description:
      'A secure messaging platform with end-to-end encryption, AI-powered content moderation, and real-time translation across 50+ languages.',
    features: [
      'E2E encryption with Signal protocol',
      'AI content moderation',
      'Real-time translation',
      'Voice & video calls',
    ],
    techStack: ['React', 'Node.js', 'Express', 'WebRTC', 'Python'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80',
    challenges: [
      'Implementing reliable E2E encryption at scale',
      'Low-latency message delivery globally',
    ],
    learnings: [
      'Built custom WebRTC signaling server handling 5K concurrent calls',
      'Reduced message delivery latency to under 50ms globally',
    ],
    x: 85,
    y: 15,
    size: 1,
  },
  {
    id: 'vision',
    title: 'Vision AI',
    summary: 'Computer vision platform for object detection & tracking',
    description:
      'An enterprise computer vision platform enabling real-time object detection, tracking, and classification with custom model training capabilities.',
    features: [
      'Real-time object detection',
      'Custom model training UI',
      'Multi-camera support',
      'Edge deployment',
    ],
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'React', 'C++'],
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    challenges: [
      'Achieving 30 FPS inference on edge devices',
      'Training pipeline for non-technical users',
    ],
    learnings: [
      'Quantized models achieving 4x speedup with minimal accuracy loss',
      'Built intuitive drag-and-drop training interface',
    ],
    x: 50,
    y: 50,
    size: 1.1,
  },
  {
    id: 'portfolio',
    title: 'Portfolio Universe',
    summary: 'This interactive futuristic portfolio experience',
    description:
      'A premium portfolio website featuring spiral navigation, skill galaxies, project constellations, and an AI terminal — built to showcase work in an unforgettable way.',
    features: [
      'Animated spiral hero navigation',
      'Interactive skill galaxy',
      'Project constellation map',
      'AI terminal interface',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com',
    live: 'https://example.com',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    challenges: [
      'Balancing visual richness with 90+ Lighthouse score',
      'Creating physics-inspired animations without performance cost',
    ],
    learnings: [
      'GPU-accelerated transforms for smooth 60fps animations',
      'Lazy loading and code splitting for optimal performance',
    ],
    x: 20,
    y: 80,
    size: 0.9,
  },
  {
    id: 'pipeline',
    title: 'ML Pipeline',
    summary: 'Automated ML training & deployment pipeline',
    description:
      'An end-to-end MLOps platform automating data preprocessing, model training, evaluation, and deployment with full experiment tracking.',
    features: [
      'Automated hyperparameter tuning',
      'Experiment tracking & versioning',
      'One-click model deployment',
      'A/B testing framework',
    ],
    techStack: ['Python', 'TensorFlow', 'MongoDB', 'Node.js'],
    github: 'https://github.com',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    challenges: [
      'Orchestrating complex multi-stage pipelines reliably',
      'Managing model versioning at scale',
    ],
    learnings: [
      'Reduced model deployment time from days to minutes',
      'Built reusable pipeline templates saving 80% setup time',
    ],
    x: 85,
    y: 85,
    size: 0.85,
  },
];

export const timeline: TimelineItem[] = [
  {
    id: 'edu-1',
    type: 'education',
    title: 'B.S. Computer Science',
    organization: 'University of Technology',
    period: '2018 — 2022',
    description: 'Focus on AI/ML, algorithms, and software engineering. Dean\'s List all semesters.',
  },
  {
    id: 'exp-1',
    type: 'experience',
    title: 'Senior Full Stack Developer',
    organization: 'TechNova Inc.',
    period: '2023 — Present',
    description: 'Lead development of ML-powered analytics platform serving 50K+ users. Architect microservices infrastructure.',
  },
  {
    id: 'exp-2',
    type: 'experience',
    title: 'ML Engineer Intern',
    organization: 'AI Labs',
    period: '2022 — 2023',
    description: 'Built computer vision models for industrial quality inspection. Published research on efficient neural architectures.',
  },
  {
    id: 'ach-1',
    type: 'achievement',
    title: 'Hackathon Winner',
    organization: 'Global AI Hackathon 2023',
    period: '2023',
    description: 'First place among 500+ teams for real-time disaster response AI system.',
  },
  {
    id: 'cert-1',
    type: 'certification',
    title: 'TensorFlow Developer Certificate',
    organization: 'Google',
    period: '2023',
    description: 'Advanced machine learning and deep learning specialization.',
  },
  {
    id: 'cert-2',
    type: 'certification',
    title: 'AWS Solutions Architect',
    organization: 'Amazon Web Services',
    period: '2024',
    description: 'Cloud architecture, deployment, and scalability expertise.',
  },
];

export const socialLinks: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com', icon: 'github', color: '#ffffff' },
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin', color: '#0A66C2' },
  { name: 'Twitter/X', url: 'https://twitter.com', icon: 'twitter', color: '#1DA1F2' },
  { name: 'Instagram', url: 'https://instagram.com', icon: 'instagram', color: '#E4405F' },
  { name: 'Email', url: 'mailto:danish@example.com', icon: 'email', color: '#00d4ff' },
];

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'socials', label: 'Socials' },
];

export interface SpiralNode {
  id: string;
  label: string;
  shortLabel: string;
  section: string;
  preview: string;
  angle: number;
}

export const spiralNodes: SpiralNode[] = [
  { id: 'about', label: 'About Me', shortLabel: 'About', section: 'about', preview: 'My story, experience & goals', angle: 0 },
  { id: 'skills', label: 'Skills', shortLabel: 'Skills', section: 'skills', preview: 'Explore my skill galaxy', angle: 60 },
  { id: 'projects', label: 'Projects', shortLabel: 'Projects', section: 'projects', preview: 'Explore my project constellation', angle: 120 },
  { id: 'resume', label: 'Resume', shortLabel: 'Resume', section: 'resume', preview: 'View my interactive timeline & download CV', angle: 180 },
  { id: 'terminal', label: 'Terminal', shortLabel: 'Terminal', section: 'terminal', preview: 'Try the AI command interface', angle: 240 },
  { id: 'socials', label: 'Socials', shortLabel: 'Socials', section: 'socials', preview: 'Connect with me across platforms', angle: 300 },
];

export const terminalCommands = [
  'help',
  'whoami',
  'skills',
  'projects',
  'resume',
  'socials',
  'contact',
  'clear',
];
