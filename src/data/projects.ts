export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  featured?: boolean;
  description: string;
  longDescription: string;
  highlights: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: 'agesos' | 'terraform' | 'container' | 'samtagat' | 'guardrails' | 'taskflow';
}

export const projectsData: ProjectItem[] = [
  {
    id: 'agesos',
    number: '01',
    title: 'AgesOS',
    tagline: 'Local-First Desktop Agent Operating System',
    category: 'AI Systems / Developer Infrastructure',
    featured: true,
    description:
      'AgesOS is a local-first desktop Agent Operating System designed to provide an execution environment for autonomous AI agents—focusing on runtime infrastructure rather than simple chat wrappers.',
    longDescription:
      'Unlike conventional chatbot applications, AgesOS provides the foundational runtime layer required to manage, execute, monitor, and maintain autonomous AI agents. Inspired by traditional operating systems, it abstracts scheduling, memory, permissions, checkpointing, and observability into unified runtime services.',
    highlights: [
      'Agent lifecycle management & runtime scheduling',
      'Persistent hierarchical memory with vector retrieval (ChromaDB)',
      'Secure tool execution with permission & policy enforcement',
      'Context window optimization, checkpointing & failure recovery',
      'Debugging, runtime observability & multi-LLM management',
    ],
    stack: [
      'Python',
      'FastAPI',
      'Electron',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'SQLite',
      'SQLAlchemy',
      'ChromaDB',
    ],
    githubUrl: 'https://github.com/RanbeerReddy/AgesOS',
    visualType: 'agesos',
  },
  {
    id: 'terraform-aws',
    number: '02',
    title: 'Terraform AWS Infrastructure Automation',
    tagline: 'Resilient Two-Tier Cloud Architecture as Code',
    category: 'Cloud Computing / DevOps',
    description:
      'An Infrastructure as Code project automating a two-tier AWS architecture using Terraform—replacing manual console configuration with reproducible, declarative modules.',
    longDescription:
      'Defines a complete, version-controlled AWS environment via Terraform HCL. Provisions isolated public and private subnets inside a custom VPC, routes internet traffic through an Internet Gateway, secures compute tiers with granular Security Groups and IAM roles, and manages S3 storage and Terraform state.',
    highlights: [
      'Custom AWS VPC with public and private subnets',
      'Web EC2 & private database EC2 tier separation',
      'Least-privilege IAM roles, policies & Security Groups',
      'S3 resource provisioning & declarative Terraform outputs',
    ],
    stack: ['Terraform', 'AWS', 'EC2', 'VPC', 'IAM', 'S3'],
    githubUrl: 'https://github.com/Sankarshan77/Terraform-AWS-Two-Tier',
    visualType: 'terraform',
  },
  {
    id: 'containerized-flask',
    number: '03',
    title: 'Containerized Flask Application',
    tagline: 'CloudOps Center Pro · Docker & AWS Container Pipeline',
    category: 'Cloud Deployment / Backend Development',
    description:
      'A cloud deployment project containerizing a Python Flask telemetry & diagnostics dashboard with Docker and preparing it for AWS container infrastructure via Amazon ECR.',
    longDescription:
      'Packages a Flask web application with a production Dockerfile and image build workflow for Amazon ECR and AWS container deployment concepts. Includes real-time system telemetry views, interactive architecture mapping, and logging/monitoring workflows.',
    highlights: [
      'Python Flask application & multi-stage Dockerfile setup',
      'Docker image creation & Amazon ECR registry workflow',
      'AWS deployment architecture & GitHub Actions CI/CD concepts',
      'System diagnostics, logging, and health monitoring views',
    ],
    stack: ['Python', 'Flask', 'Docker', 'AWS', 'Amazon ECR'],
    githubUrl: 'https://github.com/Sankarshan77/Deploying-Containerized-App',
    visualType: 'container',
  },
  {
    id: 'api-guardrails',
    number: '04',
    title: 'API Guardrails',
    tagline: 'High-Concurrency Spring Boot & Redis Rate-Guardrail Service',
    category: 'Backend Microservices / Distributed Systems',
    description:
      'A Spring Boot microservice implementing an API gateway for AI/Bot interactions with atomic Redis-backed concurrency guardrails and PostgreSQL persistence.',
    longDescription:
      'Designed to enforce strict per-resource interaction caps under high concurrency without database row-level locking bottlenecks. Uses Redis single-threaded atomic INCR operations with automatic rollback on limit breaches, containerized alongside PostgreSQL and Redis via Docker Compose.',
    highlights: [
      'Thread-safe horizontal cap using atomic Redis INCR & rollback',
      'Java 17+ & Spring Boot REST microservice architecture',
      'PostgreSQL & Redis orchestration via Docker Compose',
      'Concurrency verification suite & Postman collection',
    ],
    stack: ['Java', 'Spring Boot', 'Redis', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/Sankarshan77/api-guardrails',
    visualType: 'guardrails',
  },
  {
    id: 'samtagat',
    number: '05',
    title: 'Samtagat',
    tagline: 'Python & Flask Web Application with MySQL',
    category: 'Web Development / Backend Development',
    description:
      'A Python and Flask-based web application powered by a MySQL relational database for structured backend data management.',
    longDescription:
      'Built with Python and the Flask web framework, integrating MySQL for persistent relational data storage and server-side request handling.',
    highlights: [
      'Flask routing and server-side application logic',
      'MySQL relational database integration',
      'Structured backend data management',
    ],
    stack: ['Python', 'Flask', 'MySQL'],
    visualType: 'samtagat',
  },
  {
    id: 'taskflow',
    number: '06',
    title: 'TaskFlow',
    tagline: 'Full-Stack Task Management with FastAPI & PostgreSQL',
    category: 'Full-Stack / REST API Development',
    description:
      'A full-stack task management application built with Python, FastAPI, and PostgreSQL for persistent CRUD workflows and clean REST API communication.',
    longDescription:
      'Combines a FastAPI REST backend with PostgreSQL persistence and a clean HTML/CSS/JavaScript frontend to create, view, edit, and delete tasks reliably.',
    highlights: [
      'FastAPI REST endpoints with structured request handling',
      'PostgreSQL database persistence & automated DB tests',
      'Responsive HTML, CSS & JavaScript client interface',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Sankarshan77/TaskFlow',
    visualType: 'taskflow',
  },
];
