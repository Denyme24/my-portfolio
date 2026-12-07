export const profile = {
  name: 'Naman',
  /** Full name, for the resume and search-engine data only. */
  fullName: 'Naman Raj',
  role: 'Backend & Infrastructure Engineer',
  headline: 'Backend & infrastructure engineer.',
  email: 'rajnaman488@gmail.com',
  location: 'Bengaluru, India',
  links: {
    github: 'https://github.com/Denyme24',
    linkedin: 'https://www.linkedin.com/in/namanraj24/',
    devto: 'https://dev.to/denyme24',
    resumePdf: '/naman_resume.pdf',
    contributions:
      'https://gist.github.com/Denyme24/afb03e13b4297235268958f99b499040',
  },
  education: {
    school: 'Dayananda Sagar College of Engineering',
    degree: 'B.E., Information Science and Engineering',
    detail: '9.0 CGPA',
    period: 'Oct 2023 – Present',
    location: 'Bengaluru, India',
  },
  skills: [
    {
      group: 'Languages',
      items: ['Go', 'Python', 'TypeScript', 'JavaScript', 'Bash'],
    },
    {
      group: 'Cloud & DevOps',
      items: [
        'Kubernetes',
        'Docker',
        'Terraform',
        'Istio',
        'GitHub Actions',
        'Prometheus',
        'Grafana',
        'Jaeger',
        'AWS',
        'GCP',
      ],
    },
    {
      group: 'Backend',
      items: ['FastAPI', 'Fiber', 'Express.js', 'LangChain', 'MCP'],
    },
    {
      group: 'Data',
      items: ['PostgreSQL', 'MongoDB', 'Redis', 'ChromaDB', 'Prisma'],
    },
    { group: 'Frontend', items: ['React', 'Next.js'] },
  ],
} as const;
