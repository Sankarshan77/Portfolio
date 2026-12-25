export interface SkillItem {
  name: string;
  slug: string;
  role: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core systems & application languages',
    skills: [
      { name: 'Python', slug: 'python', role: 'AI Systems & Backend' },
      { name: 'Java', slug: 'openjdk', role: 'Enterprise & Microservices' },
      { name: 'C++', slug: 'cplusplus', role: 'Systems & Algorithms' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'APIs, services & runtime engines',
    skills: [
      { name: 'Flask', slug: 'flask', role: 'Lightweight Web Services' },
      { name: 'FastAPI', slug: 'fastapi', role: 'Async Python APIs' },
      { name: 'Spring Boot', slug: 'springboot', role: 'Java Microservices' },
      { name: 'REST APIs', slug: 'openapiinitiative', role: 'Service Contracts' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Interactive interfaces & type safety',
    skills: [
      { name: 'HTML', slug: 'html5', role: 'Semantic Markup' },
      { name: 'CSS', slug: 'css3', role: 'Modern Layout & Motion' },
      { name: 'JavaScript', slug: 'javascript', role: 'Client Logic' },
      { name: 'React', slug: 'react', role: 'Component Architecture' },
      { name: 'TypeScript', slug: 'typescript', role: 'Type-Safe UI' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Caching',
    subtitle: 'Relational, document & vector persistence',
    skills: [
      { name: 'MySQL', slug: 'mysql', role: 'Relational Storage' },
      { name: 'PostgreSQL', slug: 'postgresql', role: 'Production SQL' },
      { name: 'MongoDB', slug: 'mongodb', role: 'Document Store' },
      { name: 'SQLite', slug: 'sqlite', role: 'Embedded Local DB' },
      { name: 'Redis', slug: 'redis', role: 'Atomic In-Memory Cache' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    subtitle: 'Infrastructure as Code & containers',
    skills: [
      { name: 'AWS', slug: 'amazonwebservices', role: 'Cloud Platform' },
      { name: 'Terraform', slug: 'terraform', role: 'Infrastructure as Code' },
      { name: 'Docker', slug: 'docker', role: 'Containerization' },
      { name: 'Amazon ECR', slug: 'amazonecs', role: 'Container Registry' },
      { name: 'AWS EC2', slug: 'amazonec2', role: 'Compute Instances' },
      { name: 'AWS S3', slug: 'amazons3', role: 'Object Storage' },
      { name: 'AWS VPC', slug: 'amazonwebservices', role: 'Network Isolation' },
      { name: 'AWS IAM', slug: 'amazoniam', role: 'Access Governance' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Workflow, ORM & vector tooling',
    skills: [
      { name: 'Git', slug: 'git', role: 'Version Control' },
      { name: 'GitHub', slug: 'github', role: 'Collaboration & CI' },
      { name: 'VS Code', slug: 'visualstudiocode', role: 'Primary IDE' },
      { name: 'NetBeans', slug: 'apachenetbeanside', role: 'Java IDE' },
      { name: 'Linux', slug: 'linux', role: 'Server & Shell' },
      { name: 'SQLAlchemy', slug: 'sqlalchemy', role: 'Python ORM' },
      { name: 'Alembic', slug: 'python', role: 'Schema Migrations' },
      { name: 'ChromaDB', slug: 'databricks', role: 'Vector Retrieval' },
    ],
  },
];
