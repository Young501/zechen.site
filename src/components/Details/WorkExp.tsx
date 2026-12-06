import CardCarousel, { type DetailCard } from "./CardCarousel";

const experiences: DetailCard[] = [
  {
    title: "Full-Stack Developer",
    period: "Feb 2025 - Jul 2026",
    organization: "Shanghai Fanci Enterprise Management Consulting Co. Ltd",
    description: [
      "Developed Python scripts and batch-processing tools to automate Excel processing, file organisation, document conversion, and printing workflows, reducing repetitive manual work by over 80%.",
      "Built and maintained the company website and member portal, operations management portal, and internal CRM system for customer access, resource management, financial tracking, customer statistics, and document archiving.",
      "Deployed and maintained the systems on Alibaba Cloud ECS using Ubuntu, Node.js, PM2, Nginx, and Let's Encrypt HTTPS, with source code managed through Git and GitHub.",
    ],
    tags: ["Python", "Next.js", "CRM", "Alibaba Cloud ECS", "Nginx"],
  },
  {
    title: "Software Developer Intern",
    period: "Jan 2026 - Apr 2026",
    organization: "Untapped Talent",
    description: [
      "Delivered full-stack features across Untapped Talent's digital products using Next.js, React, TypeScript, Tailwind CSS, and Firebase, contributing to customer-facing and internal platform development.",
      "Developed and integrated AI-enabled functionality, including conversational workflows, backend APIs, data handling, and supporting services for interactive learning and self-awareness experiences.",
      "Worked with product and technical stakeholders to translate requirements into production-ready features, troubleshoot issues, and support iterative delivery through Git, GitHub, and Vercel deployment workflows.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Firebase", "LLM"],
  },
];

export default function WorkExp() {
  return <CardCarousel title="Work Experience" items={experiences} />;
}
