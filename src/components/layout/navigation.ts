export interface NavItem {
  label: string;
  href: string;
  also?: string[];
  hasServicesDropdown?: boolean;
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Vastu Services",
    href: "/services",
    also: ["/spaces", "/astrology", "/expertise"],
    hasServicesDropdown: true,
  },
  { label: "Products", href: "/products" },
  { label: "Learning", href: "/courses" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];
