
export interface JourneyEntry {
  id: number;
  day: string;
  title: string;
  category: string;
  description: string;
  concepts: string[];
  tools: string[];
  postUrl?: string;
}

export const journeyEntries: JourneyEntry[] = [
  {
    id: 1,
    day: "Day 22",
    title: "Working with Dynamic Workflow Data",
    category: "Workflow Automation",
    description:
      "Explored how workflow automation systems process changing data, retrieve values from workflow items and validate information before continuing an automation.",
    concepts: [
      "Dynamic data mapping",
      "Workflow item values",
      "Data validation",
      "Conditional execution",
    ],
    tools: ["n8n", "JavaScript"],
  },
  {
    id: 2,
    day: "Day 23",
    title: "Connecting Applications with Automation",
    category: "Application Integration",
    description:
      "Worked with application integrations, dynamic customer information and reliable workflow execution, including handling failures and considering retries.",
    concepts: [
      "Gmail integration",
      "Dynamic customer data",
      "Execution order",
      "Error handling and retries",
    ],
    tools: ["n8n", "Gmail", "APIs"],
  },
];
