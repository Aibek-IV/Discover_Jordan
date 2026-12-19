export interface NavLink {
  label: string;
  href: string;
}

/** Primary navigation, shared by the Navbar, mobile menu and Footer. */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/#destinations" },
  { label: "Map", href: "/#map" },
];

/** Independent About column links in the Footer. */
export const aboutLinks: NavLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Our Team", href: "/about#team" },
  { label: "Contact Us", href: "/contact" },
];
