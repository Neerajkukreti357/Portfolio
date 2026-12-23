export const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/",
    path: "M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.3 1 .1-.7.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z",
  },
  {
    label: "X",
    href: "https://x.com/",
    path: "M18.2 2.3h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3H8l4.7 6.2zm-1.2 17.5h1.8L7 4.2H5.1z",
  },
];

export const stats = [
  { value: 2, suffix: "+", label: "Years Experience" },
  { value: 4, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Passion for Coding" }
];

export const codeLines: { t: string; c: string }[] = [
  { t: "const dev = {", c: "text-violet-300" },
  { t: '  name: "Neeraj Kukreti",', c: "text-foreground" },
  { t: '  role: "Software Developer",', c: "text-foreground" },
  { t: '  stack: [React.js,React Native,Next.js],', c: "text-foreground" },
  { t: '  passion: "problem-solving",', c: "text-cyan-300" },
  { t: "  available: true,", c: "text-emerald-300" },
  { t: "};", c: "text-violet-300" },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  year?: string;
  description: string;
  tags: string[];
  gradient: string;
  pattern: string;
  liveUrl?: string;
  githubUrl?: string;
  img:string
};

export const projects: Project[] = [
  {
    id: 'p1',
    title: 'Kinnora',
    category: 'Streaming Platform',
    description: 'A movie and web series platform with trailer feeds, real-time community chat, multi-audio and subtitle uploads via Mux, and Stripe subscriptions.',
    tags: ['React.js', 'TanStack Query', 'WebSocket', 'Mux', 'Stripe'],
    gradient: 'from-violet-600 via-fuchsia-500 to-cyan-400',
    pattern: 'radial',
    liveUrl: 'https://user.kinoora.com/',
    img:'/img/Screenshot 2026-12-22 at 3.04.50 PM.png'
  },
  {
    id: 'p2',
    title: 'Skill Collab',
    category: 'Social Network',
    description: 'A professional networking platform with a home feed, posts, groups and messaging, Google and Facebook login, and push notifications.',
    tags: ['React.js', 'Redux-Saga', 'Firebase', 'FCM'],
    gradient: 'from-cyan-400 via-sky-500 to-indigo-500',
    pattern: 'rings',
    liveUrl: 'https://app.skillcollab.com/',
    img:'/img/Screenshot 2026-12-22 at 3.22.04 PM.png'

  },
  {
    id: 'p3',
    title: 'Smart DMS',
    category: 'Donation Management',
    description: 'Super admin and organization panels, a donation landing page and a member web app, covering donations, refunds, events and merchandise.',
    tags: ['React.js', 'Stripe'],
    gradient: 'from-emerald-400 via-cyan-400 to-violet-500',
    pattern: 'grid',
    liveUrl: 'https://orglanding.karobari.us/',
    img:'/img/Screenshot 2026-12-22 at 3.09.31 PM.png'
  },
  {
    id: 'p4',
    title: 'Duck',
    category: 'Business Network',
    description: 'A business networking platform to showcase profiles and services, with real-time audio and video calling integrated into chat.',
    tags: ['Real-time Chat', 'Audio Calling', 'Video Calling'],
    gradient: 'from-rose-500 via-violet-600 to-cyan-400',
    pattern: 'waves',
    liveUrl: 'https://user.katmw.com/',
    img:"/img/project-placeholder.svg"
  },
];

export type Skill = {
  name: string;
  icon: string;
};

export const skills: Skill[] = [
  { name: 'HTML5', icon: 'Code' },
  { name: 'CSS3', icon: 'Palette' },
  { name: 'JavaScript', icon: 'Braces' },
  { name: 'React', icon: 'Atom' },
  { name: 'Next.js', icon: 'Triangle' },
  { name: 'React Native', icon: 'Smartphone'},
  { name: 'Tailwind', icon: 'Wind' },
  { name: 'Node.js', icon: 'Hexagon' },
];


export type Skills = {
  name: string;
  icon: string;
  level: number;
};

export const MySkills: Skills[] = [
  { name: 'HTML5', icon: 'Code', level: 95 },
  { name: 'CSS3', icon: 'Palette', level: 93 },
  { name: 'JavaScript', icon: 'Braces', level: 90 },
  { name: 'React', icon: 'Atom', level: 92 },
  { name: 'Next.js', icon: 'Triangle', level: 85 },
  { name: 'React Native', icon: 'Smartphone', level: 80 },
  { name: 'Tailwind', icon: 'Wind', level: 95 },
  { name: 'Node.js', icon: 'Hexagon', level: 78 },
];

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  focus: string;
  highlights: string[];
  tags: string[];
};

export const experiences: Experience[] = [
  {
    id: 'e1',
    role: 'Software Engineer',
    company: 'Deftsoft',
    period: 'Jun-2024 to Jan-2026',
    location: 'Mohali, Punjab – 160062',
    focus: 'Web & Mobile App Development',
    highlights: [
      'Developed web applications using React.js and Next.js',
      'Built mobile applications with React Native, using React Navigation for screen flows',
      'Created responsive, reusable UI components with Tailwind CSS and Ant Design',
    ],
    tags: ['React.js', 'Next.js', 'React Native', 'Tailwind CSS', 'Ant Design', 'React Navigation'],
  },
  {
    id: 'e2',
    role: 'Front-End Developer',
    company: 'Unify Tech Solution',
    period: 'Feb-2026 to Aug-2026',
    location: 'Mohali, Punjab – 160062',
    focus: 'AI Chatbot Integration & Next.js Development',
    highlights: [
      'Integrated an AI chatbot into a Next.js application',
      'Built the user interface with reusable shadcn/ui components',
      'Managed API data fetching and caching with TanStack Query',
    ],
    tags: ['Next.js', 'React Native','shadcn/ui', 'TanStack Query', 'AI Chatbot'],
  },
];
