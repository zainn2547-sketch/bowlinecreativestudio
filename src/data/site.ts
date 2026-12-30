export interface NavLink {
  label: string;
  footerLabel: string;
  href: string;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export const SITE = {
  name: "Bowline Creative Studio",
  url: "https://bowlinecreative.ca",
  location: "Calgary, Alberta",
  email: "hello@bowlinecreative.ca",
  directEmail: "zain@bowlinecreative.ca",
  favicon: "/favicon.svg",
  ogImage: "/assets/shoot.jpg",
  /** Set this later when wiring Cloudflare Pages/Workers form handling */
  contactFormEndpoint: "/api/contact",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", footerLabel: "Home", href: "/" },
  { label: "Services", footerLabel: "Services", href: "/services" },
  { label: "Industries", footerLabel: "Industries", href: "/industries" },
  { label: "Work and archive", footerLabel: "Archive", href: "/archive" },
  { label: "Contact", footerLabel: "Contact", href: "/contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Instagram", handle: "@bowlinecreatives", url: "https://instagram.com/bowlinecreatives" },
  // Hidden for now; uncomment (and add Facebook here) when ready:
  // { label: "TikTok", handle: "@bowlinecreatives", url: "https://www.tiktok.com/@bowlinecreatives" },
];
