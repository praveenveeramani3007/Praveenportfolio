import portfolioImg from '../assets/portfolio_section.png';

export const PROFILE = {
  name: 'Praveen V',
  brand: 'Praveen',
  roleTitle: 'Full Stack & AI Systems Engineer',
  typingPhrases: [
    'Full Stack Developer',
    'AI & ML Systems Builder',
    'Cloud & Security Architect',
    'Problem Solver',
  ],
  tagline:
    'Designing resilient full-stack architectures, real-time ML pipelines, and spatial-grade interfaces engineered for scale.',
  location: 'Chennai & Tamil Nadu, India',
  email: 'praveenveeramani3007@gmail.com',
  availability: 'Available for SDE / Full-Stack Roles',
  socials: {
    github: 'https://github.com/praveenveeramani3007',
    linkedin: 'https://www.linkedin.com/in/praveenveeramani902770329/',
    instagram: 'https://www.instagram.com/praveen_official397/',
    email: 'mailto:praveenveeramani3007@gmail.com',
  },
};

export const METRICS = [
  {
    value: '8.43',
    unit: 'CGPA',
    label: 'MCA · Sathyabama University',
    detail: 'Postgraduate specialization in Computer Applications',
  },
  {
    value: '4+',
    unit: 'Shipped',
    label: 'End-to-End Systems',
    detail: 'AI Deepfake Forensics, Cloud Encryption, FinTech ML & Web',
  },
  {
    value: '11+',
    unit: 'Core Tech',
    label: 'Full-Stack & ML Stack',
    detail: 'React, Node.js, Python, Angular, Java, MySQL & Git',
  },
  {
    value: '100%',
    unit: 'Focus',
    label: 'Production Craftsmanship',
    detail: 'Clean architecture, responsive UX & deterministic reliability',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & Spatial UI',
    subtitle: 'Component architecture, reactive state & high-FPS rendering',
    accent: '#0A84FF',
    skills: [
      { name: 'React', level: 92, iconClass: 'fa-brands fa-react', tag: 'Core Framework', summary: 'SPA architecture, hooks, custom 3D & WebGL integrations' },
      { name: 'JavaScript', level: 94, iconClass: 'fa-brands fa-js', tag: 'ES2024+', summary: 'Async concurrency, DOM/Canvas APIs & modular design' },
      { name: 'Angular', level: 82, iconClass: 'fa-brands fa-angular', tag: 'Enterprise SPA', summary: 'TypeScript structured modules & enterprise workflows' },
      { name: 'HTML5', level: 96, iconClass: 'fa-brands fa-html5', tag: 'Semantic Web', summary: 'Accessible markup, ARIA semantics & SEO foundations' },
      { name: 'CSS3', level: 93, iconClass: 'fa-brands fa-css3-alt', tag: 'Design Systems', summary: 'Grid, Flexbox, 3D transforms & glassmorphic tokens' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend, Data & Systems',
    subtitle: 'REST APIs, relational persistence & scalable server logic',
    accent: '#30D158',
    skills: [
      { name: 'Node.js', level: 88, iconClass: 'fa-brands fa-node-js', tag: 'Runtime & Express', summary: 'Event-driven APIs, middleware & real-time services' },
      { name: 'Python', level: 90, iconClass: 'fa-brands fa-python', tag: 'AI / Flask / Scripting', summary: 'Deep learning pipelines, Flask APIs & data workflows' },
      { name: 'Java', level: 84, iconClass: 'fa-brands fa-java', tag: 'OOP & Core CS', summary: 'Data structures, algorithms & strongly-typed systems' },
      { name: 'MySQL', level: 87, iconClass: 'fa-solid fa-database', tag: 'Relational DB', summary: 'Normalized schemas, indexing & transactional queries' },
    ],
  },
  {
    id: 'tooling',
    title: 'DevOps & Engineering Workflow',
    subtitle: 'Version control, CI delivery & collaborative engineering',
    accent: '#BF5AF2',
    skills: [
      { name: 'Git', level: 90, iconClass: 'fa-brands fa-git-alt', tag: 'Version Control', summary: 'Branching strategies, rebasing & clean commit history' },
      { name: 'GitHub', level: 91, iconClass: 'fa-brands fa-github', tag: 'CI/CD & Pages', summary: 'Actions workflows, code review & automated deployments' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'deepfake-detection',
    title: 'Multimodel Deepfake Detection',
    category: 'AI / ML',
    year: '2025',
    status: 'Live Production',
    tagline: 'Multi-modal Audio & Video authenticity verification engine',
    description:
      'Advanced deepfake detection using multi-modal analysis (Audio/Video) to ensure authentic media verification with deterministic confidence scoring.',
    highlights: [
      'Dual-stream audio & visual forensic inspection pipeline',
      'Deterministic frame & spectral anomaly scoring for media trust',
      'Interactive web deployment for real-time media verification',
    ],
    architecture: 'Python ML Engine → Multi-Modal Feature Extraction → Confidence Verdict UI',
    tags: ['Python', 'Deep Learning', 'ML', 'Audio/Video Forensics'],
    image: null,
    theme: 'cyan',
    link: 'https://github.com/praveenveeramani3007/multimodeldeepfakedetection',
    liveLink: 'https://praveenveeramani3007.github.io/MultimodelDeepfakeDetection2/',
  },
  {
    id: 'privacy-cloud',
    title: 'Privacy Protection Cloud',
    category: 'Cloud & Security',
    year: '2024',
    status: 'Verified System',
    tagline: 'Encrypted cloud storage with content regulation controls',
    description:
      'Secure cloud storage solution with advanced encryption, privacy protection, and automated content regulation policies.',
    highlights: [
      'End-to-end encrypted file storage and secure key handling',
      'Automated content validation & privacy policy enforcement',
      'Relational MySQL access-control & audit trail layer',
    ],
    architecture: 'Client Vault → Encryption Layer → PHP Service → MySQL Access Store',
    tags: ['PHP', 'MySQL', 'Encryption', 'Cloud Security'],
    image: portfolioImg,
    theme: 'emerald',
    link: 'https://github.com/praveenveeramani3007/prrojectp1',
    liveLink: null,
  },
  {
    id: 'stock-predictor',
    title: 'Stock Predictor Pro',
    category: 'AI / ML',
    year: '2024',
    status: 'Full-Stack ML',
    tagline: 'Predictive market analytics powered by Scikit-learn & React',
    description:
      'Machine Learning powered application for predicting stock market trends with high-precision analytics, pairing a Flask inference backend with a React dashboard.',
    highlights: [
      'Time-series trend inference via Scikit-learn regression models',
      'Decoupled Flask REST API serving real-time prediction payloads',
      'Interactive React financial analytics & trend visualization UI',
    ],
    architecture: 'React Telemetry UI ↔ Flask Inference API ↔ Scikit-learn Pipeline',
    tags: ['Python', 'Flask', 'React', 'Scikit-learn'],
    image: null,
    theme: 'indigo',
    link: 'https://github.com/praveenveeramani3007/StockMarketPredictorPro',
    liveLink: null,
  },
  {
    id: 'spatial-portfolio',
    title: 'Spatial 3D Portfolio OS',
    category: 'Full Stack',
    year: '2025',
    status: 'Live Flagship',
    tagline: 'Apple-inspired spatial WebGL interface with Node.js API health',
    description:
      'A modern, responsive portfolio platform combining real-time Three.js WebGL spatial geometry, Liquid Glass materials, Spotlight command navigation, and Node.js backend connectivity.',
    highlights: [
      'Real-time Three.js WebGL physical glass core & orbital depth field',
      'macOS-inspired Command Palette (⌘K), Dock & 3D tilt telemetry cards',
      'Live Express API health monitoring & serverless contact dispatch',
    ],
    architecture: 'React 19 + Three.js WebGL ↔ Vite Bundle ↔ Express / FormSubmit API',
    tags: ['React', 'Three.js', 'Vite', 'Node.js'],
    image: null,
    theme: 'amber',
    link: 'https://github.com/praveenveeramani3007/Praveenportfolio',
    liveLink: 'https://praveenveeramani3007.github.io/Praveenportfolio/index.html#/',
  },
];

export const EDUCATION = [
  {
    period: 'Present',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Sathyabama University, Chennai',
    scoreLabel: 'CGPA',
    scoreValue: '8.43',
    status: 'In Progress',
    description:
      'Pursuing advanced studies in computer science, distributed systems, software engineering, and machine learning architectures.',
    highlights: ['Advanced Algorithms', 'Full-Stack Engineering', 'AI & Deep Learning'],
  },
  {
    period: 'May 2024',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Karan Arts and Science College, Thiruvalluvar University',
    scoreLabel: 'CGPA',
    scoreValue: '7.9',
    status: 'Graduated',
    description:
      'Completed undergraduate studies with a strong foundation in programming, database management, and hands-on web development.',
    highlights: ['Data Structures', 'Database Systems', 'Web Technologies'],
  },
  {
    period: 'May 2021',
    degree: 'Higher Secondary (XII Grade)',
    institution: 'Government Higher Secondary School, Thachambattu',
    scoreLabel: 'Score',
    scoreValue: '85%',
    status: 'Completed',
    description:
      'Specialized in the Computer Science stream, building core analytical and programming fundamentals.',
    highlights: ['Computer Science', 'Mathematics', 'Analytical Problem Solving'],
  },
];
