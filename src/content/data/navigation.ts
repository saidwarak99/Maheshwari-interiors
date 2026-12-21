import type { NavigationConfig } from "../types";

export const NAVIGATION_CONFIG: NavigationConfig = {
  primary: [
    {
      id: "nav-work",
      number: "01",
      label: "Work",
      href: "/projects",
      description: "Completed architectural interiors & room stories",
    },
    {
      id: "nav-explore",
      number: "02",
      label: "Explore",
      href: "/designs",
      description: "Curated room concepts, materials & saved shortlist",
    },
    {
      id: "nav-studio",
      number: "03",
      label: "Studio",
      href: "/studio",
      description: "Practice, process & Living Studio walkthrough",
    },
    {
      id: "nav-contact",
      number: "04",
      label: "Contact",
      href: "/contact",
      description: "Studio details & consultation handoff",
    },
  ],
  cta: {
    label: "Start a project",
    href: "/consultation",
  },
  secondary: [
    { id: "nav-services", number: "05", label: "Services", href: "/services" },
    { id: "nav-process", number: "06", label: "Process", href: "/process" },
    { id: "nav-living-studio", number: "07", label: "Living Studio", href: "/living-studio" },
    { id: "nav-saved", number: "08", label: "Saved Designs", href: "/saved" },
  ],
  footerGroups: [
    {
      title: "Portfolio & Discovery",
      links: [
        { label: "Projects", href: "/projects" },
        { label: "Design Catalogue", href: "/designs" },
        { label: "Saved Shortlist", href: "/saved" },
        { label: "Living Studio (3D)", href: "/living-studio" },
      ],
    },
    {
      title: "Practice",
      links: [
        { label: "Studio", href: "/studio" },
        { label: "Services", href: "/services" },
        { label: "Process", href: "/process" },
        { label: "Design System (Dev)", href: "/design-system" },
      ],
    },
    {
      title: "Enquiries",
      links: [
        { label: "Start a Project", href: "/consultation" },
        { label: "Contact", href: "/contact" },
        { label: "Privacy", href: "/privacy" },
      ],
    },
  ],
};
