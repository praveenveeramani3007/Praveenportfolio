import portfolioImg from '../assets/portfolio_section.png';

export const PROFILE = {
  name: 'Praveen V',
  brand: 'Praveen',
  roleTitle: 'Full Stack Web & Application Developer',
  typingPhrases: [
    'Full Stack Web Developer',
    'MCA Graduate · Java & Python',
    'React & Node.js Developer',
    'AI & Cloud App Builder',
  ],
  tagline:
    'MCA Graduate & former Web Developer Intern at Pentagon Innovations. Building fast, reliable web applications with React, Node.js, Java, Python, and MySQL.',
  location: 'Chennai & Tamil Nadu, India',
  email: 'praveenveeramani3007@gmail.com',
  phone: '+91 6374416934',
  availability: 'MCA Graduate · Available for Developer Roles',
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
    label: 'MCA Graduate (2024–2026)',
    detail: 'Sathyabama Institute of Science and Technology, Chennai',
  },
  {
    value: '7.90',
    unit: 'CGPA',
    label: 'BCA Graduate (2021–2024)',
    detail: 'Thiruvalluvar University, Tiruvannamalai',
  },
  {
    value: '4 Mo',
    unit: 'Intern',
    label: 'Pentagon Innovations',
    detail: 'Web Developer Intern (Nov 2025 – Feb 2026)',
  },
  {
    value: '4+',
    unit: 'Projects',
    label: 'Full-Stack & AI Apps',
    detail: 'Deepfake Detection, Cloud Security, Stock ML & Web',
  },
];

