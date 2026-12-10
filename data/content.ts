// Tools actually used. Shown as a working list, not as certifications.
export const tools = [
  "n8n",
  "Make",
  "Zapier",
  "OpenAI",
  "Claude",
  "Gemini",
  "Next.js",
  "React",
  "TypeScript",
  "Google Sheets",
  "Slack",
  "Telegram",
];

export const processSteps = [
  { title: "Discover", text: "We map the process, the tools you use and where time is being lost." },
  { title: "Design", text: "You get a one-page plan: what gets built and how we'll know it works." },
  { title: "Build", text: "I build the agent, workflow or app, and share progress as it happens." },
  { title: "Test", text: "Real data, edge cases and failure alerts, checked before go-live." },
  { title: "Hand over", text: "Plain-language docs and a walkthrough, so your team owns it." },
];

// Testimonials are shown as the original screenshots, exactly as received.
// Put the images in public/testimonials/ and add one entry per screenshot.
export type Testimonial = {
  src: string;
  width: number;
  height: number;
  /** Who it's from, e.g. "Jane Doe, Founder at Acme". Used as caption + alt text. */
  from: string;
};

export const testimonials: Testimonial[] = [
  { src: "/testimonials/review-2.webp", width: 949, height: 709, from: "yosef374 · Fiverr" },
  { src: "/testimonials/review-3.webp", width: 952, height: 678, from: "dijk423 · Fiverr" },
  { src: "/testimonials/review-1.webp", width: 936, height: 638, from: "nahom_o · Fiverr" },
  { src: "/testimonials/review-4.webp", width: 952, height: 546, from: "r0b_geb · Fiverr" },
];

export const faqs = [
  {
    q: "What kind of work can you automate?",
    a: "Anything repetitive and rule-based: lead follow-ups, data entry between tools, reporting, content publishing, inbox triage and deal screening. If you do it the same way every week, it is a good candidate.",
  },
  {
    q: "What's the difference between an automation and an AI agent?",
    a: "An automation follows fixed steps, like 'when a form is submitted, add a row and send an email'. An AI agent can read, judge and decide, like 'read this enquiry, work out what they need and draft the right reply'. Most projects use both.",
  },
  {
    q: "How long does a project take?",
    a: "Most automations and agents are ready in one to two weeks. Web apps and larger systems are split into milestones, so you see something working early.",
  },
  {
    q: "Do I need technical skills to run it?",
    a: "No. Everything is built on tools you already use, documented in plain language and handed over with a walkthrough.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on scope. Describe the problem and you will get a clear fixed quote, with no surprise line items.",
  },
];
