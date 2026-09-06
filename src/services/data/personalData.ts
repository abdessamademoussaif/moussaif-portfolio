export const personalData = {
  firstName: 'Abdessamade',
  lastName: 'Moussaif',
  role: 'Backend Developer',
  phone: '+212698051140',
  email: 'abdessamademoussaif@gmail.com',
  address: 'Tata, Morocco',
  birthYear: 2005,
  available: true,
  cvViewUrl:
    'https://drive.google.com/file/d/1wLdgztOVqAtVIC4YG-MW0UMCBgZnLC_U/view?usp=sharing',
  cvDownloadUrl:
    'https://drive.usercontent.google.com/u/0/uc?id=1wLdgztOVqAtVIC4YG-MW0UMCBgZnLC_U&export=download',
  githubUrl: 'https://github.com/abdessamademoussaif',
};

export const socialLinks = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/abdessamademoussaif',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abdessamade-moussaif-859079350',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/abdessamade.moussaif',
  },
] as const;

export const experiences = [
  {
    date: 'Jul 2025 — Present',
    company: 'Freelance',
    type: 'Remote',
    title: 'Backend Developer',
    description:
      'Designing and shipping REST APIs, authentication flows and database schemas for client projects. Deploying production services and keeping them fast, secure and maintainable.',
    tags: ['Node.js', 'Express', 'Spring Boot', 'MongoDB', 'PostgreSQL'],
  },
  {
    date: 'May 2025 — Jun 2025',
    company: '9Shen',
    type: 'Internship',
    title: 'Full-Stack Developer Intern',
    description:
      'Built and integrated backend features with a React front end, collaborated in code reviews and delivered a real-world project deployed online.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST'],
  },
];
