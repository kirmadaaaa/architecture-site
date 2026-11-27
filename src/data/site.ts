// Site-wide settings + navigation. Edit once, updates the Navbar and Footer
// on every page (like editing a link inside a Webflow Component).

export const site = {
  name: "Studio Name", // TODO: real studio name
  description: "Architecture studio", // default meta description
};

export const mainNav = [
  { label: "Work", href: "/projects" },
  { label: "Studio", href: "/studio" },
  { label: "Services", href: "/services" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

// Template utility pages, shown in the footer
export const utilityNav = [
  { label: "Style Guide", href: "/style-guide" },
  { label: "Instructions", href: "/instructions" },
  { label: "Changelog", href: "/changelog" },
  { label: "Licenses", href: "/licenses" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];
