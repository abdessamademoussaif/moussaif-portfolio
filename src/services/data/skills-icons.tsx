export type SkillCategory =
  | 'Languages'
  | 'Backend'
  | 'Databases'
  | 'Frontend'
  | 'Tools';

export const skillCategories: SkillCategory[] = [
  'Backend',
  'Databases',
  'Languages',
  'Frontend',
  'Tools',
];

export interface Skill {
  id: number;
  name: string;
  imgSrc: string;
  category: SkillCategory;
  invertOnDark?: boolean;
}

export const skills: Skill[] = [
  { id: 5, name: 'Java', imgSrc: '/skills-icons/java.png', category: 'Languages' },
  {
    id: 3,
    name: 'JavaScript',
    imgSrc: '/skills-icons/javascript-icon.webp',
    category: 'Languages',
  },
  {
    id: 4,
    name: 'TypeScript',
    imgSrc: '/skills-icons/Typescript-icon.png',
    category: 'Languages',
  },
  {
    id: 6,
    name: 'Spring Boot',
    imgSrc: '/skills-icons/spring-boot-icon.png',
    category: 'Backend',
  },
  { id: 7, name: 'Node.js', imgSrc: '/skills-icons/nodejs.png', category: 'Backend' },
  {
    id: 8,
    name: 'Express',
    imgSrc: '/skills-icons/Express.png',
    category: 'Backend',
    invertOnDark: true,
  },
  {
    id: 12,
    name: 'REST APIs',
    imgSrc: '/skills-icons/rest-api-icon.png',
    category: 'Backend',
  },
  { id: 9, name: 'MongoDB', imgSrc: '/skills-icons/MongoDB.png', category: 'Databases' },
  {
    id: 16,
    name: 'PostgreSQL',
    imgSrc: '/skills-icons/PostgresSQL.png',
    category: 'Databases',
  },
  {
    id: 10,
    name: 'Next.js',
    imgSrc: '/skills-icons/nextjs-icon.png',
    category: 'Frontend',
    invertOnDark: true,
  },
  {
    id: 11,
    name: 'Tailwind CSS',
    imgSrc: '/skills-icons/Tailwind-CSS-icon.png',
    category: 'Frontend',
  },
  { id: 1, name: 'HTML', imgSrc: '/skills-icons/html5-icon.png', category: 'Frontend' },
  { id: 2, name: 'CSS', imgSrc: '/skills-icons/css3-icon.png', category: 'Frontend' },
  { id: 13, name: 'Git', imgSrc: '/skills-icons/git-icon.png', category: 'Tools' },
  {
    id: 14,
    name: 'GitHub',
    imgSrc: '/skills-icons/github-icon.png',
    category: 'Tools',
    invertOnDark: true,
  },
  { id: 15, name: 'Docker', imgSrc: '/skills-icons/docker.png', category: 'Tools' },
];
