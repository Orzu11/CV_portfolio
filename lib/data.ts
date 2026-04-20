export const SITE = {
  name: "Orzumurod Suyunboyev",
  role: "Frontend Developer",
  email: "suyunboyevorzumurod@gmail.com",
  phone: "+998950011651",
  github: "https://github.com/Orzu11",
  telegram: "https://t.me/FrontedFullstack_Developer",
  instagram: "https://instagram.com/suyunboyev_orzumurod",
  linkedin: "https://linkedin.com/in/orzumurod-suyunboyev",
  location: "Tashkent, Uzbekistan",
} as const;

export const ROLES = [
  "Frontend Developer",
  "React Specialist",
  "Next.js Engineer",
  "UI Architect",
];

export const SKILLS = [
  { group: "Core", items: ["React.js", "Next.js", "TypeScript", "JavaScript"] },
  { group: "Styling", items: ["Tailwind CSS", "CSS3", "HTML5", "Figma → Code"] },
  { group: "State & API", items: ["Zustand", "Redux", "REST API"] },
  { group: "Tooling", items: ["Git & GitHub", "Figma", "Vue.js"] },
];

export const ALL_SKILL_NAMES = [
  "React.js","Next.js","TypeScript","Tailwind CSS","Zustand",
  "Redux","REST API","Vue.js","Git","Figma","HTML5","CSS3","JavaScript",
];

export const PROJECTS = [
  {
    id: "01",
    year: "2024",
    tag: "Exam Platform",
    title: "Imtihon Vazifasi",
    desc: "Multilingual exam task platform with modern architecture, i18n support and responsive UI optimised for every device.",
    tech: ["React", "TypeScript", "i18n", "Tailwind"],
    url: "https://imtihon-vazifasi-delta.vercel.app/uz",
    github: "https://github.com/Orzu11",
  },
  {
    id: "02",
    year: "2024",
    tag: "Q&A Platform",
    title: "Savol-Javoblar",
    desc: "Interactive question-answer platform built around exam preparation. Clean UX with fast performance.",
    tech: ["React", "REST API", "Responsive UI"],
    url: "https://savol-javoblar-imtihon-yuzasidan.vercel.app/",
    github: "https://github.com/Orzu11",
  },
  {
    id: "03",
    year: "2024",
    tag: "Game / Fun",
    title: "Ajdarho Project",
    desc: "Creative interactive project — a dragon-themed experience showcasing animation and game-like interactions.",
    tech: ["React", "CSS Animations", "JavaScript"],
    url: "https://ajdarho-project.vercel.app/",
    github: "https://github.com/Orzu11",
  },
  {
    id: "04",
    year: "2024",
    tag: "Practice",
    title: "Dars-3 Project",
    desc: "A practice project demonstrating clean component architecture and modern styling techniques.",
    tech: ["React", "Tailwind CSS", "TypeScript"],
    url: "https://dars-3-six.vercel.app/",
    github: "https://github.com/Orzu11",
  },
];

export const SOCIALS = [
  { label: "Telegram",  icon: "tg",  href: SITE.telegram,   color: "#29B6F6" },
  { label: "GitHub",    icon: "gh",  href: SITE.github,      color: "#E8E0D0" },
  { label: "Instagram", icon: "ig",  href: SITE.instagram,   color: "#E1306C" },
  { label: "LinkedIn",  icon: "li",  href: SITE.linkedin,    color: "#0A66C2" },
];

export const STATS = [
  { value: "4+", label: "Projects live" },
  { value: "5+", label: "Technologies" },
  { value: "2025", label: "Najot Ta'lim" },
  { value: "∞",   label: "Drive to learn" },
];

export const LANGUAGES = [
  { name: "Uzbek",   level: "Native",   pct: 100 },
  { name: "Russian", level: "Native",   pct: 100 },
  { name: "English", level: "Basic",    pct: 40  },
  { name: "Korean",  level: "Beginner", pct: 15  },
];
