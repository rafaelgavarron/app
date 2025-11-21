// Mock data for Rafael's DevOps Portfolio

export const personalInfo = {
  name: "Rafael Camelo Gavarron",
  title: "DevOps Engineer",
  tagline: "Building scalable infrastructure and automating deployment pipelines",
  bio: "Passionate DevOps Engineer specializing in containerization, CI/CD automation, and cloud infrastructure. I focus on creating efficient, scalable solutions that bridge the gap between development and operations, enabling teams to deliver software faster and more reliably.",
  email: "rafael.gavarron@gmail.com",
  github: "https://github.com/rafaelgavarron",
  linkedin: "https://www.linkedin.com/in/rafael-gavarron/",
  location: "Brazil"
};

export const skills = [
  {
    category: "Containerization",
    technologies: [
      { name: "Docker", level: "Advanced", icon: "container" },
      { name: "Docker Compose", level: "Advanced", icon: "layers" },
      { name: "Kubernetes", level: "Intermediate", icon: "box" }
    ]
  },
  {
    category: "CI/CD",
    technologies: [
      { name: "GitHub Actions", level: "Advanced", icon: "workflow" },
      { name: "Git", level: "Advanced", icon: "git-branch" }
    ]
  },
  {
    category: "Deployment",
    technologies: [
      { name: "Vercel", level: "Intermediate", icon: "zap" }
    ]
  },
  {
    category: "Tools & Practices",
    technologies: [
      { name: "Infrastructure as Code", level: "Intermediate", icon: "code" },
      { name: "Monitoring & Logging", level: "Intermediate", icon: "activity" },
      { name: "Cloud Platforms", level: "Intermediate", icon: "cloud" }
    ]
  }
];

export const projects = [
  {
    id: 1,
    title: "Central CI/CD Workflows Repository",
    description: "A centralized repository of reusable GitHub Actions workflows designed to standardize and streamline CI/CD processes across multiple projects. This solution promotes consistency, reduces duplication, and accelerates development cycles.",
    technologies: ["GitHub Actions", "Docker", "YAML", "CI/CD"],
    highlights: [
      "Reusable workflow templates for common deployment scenarios",
      "Standardized build and test pipelines",
      "Automated deployment strategies",
      "Version-controlled CI/CD configurations"
    ],
    github: "https://github.com/euclari/workflows.git",
    status: "Active"
  }
];

export const experience = [
  {
    role: "DevOps Engineer",
    period: "Current",
    responsibilities: [
      "Designing and implementing CI/CD pipelines",
      "Managing containerized applications with Docker and Kubernetes",
      "Automating infrastructure deployment and configuration",
      "Optimizing cloud resource utilization"
    ]
  }
];