// One core service — AI Automation — delivered three ways.
export type Service = {
  id: "agents" | "automation" | "webapp";
  title: string;
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    id: "agents",
    title: "AI Agents",
    summary:
      "Assistants that read, decide and act: qualifying leads, screening deals, answering enquiries and drafting replies, with a human in the loop where it matters.",
    points: [
      "Lead qualification & outreach",
      "Inbox & enquiry handling",
      "Research & analysis agents",
      "Monitoring & alerting",
    ],
  },
  {
    id: "automation",
    title: "Workflow Automation",
    summary:
      "Connect the tools you already use so data moves on its own: forms, sheets, CRMs, email, Slack and Telegram, wired into one reliable flow.",
    points: [
      "n8n, Make & Zapier workflows",
      "CRM & spreadsheet sync",
      "API integrations",
      "Notifications & follow-ups",
    ],
  },
  {
    id: "webapp",
    title: "Web App Development",
    summary:
      "Custom dashboards, portals and internal tools built around your automations, so your team has one clean place to see and control the work.",
    points: [
      "Internal tools & dashboards",
      "Client portals",
      "AI-powered features",
      "Next.js & React builds",
    ],
  },
];
