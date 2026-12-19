export interface TeamMember {
  id: string;
  /** Placeholder until real student names are added */
  name: string;
  role: string;
  contribution: string;
  /** Optional profile photo path (e.g. "/team/member-1.jpg") or remote URL */
  image?: string;
}

/**
 * Four-student university Multimedia project team.
 * Replace `name` (and optionally add `image`) when ready.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Yousef Al Hamad",
    role: "Frontend & Architecture",
    contribution:
      "Built the application structure, routing, theme system, and automated quality checks.",
  },
  {
    id: "member-2",
    name: "Team Member 02",
    role: "UI/UX & Visual Design",
    contribution:
      "Designed the Jordan-inspired day and night palette, responsive layouts, and interactive scenes.",
  },
  {
    id: "member-3",
    name: "Team Member 03",
    role: "Multimedia & Visual Assets",
    contribution:
      "Curated high-resolution photography, custom illustrations, and media assets across all destinations.",
  },
  {
    id: "member-4",
    name: "Team Member 04",
    role: "Research & Cultural Content",
    contribution:
      "Researched historical background and crafted accessible stories for Jordan's eight iconic landmarks.",
  },
];
