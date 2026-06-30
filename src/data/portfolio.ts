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
    id: 'Plant Disease Predictor',
    title: 'Plant Disease Predictor',
    summary: 'This project uses a CNN to predict diseases a plant has based on image of its leaves',
    description:
      'This model was trained by me from scratch on a dataset of plant leaves images. The model can predict various diseases in plants and can be used by farmers to identify diseases in their crops and take appropriate measures to prevent them. I created a simple Flask API for the model and a simple frontend to interact with the model.',
    features: [
      'Prediction of various diseases in plants',
      'Identifies diseases in crops',
    ],
    techStack: ['Python', 'TensorFlow'],
    github: 'https://github.com/RadishDankish/plant_disease_predictor',
    live: '',
    image: 'https://media.istockphoto.com/id/483451251/photo/fungal-attack.jpg?s=612x612&w=is&k=20&c=ep_rsP802fNJy7gj8twmCYGMfOUtP0O1JFPxqnEeGPo=',
    challenges: [
    ],
    learnings: [
      'Learned how to train a CNN model from scratch',
      'Learned how to create a Flask API',
    ],
    x: 15,
    y: 20,
    size: 1.2,
  },


  {
    id: 'Dengue Drug Efficacy Predictor',
    title: 'Dengue Drug Efficacy Predictor',
    summary: 'A machine learning pipeline to predict the efficacy of existing drugs against the dengue virus using ChEMBL data.',
    description:
      'Designed and implemented a machine learning pipeline to predict the efficacy of existing drugs against the dengue virus. Using curated datasets from ChEMBL, the system extracts molecular descriptors and bioactivity features, performs preprocessing and feature selection, and evaluates multiple classification algorithms to classify compounds as potentially effective or ineffective for dengue treatment.',
    features: [
      'Data extraction and curation of bioactivity datasets from ChEMBL',
      'Feature engineering and extraction of chemical/molecular descriptors',
      'Comparative evaluation of multiple classification models (Random Forest, XGBoost, SVM)',
      'Cross-validation evaluation using accuracy and r^2 metrics for optimal model selection',
    ],
    techStack: ['Python', 'Scikit-Learn', 'XGBoost', 'Pandas'],
    github: '',
    live: '',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtQzR4eerRLfnuWiEpv4t6-MWGMqzkilBq9w&s',
    challenges: [
      'Handling highly imbalanced bioactivity datasets and high-dimensional molecular descriptor features',
      'Optimizing hyper-parameters across diverse machine learning algorithms to maximize cross-validation metrics',
    ],
    learnings: [
      'Acquired expertise in parsing bioactivity data and utilizing molecular descriptors for drug discovery',
      'Mastered feature selection techniques and evaluation of comparative classification pipelines',
    ],
    x: 75,
    y: 35,
    size: 1.1,
  },


  {
    id: 'Angry Birds Clone',
    title: 'Angry Birds Clone',
    summary: 'A desktop replica of the classic Angry Birds game built in Java using the libGDX framework and OOP design patterns.',
    description:
      'This project is recreation of Angry Birds, built using Java and the libGDX game development framework. It implements core game design patterns and Object-Oriented Programming (OOP) concepts like inheritance, polymorphism, encapsulation, and composition to manage game states, bird behaviors, pig behaviors, and destructible structures. The game features realistic slingshot physics, collision detection, and score tracking.',
    features: [
      'Slingshot physics with trajectory path prediction',
      'Distinct bird types with unique abilities (Red, Chuck, Bomb) leveraging polymorphism',
      'Destructible structures and pigs with health/collision handling',
      'Game state management (Menu, Level Selection, Playing, Pause, Game Over)',
    ],
    techStack: ['Java', 'libGDX'],
    github: 'https://github.com/IIItd-stu/angrybirds/',
    live: '',
    image: 'https://cdn-www.bluestacks.com/bs-images/angry-birds-lords-EN-banner.png',
    challenges: [
      'Implementing stable collision responses and object destruction cascading without a heavy external physics engine',
      'Structuring the game loop and managing memory to prevent resource leaks when switching between screens in libGDX',
    ],
    learnings: [
      'Mastered core OOP concepts like inheritance and polymorphism to design clean, modular game entities',
      'Learned scene graphs, rendering pipelines, input handling, and assets lifecycle management in libGDX',
    ],
    x: 45,
    y: 50,
    size: 1.1,
  },

  {
    id: 'Image to LaTeX OCR',
    title: 'Image to LaTeX OCR',
    summary:
      'A deep learning model built in PyTorch that converts images of mathematical equations into LaTeX markup using a CNN encoder and LSTM decoder.',
    description:
      'This project implements an end-to-end Image-to-LaTeX system using PyTorch and the CROHME 2019 handwritten mathematical expression dataset. A Convolutional Neural Network (CNN) extracts visual features from equation images, while an LSTM sequence decoder generates the corresponding LaTeX tokens. The project includes custom dataset preprocessing, vocabulary creation, tokenization, and sequence generation for accurate mathematical expression recognition.',
    features: [
      'CNN encoder for extracting spatial features from handwritten equation images',
      'LSTM decoder for sequential LaTeX token generation',
      'Custom vocabulary creation, tokenization, padding, and batching pipeline',
    ],
    techStack: [
      'Python',
      'PyTorch',
      'Torchvision',
      'NumPy',
      'Pandas',
      'PIL',
      'Matplotlib',
    ],
    github: 'https://github.com/RadishDankish/LATEX_OCR',
    live: '',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVZ9LP-r6clZ1rBQEmhvG7JGtT6gQ9HsHHRw&s',
    challenges: [
      'Designing a preprocessing pipeline to normalize handwritten equations and create a robust LaTeX vocabulary',
      'Handling variable-length LaTeX sequences through padding, masking, and efficient batching',
      'Training the encoder-decoder architecture while preventing overfitting and maintaining stable sequence generation',
      'Managing image feature extraction and sequence decoding efficiently for accurate mathematical expression recognition',
    ],
    learnings: [
      'Built an end-to-end encoder-decoder architecture combining CNNs and LSTMs for sequence prediction',
      'Gained practical experience with custom PyTorch datasets, dataloaders, and training loops',
      'Developed a deeper understanding of OCR pipelines, computer vision, and deep learning for handwritten mathematical expression recognition',
    ],
    x: 70,
    y: 35,
    size: 1.1,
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
