
export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  github: string;
  featured: boolean;
  status: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "VillaConcierge AI",
    category: "AI-Native Engineering",
    description:
      "An AI-powered hotel concierge that understands guest requests through natural language and converts them into structured room-service orders. Built with LLM integration, MCP tools and backend APIs.",
    technologies: [
      "TypeScript",
      "Node.js",
      "Express",
      "Google Gemini",
      "MCP",
      "REST APIs",
    ],
    github: "https://github.com/Thineth2004/villa-concierge-ai",
    featured: true,
    status: "Featured Project",
    highlights: [
      "LLM-powered natural language understanding",
      "MCP server and tool integration",
      "Order validation and API integration",
    ],
  },
  {
    id: 2,
    title: "Amal Holidays",
    category: "Full-Stack Development",
    description:
      "A tourism management system designed to support holiday operations, customer management and travel-related services through a modern full-stack application.",
    technologies: [
      "Modern JavaScript",
      "TypeScript",
      "React",
      "Backend APIs",
      "Database",
    ],
    github: "https://github.com/Thineth2004/Amal-Holidays",
    featured: false,
    status: "Full-Stack Project",
    highlights: [
      "Full-stack application development",
      "Frontend and backend integration",
      "Modern application architecture",
    ],
  },
  {
    id: 3,
    title: "Game Advertising Website",
    category: "Web Development",
    description:
      "A database-driven web application created to explore game advertising, web interfaces and foundational full-stack development concepts.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "MySQL",
    ],
    github:
      "https://github.com/Thineth2004/game-advertising-website",
    featured: false,
    status: "Foundational Project",
    highlights: [
      "Database-driven application",
      "Frontend and backend fundamentals",
      "PHP and MySQL integration",
    ],
  },
];
