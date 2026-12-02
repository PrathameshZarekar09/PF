export interface StatItem {
  id: string;
  label: string;
  /** Set to a number (e.g. 4) or string (e.g. "4+") when ready; null displays the editable placeholder. */
  value: number | string | null;
  placeholder: string;
  helperText: string;
}

export interface SkillItem {
  name: string;
  description: string;
  stage: 'Core Focus' | 'Building With' | 'Exploring';
  accent: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  skills: SkillItem[];
}

export type ProjectPreviewMode =
  | 'quantum-core'
  | 'double-slit'
  | 'schrodinger'
  | 'cosmic-zoom';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  technologies: string[];
  previewMode: ProjectPreviewMode;
  accentFrom: string;
  accentTo: string;
  /** Replace null with your actual repository or live demo URLs when ready. */
  githubUrl: string | null;
  demoUrl: string | null;
}

export interface JourneyItem {
  id: string;
  phase: string;
  title: string;
  description: string;
  tags: string[];
  accent: string;
}

export const PERSONAL_INFO = {
  name: 'Prathamesh Zarekar',
  shortName: 'PZ',
  location: 'Pune, Maharashtra, India',
  education: {
    degree: 'B.Tech Computer Science Engineering (AR/VR)',
    institution: 'Ajeenkya D.Y. Patil University',
  },
  roles: [
    'Creative Developer',
    'AR/VR Developer',
    'WebXR Developer',
    'Python Developer',
    'Aspiring AI/ML Engineer',
  ],
  heroRoles: [
    'AR/VR Developer',
    'Creative Developer',
    'WebXR Developer',
    'Python Developer',
    'AI/ML Enthusiast',
  ],
  heroSubtitle:
    'Building immersive digital experiences at the intersection of technology, creativity and reality.',
  aboutParagraphs: [
    "I'm a Computer Science Engineering student specializing in AR/VR, passionate about creating immersive experiences and exploring the possibilities of emerging technologies.",
    'I enjoy building interactive 3D environments, WebXR applications, scientific simulations and intelligent software solutions.',
    'My goal is to combine engineering, creativity and innovation to build meaningful technology.',
  ],
  socials: {
    github: 'https://github.com/PrathameshZarekar09',
    /** Add your LinkedIn profile URL here when ready */
    linkedin: null as string | null,
    /** Add your email address here (e.g. "you@example.com") when ready */
    email: null as string | null,
  },
};

