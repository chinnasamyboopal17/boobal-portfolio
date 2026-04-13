export const personalInfo = {
  name: "Chinnasamy Boobal",
  roles: ["SRE Engineer", "DevOps Engineer", "Cloud Infrastructure", "Reliability Advocate"],
  tagline: "Available for opportunities",
  location: "Bengaluru, India",
  email: "chinnasamyboopal17@gmail.com",
  phone: "+91-9514429530",
  linkedin: "https://linkedin.com/in/chinnasamy-boopal-0740871a4",
  github: "https://github.com",
  summary:
    "4.5+ years keeping FinTech systems alive, fast, and observable. I own production reliability end-to-end — from Terraform-provisioned infra to P1 incident response and post-mortems.",
  resumeUrl: "/Chinnasamy_Boobal.pdf",
};

export const stats = [
  { value: "99.9%", label: "Uptime SLO" },
  { value: "40%", label: "Fewer Escalations" },
  { value: "30%", label: "DB Perf Gain" },
  { value: "4.5+", label: "Years Exp" },
];

export const skills = [
  {
    category: "Cloud & IaC",
    name: "AWS Infrastructure",
    color: "blue",
    tags: ["EC2", "RDS", "VPC", "S3", "IAM", "Terraform", "Ansible"],
  },
  {
    category: "CI/CD & Containers",
    name: "DevOps Pipelines",
    color: "blue",
    tags: ["Jenkins", "GitHub Actions", "Docker", "Kubernetes", "Git"],
  },
  {
    category: "Monitoring & SRE",
    name: "Observability",
    color: "green",
    tags: ["Site24x7", "Autosys/HWA", "SLO/SLI", "Log Monitoring", "RCA", "Dashboarding"],
  },
  {
    category: "ITSM & Process",
    name: "Incident Management",
    color: "green",
    tags: ["ServiceNow", "ITIL", "P1/P2 Response", "DR Readiness", "Runbooks"],
  },
  {
    category: "Databases",
    name: "SQL & Performance",
    color: "amber",
    tags: ["MySQL", "PostgreSQL", "YugabyteDB", "Query Optimization", "Performance Tuning"],
  },
  {
    category: "Development",
    name: "Backend & Scripting",
    color: "amber",
    tags: ["Java Spring Boot", "Shell Scripting", "REST APIs", "Postman"],
  },
];

export const experience = [
  {
    id: 1,
    date: "Dec 2023 — Present",
    company: "Trustt",
    companyType: "FinTech Product Company",
    location: "Bengaluru",
    role: "Senior Technical Support Engineer II",
    subtitle: "Cloud & Application Support",
    current: true,
    bullets: [
      "Own P1/P2 incident response end-to-end — detection, resolution, and post-incident RCA — maintaining 99.9% system uptime.",
      "Reduced alert escalations by 40% by automating EOD–BOD health checks and building proactive log monitoring workflows.",
      "Contribute to Infrastructure-as-Code (Terraform) for environment provisioning, improving consistency and reducing manual errors.",
      "Support CI/CD pipelines (Jenkins) for automated deployments, reducing deployment risk and rollback time.",
      "Monitor and manage batch workloads via Autosys and HWA; improved alerting to reduce mean time to detect (MTTD).",
      "Define and track SLO/SLI metrics to measure service reliability and communicate operational health to stakeholders.",
      "Maintain runbooks and participate in disaster recovery validation activities.",
    ],
  },
  {
    id: 2,
    date: "Aug 2021 — Dec 2023",
    company: "Nexmoo Solutions (India) Pvt Ltd",
    companyType: "",
    location: "Chennai",
    role: "Associate Software Engineer",
    subtitle: "",
    current: false,
    bullets: [
      "Developed and maintained RESTful APIs using Java Spring Boot for internal applications.",
      "Optimized PostgreSQL & MySQL queries, improving database performance by 30% and reducing query latency.",
      "Built dashboards and reports using JasperSoft Studio to support business reporting needs.",
      "Performed thorough API testing using Postman; managed code versioning using Git and GitHub.",
    ],
  },
];

export const achievements = [
  {
    icon: "📉",
    value: "40%",
    color: "blue",
    description: "Reduction in production escalations via automated health checks & log monitoring",
  },
  {
    icon: "⚡",
    value: "30%",
    color: "green",
    description: "DB query performance improvement through targeted SQL optimization",
  },
  {
    icon: "🚀",
    value: "Zero",
    color: "amber",
    description: "Downtime deployments supported for FinTech production using CI/CD best practices",
  },
  {
    icon: "✅",
    value: "99.9%",
    color: "blue",
    description: "Uptime SLO consistently maintained across critical financial services infrastructure",
  },
];

export const projects = [
  {
    title: "Automated Health Check System",
    description:
      "Built EOD–BOD automated health check workflows reducing alert escalations by 40% across critical FinTech infrastructure. Integrated log monitoring and alerting pipelines.",
    tags: ["Shell Scripting", "Autosys", "Site24x7", "Linux"],
    color: "blue",
    impact: "40% fewer escalations",
  },
  {
    title: "Terraform IaC Environment Provisioning",
    description:
      "Contributed to Infrastructure-as-Code using Terraform for environment provisioning, improving consistency and reducing manual configuration errors across cloud environments.",
    tags: ["Terraform", "AWS", "EC2", "VPC", "S3"],
    color: "green",
    impact: "Zero manual config errors",
  },
  {
    title: "SQL Performance Optimization Suite",
    description:
      "Optimized PostgreSQL & MySQL query execution plans for mission-critical FinTech workloads, achieving 30% performance improvement and reduced latency.",
    tags: ["PostgreSQL", "MySQL", "YugabyteDB", "Query Plans"],
    color: "amber",
    impact: "30% perf improvement",
  },
  {
    title: "SLO/SLI Observability Dashboard",
    description:
      "Defined and tracked SLO/SLI metrics to measure service reliability, building dashboards to communicate operational health to engineering and business stakeholders.",
    tags: ["Site24x7", "SLO/SLI", "Dashboarding", "ITSM"],
    color: "blue",
    impact: "99.9% uptime tracked",
  },
];

export const education = {
  degree: "B.E. — Computer Science & Engineering",
  year: "Graduated 2021",
  college: "M. Kumarasamy College of Engineering",
};