export const EXPERIENCE = [
  {
    role: 'Web Developer Intern',
    company: 'Pentagon Innovations',
    period: 'Nov 2025 – Feb 2026',
    type: 'Internship · Completed',
    highlights: [
      'Developed responsive web pages using HTML, CSS, and JavaScript, ensuring mobile and cross-browser compatibility.',
      'Integrated frontend applications with backend services through REST APIs.',
      'Participated in debugging, testing, and deployment to deliver stable, production-ready features.',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'REST APIs', 'Testing & Deployment'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend & UI Development',
    subtitle: 'Responsive interfaces, modern component design & smooth interactivity',
    accent: '#0A84FF',
    skills: [
      { name: 'React', level: 92, iconClass: 'fa-brands fa-react', tag: 'Core Library', summary: 'Single-page applications, hooks, routing & interactive 3D UI' },
      { name: 'JavaScript', level: 94, iconClass: 'fa-brands fa-js', tag: 'ES6+', summary: 'Async REST integration, DOM/Canvas APIs & modular code' },
      { name: 'HTML5', level: 96, iconClass: 'fa-brands fa-html5', tag: 'Semantic Markup', summary: 'Accessible structure, forms & cross-browser compatibility' },
      { name: 'CSS3', level: 93, iconClass: 'fa-brands fa-css3-alt', tag: 'Responsive Design', summary: 'Flexbox, Grid, animations & modern glassmorphism' },
      { name: 'Angular', level: 80, iconClass: 'fa-brands fa-angular', tag: 'Web Framework', summary: 'Component modules, templates & structured web apps' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend, Databases & Core CS',
    subtitle: 'Server-side APIs, relational data modeling & computer applications',
    accent: '#30D158',
    skills: [
      { name: 'Java', level: 88, iconClass: 'fa-brands fa-java', tag: 'Spring Boot & OOP', summary: 'Spring Boot services, object-oriented design & core algorithms' },
      { name: 'Python', level: 90, iconClass: 'fa-brands fa-python', tag: 'Flask & ML', summary: 'Deep learning pipelines, Flask APIs & data analytics' },
      { name: 'Node.js', level: 86, iconClass: 'fa-brands fa-node-js', tag: 'Express & REST', summary: 'RESTful backend services, Express routing & middleware' },
      { name: 'MySQL', level: 87, iconClass: 'fa-solid fa-database', tag: 'Relational DB', summary: 'Schema design, joins, indexing & secure queries' },
    ],
  },
  {
    id: 'tooling',
    title: 'Version Control & Foundations',
    subtitle: 'Collaborative workflows and core computer science fundamentals',
    accent: '#BF5AF2',
    skills: [
      { name: 'Git', level: 90, iconClass: 'fa-brands fa-git-alt', tag: 'Version Control', summary: 'Branch management, merges & clean commit history' },
      { name: 'GitHub', level: 91, iconClass: 'fa-brands fa-github', tag: 'Deployment & Pages', summary: 'Repository hosting, GitHub Actions & static deployments' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'deepfake-detection',
    title: 'Multimodal Deepfake Detection',
    category: 'AI / ML',
    year: '2025 – 2026',
    status: 'Live Demo',
    tagline: 'Unified text, audio & image/video authenticity verification',
    description:
      'Developed a multimodal analysis platform that processes text, audio, and image data within a single unified pipeline with a React.js front end for result visualization.',
    highlights: [
      'Unified multi-modal analysis across text, audio, and visual inputs',
      'Deep learning models to flag manipulated and synthetic media content',
      'Interactive React.js interface for clear verification results',
    ],
    architecture: 'React.js UI → Python Deep Learning Pipeline → Multimodal Confidence Score',
    tags: ['Python', 'React.js', 'Deep Learning', 'ML'],
    image: null,
    link: 'https://github.com/praveenveeramani3007/multimodeldeepfakedetection',
    liveLink: 'https://praveenveeramani3007.github.io/MultimodelDeepfakeDetection2/',
  },
  {
    id: 'stock-predictor',
    title: 'Stock Market Prediction System',
    category: 'AI / ML',
    year: '2025',
    status: 'Full-Stack ML',
    tagline: 'Historical market forecasting powered by Flask & React.js',
    description:
      'Built a machine learning model on historical stock market data and served predictions through a Flask application paired with a React.js analytics front end.',
    highlights: [
      'Data preprocessing and time-series forecasting on historical prices',
      'Flask REST backend serving predictive trend insights',
      'Interactive React.js frontend for visualizing future price movements',
    ],
    architecture: 'React.js Dashboard ↔ Flask Inference API ↔ Scikit-learn Model',
    tags: ['Python', 'Flask', 'React.js', 'Machine Learning'],
    image: null,
    link: 'https://github.com/praveenveeramani3007/StockMarketPredictorPro',
    liveLink: null,
  },
  {
    id: 'privacy-cloud',
    title: 'Privacy Protection Cloud',
    category: 'Cloud & Security',
    year: '2024',
    status: 'Completed',
    tagline: 'Encrypted cloud storage with content regulation controls',
    description:
      'Secure cloud storage web application featuring file encryption, privacy protection, and automated content regulation backed by MySQL.',
    highlights: [
      'Encrypted file storage and secure key access workflow',
      'Automated content regulation and privacy verification checks',
      'Structured MySQL user & permission management',
    ],
    architecture: 'Web Vault → Encryption Service → PHP Backend → MySQL Storage',
    tags: ['PHP', 'MySQL', 'Encryption', 'Cloud Security'],
    image: portfolioImg,
    link: 'https://github.com/praveenveeramani3007/prrojectp1',
    liveLink: null,
  },
  {
    id: 'spatial-portfolio',
    title: 'Interactive 3D Portfolio',
    category: 'Full Stack',
    year: '2026',
    status: 'Live Site',
    tagline: 'Apple-inspired 3D WebGL interface with Spotlight search',
    description:
      'A sleek, responsive portfolio built with React, Vite, and Three.js featuring subtle 3D depth, dark/light Apple themes, and keyboard Spotlight navigation.',
    highlights: [
      'Smooth Three.js WebGL 3D ambient backdrop with 60 FPS performance',
      'Spotlight Command Palette (⌘K) and interactive 3D depth cards',
      'Responsive Apple-grade layout across desktop and mobile',
    ],
    architecture: 'React 19 + Three.js WebGL ↔ Vite Bundle ↔ GitHub Pages',
    tags: ['React', 'Three.js', 'Vite', 'CSS3'],
    image: null,
    link: 'https://github.com/praveenveeramani3007/Praveenportfolio',
    liveLink: 'https://praveenveeramani3007.github.io/Praveenportfolio/index.html#/',
  },
];

export const EDUCATION = [
  {
    period: '2024 – 2026',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Sathyabama Institute of Science and Technology, Chennai',
    scoreLabel: 'CGPA',
    scoreValue: '8.43',
    status: 'Graduated',
    description:
      'Completed postgraduate studies in Computer Applications with focus on full-stack web development, Java, Python, databases, and applied machine learning.',
    highlights: ['Full-Stack Web Apps', 'Machine Learning', 'OOP, OS & Computer Networks'],
  },
  {
    period: '2021 – 2024',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Karan Arts and Science College, Thiruvalluvar University',
    scoreLabel: 'CGPA',
    scoreValue: '7.90',
    status: 'Graduated',
    description:
      'Completed undergraduate degree in Computer Applications with a strong foundation in programming, database management, and web technologies.',
    highlights: ['Programming Foundations', 'Database Systems', 'Web Development'],
  },
  {
    period: 'May 2021',
    degree: 'Higher Secondary (XII Grade)',
    institution: 'Government Higher Secondary School, Thachambattu',
    scoreLabel: 'Score',
    scoreValue: '85%',
    status: 'Completed',
    description:
      'Completed higher secondary education in the Computer Science stream with strong analytical and problem-solving fundamentals.',
    highlights: ['Computer Science', 'Mathematics', 'Analytical Reasoning'],
  },
];

export const ACHIEVEMENTS = [
  'Completed the Naan Mudhalvan Program',
  'Certified in Machine Learning Using Python',
  'Certified in Python for Data Analytics',
];
