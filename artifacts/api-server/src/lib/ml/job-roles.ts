/**
 * Predefined job roles dataset with required and nice-to-have skills.
 * Used for skill gap analysis and matching.
 */

export interface JobRole {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  niceToHaveSkills: string[];
}

export const JOB_ROLES: JobRole[] = [
  {
    id: "software-engineer",
    title: "Software Engineer",
    description: "Designs, develops, and maintains software applications and systems.",
    requiredSkills: [
      "JavaScript", "TypeScript", "Python", "Java", "Data Structures", "Algorithms",
      "Git", "REST APIs", "SQL", "Problem Solving", "Object-Oriented Programming",
      "Unit Testing", "Code Review", "Agile", "Linux"
    ],
    niceToHaveSkills: [
      "Docker", "Kubernetes", "React", "Node.js", "AWS", "CI/CD",
      "Microservices", "GraphQL", "Redis", "MongoDB", "System Design"
    ]
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    description: "Collects, processes, and analyzes data to help organizations make informed decisions.",
    requiredSkills: [
      "SQL", "Excel", "Python", "Statistics", "Data Visualization",
      "Power BI", "Tableau", "Data Cleaning", "Critical Thinking",
      "Communication", "Business Intelligence", "Pandas", "NumPy"
    ],
    niceToHaveSkills: [
      "R", "Machine Learning", "Big Data", "Spark", "Hadoop",
      "Google Analytics", "A/B Testing", "ETL", "Data Warehousing", "Looker"
    ]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    description: "Applies advanced analytics, machine learning, and statistical techniques to extract insights from data.",
    requiredSkills: [
      "Python", "Machine Learning", "Statistics", "Deep Learning", "SQL",
      "Pandas", "NumPy", "Scikit-learn", "TensorFlow", "Data Visualization",
      "Feature Engineering", "Model Evaluation", "Research", "Mathematics"
    ],
    niceToHaveSkills: [
      "PyTorch", "NLP", "Computer Vision", "Spark", "AWS", "MLflow",
      "Docker", "A/B Testing", "Bayesian Statistics", "Reinforcement Learning"
    ]
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer",
    description: "Builds user interfaces and web application frontends.",
    requiredSkills: [
      "HTML", "CSS", "JavaScript", "React", "TypeScript", "Responsive Design",
      "Git", "REST APIs", "Browser Debugging", "Accessibility", "Performance Optimization",
      "Tailwind CSS", "Component Architecture"
    ],
    niceToHaveSkills: [
      "Vue.js", "Angular", "Next.js", "GraphQL", "Webpack", "Vite",
      "Storybook", "Testing Library", "Animations", "WebSockets", "PWA"
    ]
  },
  {
    id: "backend-developer",
    title: "Backend Developer",
    description: "Develops server-side logic, APIs, and database architecture.",
    requiredSkills: [
      "Node.js", "Python", "Java", "Go", "REST APIs", "SQL", "Database Design",
      "Authentication", "Git", "Linux", "Microservices", "API Design",
      "Error Handling", "Security", "Performance"
    ],
    niceToHaveSkills: [
      "Docker", "Kubernetes", "Redis", "MongoDB", "AWS", "GraphQL",
      "Message Queues", "gRPC", "CI/CD", "Caching", "System Design"
    ]
  },
  {
    id: "devops-engineer",
    title: "DevOps Engineer",
    description: "Bridges development and operations to enable continuous delivery of software.",
    requiredSkills: [
      "Linux", "Docker", "Kubernetes", "CI/CD", "AWS", "Git", "Bash Scripting",
      "Terraform", "Monitoring", "Logging", "Networking", "Security",
      "Ansible", "Jenkins", "Python"
    ],
    niceToHaveSkills: [
      "GCP", "Azure", "Helm", "Prometheus", "Grafana", "ELK Stack",
      "Service Mesh", "ArgoCD", "Vault", "Cost Optimization"
    ]
  },
  {
    id: "ml-engineer",
    title: "Machine Learning Engineer",
    description: "Builds and deploys machine learning systems and pipelines at scale.",
    requiredSkills: [
      "Python", "Machine Learning", "Deep Learning", "TensorFlow", "PyTorch",
      "Scikit-learn", "MLOps", "Docker", "REST APIs", "SQL", "Data Pipelines",
      "Model Deployment", "Git", "Statistics", "Mathematics"
    ],
    niceToHaveSkills: [
      "Kubernetes", "Spark", "Kafka", "AWS SageMaker", "MLflow", "Kubeflow",
      "ONNX", "Feature Stores", "Data Version Control", "A/B Testing"
    ]
  },
  {
    id: "product-manager",
    title: "Product Manager",
    description: "Defines product vision, strategy, and roadmap while working cross-functionally.",
    requiredSkills: [
      "Product Strategy", "User Research", "Roadmapping", "Agile", "JIRA",
      "Data Analysis", "Stakeholder Management", "Communication", "Leadership",
      "SQL", "A/B Testing", "Market Research", "Prioritization", "Problem Solving"
    ],
    niceToHaveSkills: [
      "Technical Background", "Python", "Figma", "OKRs", "Go-to-Market Strategy",
      "Pricing Strategy", "Competitive Analysis", "KPI Setting"
    ]
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    description: "Creates intuitive user experiences and interfaces for digital products.",
    requiredSkills: [
      "Figma", "User Research", "Wireframing", "Prototyping", "Design Systems",
      "Usability Testing", "Information Architecture", "Typography", "Color Theory",
      "Accessibility", "Responsive Design", "Communication", "Sketch"
    ],
    niceToHaveSkills: [
      "HTML", "CSS", "Motion Design", "Adobe Creative Suite", "User Testing",
      "Design Thinking", "A/B Testing", "Brand Design", "Illustration"
    ]
  },
  {
    id: "cybersecurity-analyst",
    title: "Cybersecurity Analyst",
    description: "Protects organizational systems and data from security threats.",
    requiredSkills: [
      "Network Security", "Penetration Testing", "SIEM", "Vulnerability Assessment",
      "Linux", "Python", "Firewalls", "Incident Response", "Risk Assessment",
      "Compliance", "Malware Analysis", "Cryptography", "Cloud Security"
    ],
    niceToHaveSkills: [
      "CEH", "CISSP", "OSCP", "Threat Intelligence", "Digital Forensics",
      "Zero Trust", "SOC Operations", "Bug Bounty", "Red Teaming"
    ]
  }
];

/**
 * Get a job role by ID
 */
export function getJobRoleById(id: string): JobRole | undefined {
  return JOB_ROLES.find(role => role.id === id);
}

/**
 * Get job role by title (case-insensitive)
 */
export function getJobRoleByTitle(title: string): JobRole | undefined {
  return JOB_ROLES.find(role => role.title.toLowerCase() === title.toLowerCase());
}
