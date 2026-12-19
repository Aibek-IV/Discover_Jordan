export interface ContactChannel {
  id: "email" | "github" | "discord" | "location";
  badge: string;
  title: string;
  description: string;
  value: string;
  href: string;
  external?: boolean;
}

/**
 * Contact channels displayed on `/contact`.
 * Update the placeholder email address whenever ready.
 */
export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    badge: "Email",
    title: "Project Email",
    description:
      "For academic inquiries, feedback, or suggestions regarding the Discover Jordan multimedia project.",
    value: "contact@discoverjordan.com",
    href: "mailto:contact@discoverjordan.com",
  },
  {
    id: "github",
    badge: "Source & Profile",
    title: "GitHub",
    description:
      "Explore our project repository, follow development updates, and connect on GitHub.",
    value: "github.com/YousefKasemAlhamad",
    href: "https://github.com/YousefKasemAlhamad",
    external: true,
  },
  {
    id: "discord",
    badge: "Community",
    title: "Discord Server",
    description:
      "Join our Discord space to chat directly with the team and share your thoughts about the website.",
    value: "discord.gg/FGdXrpVNc",
    href: "https://discord.gg/FGdXrpVNc",
    external: true,
  },
  {
    id: "location",
    badge: "Academic Project",
    title: "Irbid, Jordan",
    description:
      "Developed collaboratively by a team of four university students for a Multimedia course.",
    value: "Meet the Four-Student Team",
    href: "/about#team",
  },
];