export const ABOUT_STATS: StatItem[] = [
  {
    id: 'projects-built',
    label: 'Projects Built',
    value: null,
    placeholder: 'TBD',
    helperText: 'Editable in src/data/portfolio.ts',
  },
  {
    id: 'technologies-explored',
    label: 'Technologies Explored',
    value: null,
    placeholder: 'TBD',
    helperText: 'Editable in src/data/portfolio.ts',
  },
  {
    id: 'areas-of-interest',
    label: 'Areas of Interest',
    value: null,
    placeholder: 'TBD',
    helperText: 'Editable in src/data/portfolio.ts',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    subtitle: 'Core languages for spatial computing, simulations & software',
    accentColor: '#38bdf8',
    skills: [
      {
        name: 'Python',
        description:
          'Scripting, scientific computing, computer vision, and AI/ML exploration.',
        stage: 'Building With',
        accent: '#38bdf8',
      },
      {
        name: 'C++',
        description:
          'Foundational systems programming, memory concepts, and performance-oriented logic.',
        stage: 'Building With',
        accent: '#60a5fa',
      },
      {
        name: 'C#',
        description:
          'Object-oriented scripting for Unity physics simulations and XR interactions.',
        stage: 'Building With',
        accent: '#818cf8',
      },
      {
        name: 'JavaScript',
        description:
          'Interactive browser experiences, WebXR scenes, and dynamic 3D applications.',
        stage: 'Building With',
        accent: '#22d3ee',
      },
      {
        name: 'TypeScript',
        description:
          'Type-safe frontend architecture for scalable React and Three.js interfaces.',
        stage: 'Building With',
        accent: '#38bdf8',
      },
    ],
  },
  {
    id: 'ar-vr-3d',
    title: 'AR/VR & 3D',
    subtitle: 'Spatial engines, WebXR pipelines & 3D asset workflows',
    accentColor: '#a855f7',
    skills: [
      {
        name: 'Unity',
        description:
          'Building interactive 3D worlds, XR labs, and real-time physics simulations.',
        stage: 'Core Focus',
        accent: '#c084fc',
      },
      {
        name: 'Three.js',
        description:
          'Real-time WebGL rendering, custom shaders, lighting, and 3D web experiences.',
        stage: 'Core Focus',
        accent: '#38bdf8',
      },
      {
        name: 'WebXR',
        description:
          'Browser-based VR/AR experiences accessible directly across spatial devices.',
        stage: 'Core Focus',
        accent: '#22d3ee',
      },
      {
        name: 'Blender',
        description:
          '3D modeling, scene composition, and asset preparation for WebGL and Unity.',
        stage: 'Building With',
        accent: '#a855f7',
      },
      {
        name: 'OpenXR',
        description:
          'Cross-platform XR runtime standard for portable VR/AR hardware support.',
        stage: 'Exploring',
        accent: '#818cf8',
      },
      {
        name: 'Meta XR SDK',
        description:
          'Developing spatial interactions and headset experiences for Meta Quest devices.',
        stage: 'Exploring',
        accent: '#60a5fa',
      },
      {
        name: 'XR Interaction Toolkit',
        description:
          'Unity framework for grab, ray, locomotion, and spatial UI interactions.',
        stage: 'Building With',
        accent: '#c084fc',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & MACHINE LEARNING',
    subtitle: 'Intelligent systems, perception & data-driven exploration',
    accentColor: '#22d3ee',
    skills: [
      {
        name: 'Machine Learning',
        description:
          'Learning core algorithms, model training workflows, and intelligent problem solving.',
        stage: 'Exploring',
        accent: '#22d3ee',
      },
      {
        name: 'Computer Vision',
        description:
          'Exploring visual perception, image processing, and spatial understanding.',
        stage: 'Exploring',
        accent: '#38bdf8',
      },
      {
        name: 'OpenCV',
        description:
          'Image manipulation, feature detection, and real-time camera frame experiments.',
        stage: 'Exploring',
        accent: '#818cf8',
      },
      {
        name: 'Python AI Libraries',
        description:
          'Hands-on experimentation with foundational Python data and ML ecosystems.',
        stage: 'Exploring',
        accent: '#a855f7',
      },
    ],
  },
  {
    id: 'web-dev',
    title: 'WEB DEVELOPMENT',
    subtitle: 'Modern interfaces, responsive layouts & fast frontend tooling',
    accentColor: '#60a5fa',
    skills: [
      {
        name: 'HTML',
        description:
          'Semantic, accessible document structure for modern web applications.',
        stage: 'Building With',
        accent: '#38bdf8',
      },
      {
        name: 'CSS',
        description:
          'Responsive layouts, glassmorphism styling, and fluid motion keyframes.',
        stage: 'Building With',
        accent: '#60a5fa',
      },
      {
        name: 'React',
        description:
          'Component-driven UI architecture paired with React Three Fiber for 3D.',
        stage: 'Building With',
        accent: '#22d3ee',
      },
      {
        name: 'Node.js',
        description:
          'JavaScript runtime for tooling, dev servers, and backend fundamentals.',
        stage: 'Exploring',
        accent: '#818cf8',
      },
      {
        name: 'Vite',
        description:
          'Fast modern build tooling and hot module replacement for web projects.',
        stage: 'Building With',
        accent: '#a855f7',
      },
      {
        name: 'Tailwind CSS',
        description:
          'Utility-first styling for consistent, responsive, dark-mode design systems.',
        stage: 'Building With',
        accent: '#38bdf8',
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'quantum-xr-experience',
    title: 'QUANTUM XR EXPERIENCE',
    tagline: 'Immersive WebXR Journey into Quantum Physics',
    description:
      'An immersive WebXR experience that introduces users to the fascinating world of quantum physics.',
    features: [
      "Young's Double-Slit Experiment.",
      "Schrödinger's Cat.",
      'Cosmic Zoom: Universe to Quantum World.',
      'Interactive 3D environments.',
      'Immersive WebXR interactions.',
    ],
    technologies: ['Three.js', 'WebXR', 'JavaScript', 'Blender'],
    previewMode: 'quantum-core',
    accentFrom: '#22d3ee',
    accentTo: '#a855f7',
    githubUrl: null,
    demoUrl: 'https://prathameshzarekar09.github.io/QuantumPhysicXR-Site/',
  },
  {
    id: 'double-slit-virtual-lab',
    title: "YOUNG'S DOUBLE-SLIT EXPERIMENT VIRTUAL LAB",
    tagline: 'Interactive Wave-Particle Duality Simulation',
    description:
      'An interactive scientific simulation designed to demonstrate wave-particle duality and quantum interference.',
    features: [
      'Interactive double-slit apparatus.',
      'Wave interference visualization.',
      'Scientific parameters and controls.',
      'Real-time visual feedback.',
    ],
    technologies: ['Unity', 'C#', 'Physics Simulation', 'XR'],
    previewMode: 'double-slit',
    accentFrom: '#38bdf8',
    accentTo: '#6366f1',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'schrodingers-cat',
    title: "SCHRÖDINGER'S CAT",
    tagline: 'Interactive Quantum Superposition Experience',
    description:
      "An immersive interactive experience demonstrating the famous Schrödinger's Cat thought experiment.",
    features: [
      'Interactive 3D environment.',
      'Quantum state visualization.',
      'Interactive objects.',
      'WebXR compatibility.',
    ],
    technologies: ['Three.js', 'WebXR', 'Blender', 'JavaScript'],
    previewMode: 'schrodinger',
    accentFrom: '#a855f7',
    accentTo: '#ec4899',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'cosmic-zoom',
    title: 'COSMIC ZOOM',
    tagline: 'From Cosmic Scales to the Quantum Realm',
    description:
      'An interactive journey from the vastness of the universe to the quantum world.',
    features: [
      'Immersive scale transitions.',
      'Interactive cosmic objects.',
      'Exploration of microscopic and macroscopic worlds.',
    ],
    technologies: ['Three.js', 'WebXR', 'JavaScript'],
    previewMode: 'cosmic-zoom',
    accentFrom: '#60a5fa',
    accentTo: '#22d3ee',
    githubUrl: null,
    demoUrl: null,
  },
];

export const LEARNING_JOURNEY: JourneyItem[] = [
  {
    id: 'cse-arvr',
    phase: 'Foundation',
    title: 'Computer Science Engineering',
    description:
      'Pursuing B.Tech in Computer Science Engineering (AR/VR) at Ajeenkya D.Y. Patil University, building strong fundamentals in algorithms, software design, and spatial computing.',
    tags: ['B.Tech CSE (AR/VR)', 'Core CS', 'Mathematics'],
    accent: '#38bdf8',
  },
  {
    id: 'arvr-exploration',
    phase: 'Spatial Computing',
    title: 'Exploration of AR/VR Development',
    description:
      'Diving into augmented and virtual reality paradigms—understanding spatial tracking, 3D coordinate systems, immersion principles, and human-centered interaction.',
    tags: ['AR/VR', 'Spatial UX', 'OpenXR'],
    accent: '#22d3ee',
  },
  {
    id: 'unity-xr',
    phase: 'Real-Time Engines',
    title: 'Unity and XR Development',
    description:
      'Building interactive 3D scenes and scientific simulations in Unity using C#, physics engines, and XR Interaction Toolkit.',
    tags: ['Unity', 'C#', 'XR Interaction Toolkit'],
    accent: '#818cf8',
  },
  {
    id: 'webxr-threejs',
    phase: '3D Web',
    title: 'WebXR and Three.js Projects',
    description:
      'Bringing immersive 3D and quantum physics visualizations directly to the browser with Three.js, WebXR, Blender assets, and custom shaders.',
    tags: ['Three.js', 'WebXR', 'Blender'],
    accent: '#a855f7',
  },
  {
    id: 'python-dev',
    phase: 'Software & Scripting',
    title: 'Python Programming',
    description:
      'Developing fluency in Python for problem solving, automation, computer vision experiments, and data-driven software.',
    tags: ['Python', 'Scripting', 'Problem Solving'],
    accent: '#60a5fa',
  },
  {
    id: 'aiml-exploration',
    phase: 'Next Frontier',
    title: 'Exploration of Artificial Intelligence and Machine Learning',
    description:
      'Exploring machine learning foundations, computer vision with OpenCV, and how AI can converge with spatial 3D interfaces.',
    tags: ['Machine Learning', 'Computer Vision', 'OpenCV'],
    accent: '#22d3ee',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'playground', label: 'Playground' },
  { id: 'contact', label: 'Contact' },
] as const;
