export interface ExperiencePhase {
  phase: string;
  title: string;
  topics: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  mode: string;
  summary: string;
  phases: ExperiencePhase[];
}

export interface CertificationItem {
  id: string;
  title: string;
  category: string;
  description: string;
}

export const personalData = {
  name: 'Sankarshan Mule',
  initials: 'SM',
  headline: 'Building intelligent systems. Engineering what comes next.',
  subHeadline:
    'Aspiring software developer focused on backend engineering, cloud infrastructure, and autonomous AI agent architectures.',
  roles: [
    'Software Developer',
    'Backend Developer',
    'Python & Java Developer',
    'AI & Agent Systems Enthusiast',
    'AWS Cloud & DevOps Enthusiast',
  ],
  location: 'Pune, Maharashtra, India',
  shortLocation: 'Pune, India',
  phone: '+91 7083620557',
  // Configure your email address here when ready (e.g. 'you@example.com')
  email: 'sanku.mule@gmail.com',
  // Configure a Formspree / Web3Forms / custom endpoint here to enable direct form submission
  contactFormEndpoint: '' as string,
  // Configure a path to a resume PDF in /public (e.g. '/resume.pdf') when available
  resumeUrl: '' as string,
  // Set configured: true and update label when you want to display an availability badge
  availability: {
    configured: false,
    label: 'Open to opportunities',
    neutralLabel: 'Pune, IN · B.Tech CS ’27',
  },
  github: 'https://github.com/Sankarshan77',
  linkedin: 'https://www.linkedin.com/in/sankarshan-mule/',
  education: {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science',
    year: '2027',
  },
  about: {
    paragraphs: [
      "I'm a software developer passionate about building practical software, scalable backend systems, and intelligent applications. I enjoy working across backend engineering, cloud infrastructure, and AI-powered systems—turning complex problems into useful, well-engineered solutions.",
      'I believe in learning by building, experimenting with emerging technologies, and continuously improving the way software is designed and developed.',
    ],
    focusAreas: [
      'Backend Engineering',
      'Python Development',
      'Java Development',
      'REST API Development',
      'AI Agent Systems',
      'Cloud Computing',
      'AWS & DevOps',
      'Software Architecture',
    ],
  },
  experience: [
    {
      id: 'persevex-internship',
      company: 'Persevex',
      role: 'AWS Cloud / DevOps Intern',
      duration: '10 June 2026 – 24 September 2026',
      mode: 'Remote',
      summary:
        'Completed a 16-week hands-on internship focused on AWS cloud computing, Infrastructure as Code, containerization, and cloud deployment workflows.',
      phases: [
        {
          phase: 'Phase 01',
          title: 'AWS Cloud Fundamentals',
          topics: [
            'Cloud computing concepts & AWS global infrastructure',
            'EC2, S3, VPC, IAM, and Security Groups',
            'AWS CLI & cloud resource management',
          ],
        },
        {
          phase: 'Phase 02',
          title: 'Terraform Infrastructure as Code',
          topics: [
            'Automated AWS infrastructure provisioning',
            'VPC & subnet network configuration',
            'EC2 instances, IAM policies/roles, and S3 resources',
          ],
        },
        {
          phase: 'Phase 03',
          title: 'Containerized Flask Deployment',
          topics: [
            'Flask application development & Dockerization',
            'Docker image creation & Amazon ECR integration',
            'AWS deployment concepts, logging, and monitoring',
          ],
        },
      ],
    },
  ] satisfies ExperienceItem[],
  certifications: [
    {
      id: 'java-programmer',
      title: 'Certified Java Programmer',
      category: 'Programming & OOP',
      description:
        'Core Java language proficiency, object-oriented design, concurrency fundamentals, and backend application development.',
    },
    {
      id: 'python-everybody',
      title: 'Python for Everybody Specialization',
      category: 'Python & Data',
      description:
        'Python programming fundamentals, data structures, web data access, and database-backed application workflows.',
    },
  ] satisfies CertificationItem[],
};
