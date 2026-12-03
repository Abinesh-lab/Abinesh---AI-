export const PERSONAL_INFO = {
  name: 'Abinesh R',
  displayName: 'ABINESH R.',
  monogram: 'AB.',
  title: 'Full Stack Developer | Java Developer',
  primaryRole: 'Full Stack Developer | Java Developer',
  typingRoles: [
    'Full Stack Developer',
    'Java Developer',
    'AI Enthusiast',
    'Data Analytics Enthusiast',
  ],
  location: 'Coimbatore, Tamil Nadu, India.',
  email: 'abinesh26060@gmail.com',
  linkedin: 'https://linkedin.com/in/abinesh-r-47a323292',
  github: 'https://github.com/Abinesh-lab',
  resumePath: '/Abinesh_R_Resume.pdf',
  resumeFilename: 'Abinesh_R_Resume.pdf',
  availability: 'Available for Internships & Full-Stack / AI Engineering',
  heroTagline:
    'I build intelligent digital experiences using modern web technologies, AI and data-driven solutions.',
  professionalIntro:
    'I am a B.Tech Information Technology student graduating in 2027, passionate about full-stack development, artificial intelligence, and data-driven applications. I enjoy building real-world applications, integrating AI capabilities, and developing interactive digital experiences.',
  aboutParagraphs: [
    'I am a B.Tech Information Technology student at Sri Shakthi Institute of Engineering and Technology, graduating in 2027. I have hands-on experience in full-stack development, SQL, Python, AI integration, database management and data visualization.',
    'I enjoy solving technical problems, developing practical applications and exploring modern technologies.',
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'publication', label: 'Publication' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_STATS = [
  { label: 'Graduation Class', value: 2027, suffix: '', detail: 'B.Tech Information Technology' },
  { label: 'Academic CGPA', value: 8.0, decimals: 1, suffix: '/10', detail: 'Sri Shakthi Institute of Engg. & Tech.' },
  { label: 'Featured Builds', value: 3, suffix: '', detail: 'Full-Stack, AI & Analytics' },
  { label: 'Journal Paper', value: 1, suffix: '', detail: 'Published in IJRPR (Oct 2025)' },
];

export const TECHNICAL_INTERESTS = [
  {
    title: 'Full-Stack MERN & Java Systems',
    description: 'Architecting responsive React interfaces backed by Express, Node.js, Java, and MongoDB.',
  },
  {
    title: 'Applied AI Integration',
    description: 'Building structured OpenAI API pipelines and automated feedback engines for real workflows.',
  },
  {
    title: 'Data Analytics & BI',
    description: 'Extracting operational insight through SQL CTEs, Python, Pandas, DAX, Power BI, and Tableau.',
  },
  {
    title: 'Database & Cloud Foundations',
    description: 'Designing normalized relational and NoSQL schemas alongside Git and AWS fundamentals.',
  },
];

export const SKILL_CATEGORIES = [
  {
    category: 'Programming Languages',
    shortLabel: 'Core',
    spanClass: 'lg:col-span-4',
    accentGlow: 'from-violet-500/20 to-indigo-500/5',
    badgeClass: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    skills: [
      { name: 'Java', icon: 'java', tag: 'OOP & Backend' },
      { name: 'JavaScript', icon: 'javascript', tag: 'ES6+ / Async' },
      { name: 'Python', icon: 'python', tag: 'Data & Scripting' },
    ],
  },
  {
    category: 'Frontend Development',
    shortLabel: 'Interface',
    spanClass: 'lg:col-span-4',
    accentGlow: 'from-sky-500/20 to-indigo-500/5',
    badgeClass: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
    skills: [
      { name: 'React.js', icon: 'react', tag: 'SPA & Components' },
      { name: 'HTML', icon: 'html', tag: 'Semantic DOM' },
      { name: 'CSS', icon: 'css', tag: 'Modern Layout' },
    ],
  },
  {
    category: 'Backend Development',
    shortLabel: 'Server',
    spanClass: 'lg:col-span-4',
    accentGlow: 'from-emerald-500/20 to-teal-500/5',
    badgeClass: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
    skills: [
      { name: 'Node.js', icon: 'nodejs', tag: 'Runtime' },
      { name: 'Express.js', icon: 'express', tag: 'Middleware & Routing' },
      { name: 'REST APIs', icon: 'api', tag: 'HTTP & JSON' },
    ],
  },
  {
    category: 'Databases',
    shortLabel: 'Storage',
    spanClass: 'lg:col-span-4',
    accentGlow: 'from-teal-500/20 to-cyan-500/5',
    badgeClass: 'text-teal-300 border-teal-500/30 bg-teal-500/10',
    skills: [
      { name: 'MongoDB', icon: 'mongodb', tag: 'NoSQL Documents' },
      { name: 'MySQL', icon: 'mysql', tag: 'Relational DB' },
      { name: 'SQL', icon: 'sql', tag: 'CTEs & Window Fns' },
    ],
  },
  {
    category: 'AI and Data Analytics',
    shortLabel: 'Intelligence',
    spanClass: 'lg:col-span-8',
    accentGlow: 'from-fuchsia-500/20 via-violet-500/10 to-sky-500/5',
    badgeClass: 'text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10',
    skills: [
      { name: 'OpenAI API', icon: 'openai', tag: 'LLM Prompts' },
      { name: 'AI integration', icon: 'ai', tag: 'App Workflows' },
      { name: 'Automated feedback generation', icon: 'feedback', tag: 'Evaluation' },
      { name: 'Power BI', icon: 'powerbi', tag: 'BI Dashboards' },
      { name: 'Tableau', icon: 'tableau', tag: 'Visual Analytics' },
      { name: 'Pandas', icon: 'pandas', tag: 'Data Cleaning' },
      { name: 'Excel', icon: 'excel', tag: 'Classification' },
      { name: 'DAX', icon: 'dax', tag: 'Measures' },
    ],
  },
  {
    category: 'Developer Tools',
    shortLabel: 'Workflow',
    spanClass: 'lg:col-span-12',
    accentGlow: 'from-indigo-500/15 to-slate-500/5',
    badgeClass: 'text-indigo-300 border-indigo-500/30 bg-indigo-500/10',
    skills: [
      { name: 'Git', icon: 'git', tag: 'Version Control' },
      { name: 'GitHub', icon: 'github', tag: 'Repositories' },
      { name: 'Postman', icon: 'postman', tag: 'API Testing' },
      { name: 'AWS fundamentals', icon: 'aws', tag: 'Cloud Basics' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'banking-operations-dashboard',
    index: '01',
    title: 'Banking Operations Performance Dashboard',
    category: 'Data Engineering & Business Intelligence',
    layout: 'featured-wide',
    summary:
      'End-to-end banking transaction monitoring and SLA analytics platform powered by SQL joins, CTEs, window functions, Python Pandas validation, and interactive Power BI DAX reporting.',
    technologies: ['SQL', 'Python', 'Pandas', 'Power BI', 'DAX'],
    features: [
      'Banking transaction monitoring',
      'SQL joins, CTEs and window functions',
      'Data cleaning and validation',
      'Interactive Power BI dashboards',
      'DAX calculations',
      'SLA adherence monitoring',
      'Error rate and processing-time analysis',
      'Regional and product-level drill-down analytics',
    ],
    previewType: 'banking-bi',
    screenshotUrl: null,
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'ai-mock-interview',
    index: '02',
    title: 'AI Mock Interview Platform',
    category: 'Full-Stack MERN & AI System',
    layout: 'split-left',
    summary:
      'AI-powered mock interview web application generating role-specific questions with multi-category automated evaluation across Technical, HR, Aptitude, and Communication axes.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OpenAI API'],
    features: [
      'AI-generated role-specific interview questions',
      'Automated feedback across four categories',
      'Technical, HR, Aptitude and Communication evaluation',
      'Performance scoring engine',
      'Strength and weakness identification',
      'Improvement recommendations',
      'JWT authentication',
      'Interview history dashboard',
    ],
    previewType: 'ai-interview',
    screenshotUrl: null,
    repoUrl: null,
    liveUrl: null,
  },
  {
    id: 'deloitte-data-analytics',
    index: '03',
    title: 'Deloitte Australia Data Analytics Job Simulation',
    category: 'Forensic & Business Analytics',
    layout: 'split-right',
    summary:
      'Forage virtual simulation focused on forensic technology analysis, structured data classification in Excel, and interactive Tableau dashboards delivering actionable business insights.',
    technologies: ['Tableau', 'Excel'],
    features: [
      'Business data analysis',
      'Tableau dashboard development',
      'Data classification using Excel',
      'Business insights',
      'Forensic technology simulation',
    ],
    previewType: 'deloitte-tableau',
    screenshotUrl: null,
    repoUrl: null,
    liveUrl: null,
  },
];

export const EDUCATION = [
  {
    id: 'btech-it',
    degree: 'B.Tech Information Technology',
    institution: 'Sri Shakthi Institute of Engineering and Technology, Coimbatore',
    period: 'Expected graduation: 2027',
    scoreLabel: 'CGPA',
    scoreValue: '8.0/10',
    status: 'In Progress',
    highlights: [
      'Focused on Full-Stack Web Development, Database Management, AI Integration, and Data Analytics.',
      'Published research paper in IJRPR (October 2025) on AI Virtual Mock Interview Platform.',
    ],
  },
  {
    id: 'higher-secondary',
    degree: 'Higher Secondary (XII)',
    institution: 'Infant Jesus Matric Hr. Sec. School, Devakottai',
    period: '2023',
    scoreLabel: 'Percentage',
    scoreValue: '81.5%',
    status: 'Completed',
    highlights: [
      'Built strong analytical foundations in mathematics and computer science.',
    ],
  },
  {
    id: 'dca',
    degree: 'Diploma in Computer Applications',
    institution: 'Computer Applications Program',
    period: 'July 2023',
    scoreLabel: 'Grade',
    scoreValue: 'Grade A',
    status: 'Completed',
    highlights: [
      'Practical proficiency in core computer applications and structured data tools.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'deloitte-forage',
    title: 'Deloitte Australia Data Analytics Job Simulation',
    issuer: 'Forage',
    date: 'October 2026',
    badge: 'Data & Forensic Tech',
    score: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'tcs-nqt',
    title: 'TCS NQT ION',
    issuer: 'TCS iON',
    date: 'June 2026',
    badge: 'National Qualifier Test',
    score: 'Score: 67.24',
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'java-cert',
    title: 'Java Certification',
    issuer: 'Verified Certification',
    date: 'June 2026',
    badge: 'Programming',
    score: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'git-training',
    title: 'Git Training',
    issuer: 'Version Control Program',
    date: 'February 2026',
    badge: 'Developer Tools',
    score: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    date: 'December 2025',
    badge: 'Cloud Fundamentals',
    score: null,
    imageUrl: null,
    credentialUrl: null,
  },
  {
    id: 'canva-digital',
    title: 'Canva to Design Digital Course',
    issuer: 'Digital Design Certification',
    date: 'October 2025',
    badge: 'Visual Design',
    score: null,
    imageUrl: null,
    credentialUrl: null,
  },
];

export const PUBLICATION = {
  title: 'AI Virtual Mock Interview Platform',
  journal: 'International Journal of Research Publication and Reviews (IJRPR)',
  volume: 'Volume 6, Issue 10',
  date: 'October 2025',
  author: 'Abinesh R',
  domain: 'Artificial Intelligence & Web Engineering',
  summary:
    'Research publication presenting an intelligent virtual mock interview architecture combining role-specific prompt generation, multi-dimensional evaluation across Technical, HR, Aptitude, and Communication criteria, automated feedback generation, and performance scoring.',
  keywords: ['AI Mock Interview', 'OpenAI API', 'Automated Feedback', 'MERN Stack', 'Performance Scoring'],
  paperUrl: null,
};
