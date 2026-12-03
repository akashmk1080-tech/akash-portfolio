export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  value: string;
  url: string;
  icon: 'logo-github' | 'logo-linkedin' | 'mail-outline';
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'code-slash-outline' | 'layers-outline' | 'hardware-chip-outline' | 'server-outline';
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  icon: 'bulb-outline' | 'sparkles-outline' | 'analytics-outline' | 'cube-outline';
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  detail: string;
  icon: 'school-outline' | 'ribbon-outline';
}

export const PROFILE = {
  name: 'Akash MK',
  initials: 'AM',
  headline: 'B.E. in Artificial Intelligence & Machine Learning Student | Software & Agentic AI Developer',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Open to SWE & AI Internships',
  email: 'akashmk1080@gmail.com',
  githubUrl: 'https://github.com/akashmk1080-tech',
  linkedinUrl: 'https://www.linkedin.com/in/akash-mk1080',
  aboutParagraphs: [
    'I am a 3rd-semester B.E. student in Artificial Intelligence and Machine Learning at K.S. Institute of Technology (KSIT), Bengaluru, focused on engineering intelligent, reliable software from the ground up.',
    'My work sits at the intersection of Agentic AI systems, full-stack mobile and web applications, and applied machine learning. Whether designing multi-step AI workflows, shipping cross-platform React Native & Expo experiences, or building vectorized ML engines, I care deeply about clean architecture, real-world impact, and scalable execution.',
  ],
  highlights: [
    { label: 'Focus', value: 'Agentic AI & Full-Stack' },
    { label: 'Core Stack', value: 'React Native · Expo · Python' },
    { label: 'Location', value: 'Bengaluru, India' },
  ],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/akashmk1080-tech',
    url: PROFILE.githubUrl,
    icon: 'logo-github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/akash-mk1080',
    url: PROFILE.linkedinUrl,
    icon: 'logo-linkedin',
  },
  {
    id: 'email',
    label: 'Email',
    value: PROFILE.email,
    url: `mailto:${PROFILE.email}`,
    icon: 'mail-outline',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    icon: 'code-slash-outline',
    items: ['Python', 'C', 'Java', 'JavaScript / TypeScript'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Mobile / Web',
    icon: 'layers-outline',
    items: ['React Native', 'Expo', 'React', 'HTML / CSS'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    icon: 'hardware-chip-outline',
    items: ['Agentic AI', 'Gemini Vision API', 'Machine Learning', 'NumPy'],
  },
  {
    id: 'backend-tools',
    title: 'Backend, Auth & Tools',
    icon: 'server-outline',
    items: ['Supabase', 'Firebase', 'Clerk', 'Git', 'GitHub', 'Netlify'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'namma-belaku',
    title: 'Namma Belaku',
    category: 'Civic-Tech AI App',
    description:
      'A mobile application enabling Bengaluru citizens to report damaged streetlights with live GPS coordinates and automated visual triage, routing verified issues to BBMP/BESCOM authorities.',
    tech: ['React Native', 'Expo', 'Supabase', 'Clerk', 'Gemini Vision API'],
    icon: 'bulb-outline',
    highlights: ['Live GPS tagging', 'AI damage verification', 'Civic authority routing'],
    liveUrl: 'https://nammabelaku.netlify.app/',
    repoUrl: 'https://github.com/akashmk1080-tech/namma_belaku',
  },
  {
    id: 'sky-assistant',
    title: 'Sky',
    category: 'Agentic AI Assistant',
    description:
      'A personalized agentic AI assistant engineered with automation workflows for daily task management, adaptive study schedules, and smart contextual summaries.',
    tech: ['React Native', 'Expo', 'Supabase', 'Agentic AI', 'Automation'],
    icon: 'sparkles-outline',
    highlights: ['Autonomous workflows', 'Study scheduling', 'Smart summaries'],
  },
  {
    id: 'repeat-demand',
    title: 'Repeat Demand & Customer Value Engine',
    category: 'Machine Learning Systems',
    description:
      'A machine learning pipeline utilizing causal transaction deduplication, engineered inter-purchase interval features, and vectorized NumPy gradient-boosted decision trees.',
    tech: ['Python', 'NumPy', 'Machine Learning', 'GBDT'],
    icon: 'analytics-outline',
    highlights: ['Causal deduplication', 'Interval feature engineering', 'Vectorized NumPy GBDT'],
  },
  {
    id: 'namma-store',
    title: 'NammaStore',
    category: 'Mobile Inventory App',
    description:
      'A responsive React Native inventory management mobile application supporting real-time stock tracking, inline item editing, and instant low-stock filtering.',
    tech: ['React Native', 'Expo', 'TypeScript', 'Mobile UI'],
    icon: 'cube-outline',
    highlights: ['Real-time stock tracking', 'Quick item editing', 'Low-stock alerts'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'ksit-be',
    degree: 'B.E. in Artificial Intelligence and Machine Learning',
    institution: 'K.S. Institute of Technology (VTU), Bengaluru',
    period: 'Currently in 3rd Semester',
    detail: 'Core focus on AI/ML foundations, data structures, algorithms, and software engineering.',
    icon: 'school-outline',
  },
  {
    id: 'puc',
    degree: 'Pre-University (2nd PUC)',
    institution: 'Karnataka State Board',
    period: 'Completed · 85.67%',
    detail: 'Strong foundation in Mathematics, Physics, and Computer Science.',
    icon: 'ribbon-outline',
  },
];
