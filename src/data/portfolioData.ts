export interface CapabilityItem {
  id: string;
  name: string;
  category: 'programming' | 'frameworks' | 'data-tools' | 'core-domains';
  role: string;
  description: string;
  appliedIn: string[];
}

export interface CapabilityCategory {
  id: 'programming' | 'frameworks' | 'data-tools' | 'core-domains';
  label: string;
  summary: string;
}

export interface MajorProject {
  id: string;
  index: string;
  title: string;
  featuredBadge?: string;
  category: 'AI & Simulation' | 'Full-Stack Development' | 'Systems & Data';
  technologies: string[];
  description: string;
  architectureNotes: string[];
  githubUrl: string;
  visualType: 'thermoforge' | 'direction-ai' | 'expense-tracker' | 'taskflow' | 'vehicle-dbms';
}

export interface CompactProject {
  id: string;
  title: string;
  category: string;
  technologies: string[];
  description: string;
  githubUrl: string;
}

export const CAPABILITY_CATEGORIES: CapabilityCategory[] = [
  {
    id: 'programming',
    label: 'Programming Languages',
    summary: 'Core systems, algorithmic, database, and web implementation languages.',
  },
  {
    id: 'frameworks',
    label: 'Frameworks & UI',
    summary: 'Component-driven web interfaces, server runtimes, and structured design systems.',
  },
  {
    id: 'data-tools',
    label: 'Data & Engineering Tools',
    summary: 'Numerical computing, relational storage, version control, and deployment workflows.',
  },
  {
    id: 'core-domains',
    label: 'Core Engineering Domains',
    summary: 'Foundational focus areas bridging intelligent modeling and practical software.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  // Programming
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    role: 'AI / ML & Simulation',
    description:
      'Primary language for thermal modeling, machine learning pipelines, multi-variable evaluation, and scientific data processing.',
    appliedIn: ['ThermoForge (SIH26051)', 'DIRECTION-AI', 'IPL Data Analysis'],
  },
  {
    id: 'c',
    name: 'C',
    category: 'programming',
    role: 'Systems & Memory Fundamentals',
    description:
      'Used for structured problem solving, data structures, and foundational systems-oriented software utilities.',
    appliedIn: ['Data Structures & Algorithms', 'Vehicle Service Management System'],
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'programming',
    role: 'OOP & Algorithmic Efficiency',
    description:
      'Applied in object-oriented programming, algorithmic problem solving, and structured modular abstractions.',
    appliedIn: ['Object-Oriented Programming', 'Algorithmic Practice'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'programming',
    role: 'Interactive Web Logic',
    description:
      'Powers client-side state orchestration, persistent browser workflows, and interactive frontend architecture.',
    appliedIn: ['Student Expense Tracker', 'TaskFlow Web App'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'programming',
    role: 'Relational Queries & Schemas',
    description:
      'Structured querying, relational schema design, normalization, and transactional record management.',
    appliedIn: ['Vehicle Service Management System', 'DBMS Coursework'],
  },
  {
    id: 'html5',
    name: 'HTML5',
    category: 'programming',
    role: 'Semantic Document Structure',
    description:
      'Accessible, standards-compliant markup and canvas foundations for web applications.',
    appliedIn: ['TaskFlow Web App', '2D Graphics Editor'],
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'programming',
    role: 'Responsive Layout & Visual Systems',
    description:
      'Grid/Flexbox layout systems, responsive breakpoints, and crisp visual hierarchy across devices.',
    appliedIn: ['Student Expense Tracker', 'TaskFlow Web App'],
  },

  // Frameworks
  {
    id: 'reactjs',
    name: 'React.js',
    category: 'frameworks',
    role: 'Component Architecture',
    description:
      'Declarative UI engineering with modular component state, reusable hooks, and responsive interfaces.',
    appliedIn: ['Student Expense Tracker', 'JG / NEXUS Portfolio'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'frameworks',
    role: 'Backend Runtime',
    description:
      'Server-side JavaScript execution for full-stack API routing, validation, and tooling workflows.',
    appliedIn: ['Full-Stack Web Systems'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frameworks',
    role: 'Utility-First Design System',
    description:
      'Consistent spacing scales, typographic precision, and maintainable responsive styling.',
    appliedIn: ['Modern Web Interfaces'],
  },

  // Data & Tools
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'data-tools',
    role: 'Relational Database Engine',
    description:
      'Persistent structured storage for customer records, service logs, and normalized entity relationships.',
    appliedIn: ['Vehicle Service Management System'],
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'data-tools',
    role: 'Vectorized Numerical Arrays',
    description:
      'High-speed multidimensional array operations supporting mathematical modeling and simulation calculations.',
    appliedIn: ['ThermoForge', 'DIRECTION-AI'],
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'data-tools',
    role: 'Tabular Data Analysis',
    description:
      'Data cleaning, aggregation, feature exploration, and structured dataset inspection.',
    appliedIn: ['IPL Data Analysis', 'DIRECTION-AI'],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'data-tools',
    role: 'Distributed Version Control',
    description:
      'Branching workflows, commit discipline, and collaborative code tracking across engineering iterations.',
    appliedIn: ['All Repositories'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'data-tools',
    role: 'Code Hosting & Collaboration',
    description:
      'Open-source repository management, documentation, and team hackathon collaboration.',
    appliedIn: ['Team ThermoForge', 'Personal Projects'],
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'data-tools',
    role: 'Web Deployment',
    description:
      'Production hosting and preview deployments for modern frontend web applications.',
    appliedIn: ['Web Application Deployments'],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'data-tools',
    role: 'Primary Development Environment',
    description:
      'Configured workspace for Python, C/C++, TypeScript, debugging, and integrated terminal workflows.',
    appliedIn: ['Daily Engineering Workflow'],
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'data-tools',
    role: 'Unix Development Environment',
    description:
      'Shell scripting, process management, filesystem navigation, and server-ready tooling.',
    appliedIn: ['Systems & Backend Workflows'],
  },
  {
    id: 'windows-cli',
    name: 'Windows CLI',
    category: 'data-tools',
    role: 'Command-Line Automation',
    description:
      'PowerShell and Command Prompt tooling for environment management, compilation, and Git operations.',
    appliedIn: ['Local Build & Testing'],
  },

  // Core Domains
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'core-domains',
    role: 'Intelligent System Design',
    description:
      'Designing decision-support systems and computational architectures grounded in AI fundamentals.',
    appliedIn: ['B.Tech AI & ML', 'DIRECTION-AI'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'core-domains',
    role: 'Pattern & Multi-Variable Modeling',
    description:
      'Exploring predictive modeling, structured feature evaluation, and data-driven inference.',
    appliedIn: ['DIRECTION-AI', 'Data Processing Pipelines'],
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'core-domains',
    role: 'Computational Efficiency',
    description:
      'Trees, graphs, sorting, dynamic problem decomposition, and time-space complexity reasoning.',
    appliedIn: ['Core Computer Science', 'REVA University'],
  },
  {
    id: 'fullstack',
    name: 'Full-Stack Development',
    category: 'core-domains',
    role: 'End-to-End Application Engineering',
    description:
      'Connecting clean, responsive user interfaces with structured state, APIs, and persistent databases.',
    appliedIn: ['Student Expense Tracker', 'TaskFlow Web App'],
  },
  {
    id: 'thermal-sim',
    name: 'Thermal Simulation',
    category: 'core-domains',
    role: 'Passive Environmental Modeling',
    description:
      'Software-based thermal modeling for passive shelter geometries operating in extreme cold environments.',
    appliedIn: ['ThermoForge (SIH26051)'],
  },
];

export const EDUCATION_DATA = {
  institution: 'REVA University',
  location: 'Bengaluru, India',
  degree: 'Bachelor of Technology',
  specialization: 'Artificial Intelligence & Machine Learning',
  period: '2025–2029',
  registrationNumber: 'R25EA097',
  coursework: [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'AI Fundamentals',
    'Web Technologies',
  ],
};

export const HACKATHON_EXPERIENCE = {
  event: 'Smart India Hackathon 2026',
  team: 'ThermoForge',
  problemStatementId: 'SIH26051',
  projectTitle: 'Software-Based Passive Thermal Shelter Design',
  summary:
    'Selected participant working on a software-based engineering solution for passive thermal shelter design in extreme cold environments.',
  focusAreas: [
    'Passive heat retention & thermal envelope geometry',
    'Conductive & convective heat-transfer path modeling',
    'Extreme-cold environmental boundary simulation',
  ],
};

export const MAJOR_PROJECTS: MajorProject[] = [
  {
    id: 'thermoforge',
    index: '01',
    title: 'ThermoForge',
    featuredBadge: 'Smart India Hackathon 2026 · SIH26051',
    category: 'AI & Simulation',
    technologies: ['Python', 'Thermal Modeling', 'Simulation'],
    description:
      'A software-based thermal modeling project focused on passive thermal shelter design for extreme cold environments.',
    architectureNotes: [
      'Multi-layer shelter envelope heat-loss analysis',
      'Passive solar gain & internal thermal mass modeling',
      'Sub-zero ambient boundary condition visualization',
    ],
    githubUrl:
      'https://github.com/jeevanjgowda/software-based-model-development-for-passive-thermal-shelter-design',
    visualType: 'thermoforge',
  },
  {
    id: 'direction-ai',
    index: '02',
    title: 'DIRECTION-AI',
    category: 'AI & Simulation',
    technologies: ['Python', 'Machine Learning', 'Data Processing'],
    description:
      'An intelligent decision-support project exploring machine learning and multi-variable evaluation.',
    architectureNotes: [
      'Structured multi-variable input preprocessing',
      'Weighted evaluation pipeline & feature scoring',
      'Interpretable decision-flow state outputs',
    ],
    githubUrl: 'https://github.com/jeevanjgowda/DIRECTION-AI',
    visualType: 'direction-ai',
  },
  {
    id: 'student-expense-tracker',
    index: '03',
    title: 'Student Expense Tracker',
    category: 'Full-Stack Development',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    description:
      'A student-focused financial tracking solution for organizing expenses and understanding spending habits.',
    architectureNotes: [
      'Component-driven transaction ledger & categorization',
      'Category allocation breakdown for student budgets',
      'Responsive single-page interface for daily tracking',
    ],
    githubUrl: 'https://github.com/jeevanjgowda/Student-Expense-Tracker',
    visualType: 'expense-tracker',
  },
  {
    id: 'taskflow-web-app',
    index: '04',
    title: 'TaskFlow Web App',
    category: 'Full-Stack Development',
    technologies: ['JavaScript', 'HTML', 'CSS', 'LocalStorage'],
    description:
      'A task management website supporting task creation, priority organization, filtering, and persistent storage.',
    architectureNotes: [
      'Priority-indexed task queue with state filtering',
      'Client-side LocalStorage persistence across sessions',
      'Deterministic DOM updates & clean task lifecycle',
    ],
    githubUrl: 'https://github.com/jeevanjgowda/taskflow-web-app',
    visualType: 'taskflow',
  },
  {
    id: 'vehicle-service-management',
    index: '05',
    title: 'Vehicle Service Management System',
    category: 'Systems & Data',
    technologies: ['Python / C', 'MySQL', 'DBMS'],
    description:
      'A database-oriented vehicle service management solution for organizing service records and customer information.',
    architectureNotes: [
      'Normalized customer, vehicle & service-order schema',
      'Primary/foreign key relational integrity in MySQL',
      'Structured CRUD operations for workshop records',
    ],
    githubUrl: 'https://github.com/jeevanjgowda/Vehicle-Service-Management-System-',
    visualType: 'vehicle-dbms',
  },
];

export const COMPACT_PROJECTS: CompactProject[] = [
  {
    id: 'metro-ticket',
    title: 'Metro Ticket Booking System',
    category: 'Systems & Logic',
    technologies: ['Application Logic', 'Routing'],
    description: 'Station-based fare calculation and ticket booking workflow implementation.',
    githubUrl: 'https://github.com/jeevanjgowda/Metro-ticket-booking-',
  },
  {
    id: '2d-graphics-editor',
    title: '2D Graphics Editor',
    category: 'Graphics & Canvas',
    technologies: ['HTML5 Canvas', 'JavaScript'],
    description: 'Interactive 2D drawing and geometric shape manipulation workspace.',
    githubUrl: 'https://github.com/jeevanjgowda/2D-Graphics-Editor',
  },
  {
    id: 'ipl-analysis',
    title: 'IPL Data Analysis',
    category: 'Data Analysis',
    technologies: ['Python', 'Pandas', 'Data Exploration'],
    description: 'Exploratory statistical analysis of Indian Premier League match datasets.',
    githubUrl: 'https://github.com/jeevanjgowda/ipl',
  },
];

export const RESUME_DATA = {
  summary:
    'B.Tech student in Artificial Intelligence & Machine Learning at REVA University (2025–2029) and Smart India Hackathon 2026 selected participant (Team ThermoForge, SIH26051). Focused on building intelligent software systems, thermal modeling simulations, and full-stack web applications grounded in strong data structures and database engineering.',
  certificationsNote:
    'No external certifications listed yet. Add verified certificates in src/data/portfolioData.ts as completed.',
  certifications: [] as { title: string; issuer: string; year: string }[],
};
