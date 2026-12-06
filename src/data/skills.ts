
export interface Skill {
  name: string;
  status: "Project experience" | "Currently developing";
}

export interface SkillGroup {
  id: number;
  title: string;
  description: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 1,
    title: "Full-Stack Development",
    description: "Building web applications, backend services and APIs.",
    skills: [
      { name: "TypeScript", status: "Project experience" },
      { name: "JavaScript", status: "Project experience" },
      { name: "Node.js", status: "Project experience" },
      { name: "Express.js", status: "Project experience" },
      { name: "React", status: "Project experience" },
      { name: "REST APIs", status: "Project experience" },
    ],
  },
  {
    id: 2,
    title: "AI & LLM Engineering",
    description: "Integrating language models into practical software systems.",
    skills: [
      { name: "Google Gemini API", status: "Project experience" },
      { name: "LLM Integration", status: "Project experience" },
      { name: "Model Context Protocol (MCP)", status: "Project experience" },
      { name: "AI Agents", status: "Currently developing" },
      { name: "Prompt Engineering", status: "Currently developing" },
    ],
  },
  {
    id: 3,
    title: "Workflow Automation",
    description: "Connecting applications and automating multi-step processes.",
    skills: [
      { name: "n8n", status: "Project experience" },
      { name: "API Integrations", status: "Project experience" },
      { name: "Workflow Design", status: "Project experience" },
      { name: "Data Validation", status: "Project experience" },
      { name: "Error Handling", status: "Currently developing" },
    ],
  },
  {
    id: 4,
    title: "Databases & Developer Tools",
    description: "Working with data and the tools used in software development.",
    skills: [
      { name: "Git", status: "Project experience" },
      { name: "GitHub", status: "Project experience" },
      { name: "VS Code", status: "Project experience" },
      { name: "PostgreSQL", status: "Currently developing" },
      { name: "MongoDB", status: "Currently developing" },
    ],
  },
];
