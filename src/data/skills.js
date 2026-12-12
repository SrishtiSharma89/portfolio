import {
  SiC,
  SiCss,
  SiDjango,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLucide,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSharp,
  SiSpringboot,
  SiSqlite,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Layers,
  MonitorSmartphone,
  ShieldCheck,
  Workflow,
} from 'lucide-react'

export const skillGroups = [
  {
    title: 'Programming Languages',
    description: 'Core languages I use for coursework, problem-solving, and applications.',
    skills: [
      { name: 'Python', icon: SiPython, color: '#4B8BBE' },
      { name: 'Java', icon: SiOpenjdk, color: '#F89820' },
      { name: 'C', icon: SiC, color: '#659AD2' },
      { name: 'C#', icon: SiSharp, color: '#9B4F96' },
      { name: 'JavaScript', icon: SiJavascript, color: '#E7B416' },
    ],
  },
  {
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces with a component-first mindset.',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#3B82F6' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
    ],
  },
  {
    title: 'Backend Development',
    description: 'Designing APIs, authentication flows, and server-side application logic.',
    skills: [
      { name: 'Django', icon: SiDjango, color: '#44B78B' },
      { name: 'Django REST Framework', icon: Layers, color: '#A78BFA' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express.js', icon: SiExpress, color: '#94A3B8' },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
    ],
  },
  {
    title: 'Databases',
    description: 'Working with relational and document databases across projects.',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'SQLite', icon: SiSqlite, color: '#7AA7C7' },
    ],
  },
  {
    title: 'Libraries & Tools',
    description: 'The tooling I reach for to build, version, and ship projects.',
    skills: [
      { name: 'Recharts', icon: ChartNoAxesCombined, color: '#7C3AED' },
      { name: 'Lucide React', icon: SiLucide, color: '#F56565' },
      { name: 'Vite', icon: SiVite, color: '#A855F7' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#94A3B8' },
    ],
  },
  {
    title: 'Other Skills',
    description: 'Supporting capabilities that shape how I approach development work.',
    skills: [
      { name: 'Data Science', icon: BrainCircuit, color: '#F472B6' },
      { name: 'REST API Integration', icon: Workflow, color: '#38BDF8' },
      { name: 'Responsive Web Design', icon: MonitorSmartphone, color: '#34D399' },
      { name: 'Authentication', icon: ShieldCheck, color: '#FBBF24' },
    ],
  },
]
