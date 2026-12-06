import CardCarousel, { type DetailCard } from "./CardCarousel";

const projects: DetailCard[] = [
  {
    title: "UntappedMe Platform",
    period: "Jan 2026 - Apr 2026",
    organization: "AI-enabled learning and self-awareness system",
    description: [
      "Developed a full-stack learning and self-awareness platform using Next.js, React, TypeScript, and Tailwind CSS, integrating Firebase Authentication, Firestore, and Cloud Storage for user profiles, learning content, and file management.",
      "Implemented an LLM-powered chat system using Google Gemini and the Vercel AI SDK, supporting streaming responses and conversation history for context-aware learning guidance.",
      "Built an internal administration console with role-based access control for user and content management, within a Bun monorepo using shared domain, application, and infrastructure packages.",
    ],
    tags: ["Next.js", "Firebase", "Google Gemini", "Vercel AI SDK", "Bun"],
  },
  {
    title: "Fanzi Business Web Application Suite",
    period: "Oct 2025 - Jul 2026",
    organization: "Website, member portal, operations portal, and CRM",
    description: [
      "Developed the customer-facing website and member portal using Next.js App Router, React, TypeScript, CSS, Prisma, and PostgreSQL, enabling company information display and controlled access to downloadable resources.",
      "Built an operations management portal using Next.js, React, TypeScript, Prisma, shared PostgreSQL data, and private file storage. Built a separate CRM with Supabase authentication for customer management, financial statistics, data analysis, and document archiving.",
      "Integrated Python automation for file and document processing, keeping website membership and CRM accounts and data isolated for clearer access control and system management.",
    ],
    tags: ["Next.js App Router", "Prisma", "PostgreSQL", "Supabase", "Python"],
  },
  {
    title: "Traffic Sign Recognition Classifier",
    period: "Jul 2024 - Sep 2024",
    organization: "Deep-learning image recognition",
    description: [
      "Developed a traffic sign classification system using LeNet, YOLOv5, and VGG to evaluate deep-learning approaches for image recognition.",
      "Wrote black-box tests in Jest to validate API endpoints and core functionality, supporting reliable deployment.",
    ],
    tags: ["LeNet", "YOLOv5", "VGG", "Jest"],
  },
];

export default function ProjectExp() {
  return <CardCarousel title="Project Experience" items={projects} />;
}
