// Everything personal lives here — change it once, it updates site-wide.
export const site = {
  // TODO: confirm exact spelling of your name as you want it shown.
  name: "Samuel Ajewole",
  firstName: "Samuel",
  role: "AI Automation Engineer",
  tagline: "AI agents, automations and web apps that take work off your plate.",
  availability: "Available for new projects",
  email: "ajewoletosin359@gmail.com",
  whatsapp: "https://wa.me/2349031413869",
  whatsappLabel: "+234 903 141 3869",
  calendarUrl: "", // optional: e.g. https://cal.com/your-name/intro
  // Logo mark (the gradient "S"); the name is set as text beside it.
  logoSrc: "/images/brand/logo.svg",
  // Only verified profile URLs.
  fiverrUrl: "https://www.fiverr.com/s/8xKPE5V",
  socials: [
    { label: "Fiverr", href: "https://www.fiverr.com/s/8xKPE5V" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/samuel-ajewole-263434423" },
  ] as { label: string; href: string }[],
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
