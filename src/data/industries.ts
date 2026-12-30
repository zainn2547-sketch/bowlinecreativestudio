export interface IndustryShowcase {
  title: string;
  description: string;
  deliverables: string;
  placeholderLabel: string;
  flip?: boolean;
  /** Optional R2 image URL to render inside .showcase-media */
  mediaSrc?: string;
  mediaAlt?: string;
}

export const INDUSTRIES: IndustryShowcase[] = [
  {
    title: "Automotive",
    description:
      "Dealerships, detailers, wrap shops, performance garages, and private collections. Built to increase views, reach local buyers, and bring more people into the bay or showroom.",
    deliverables: "Inventory reels, shop features, delivery videos, Meta lead ads",
    placeholderLabel: "Automotive media coming soon",
    mediaSrc: "/assets/automotive.jpg",
    mediaAlt: "Automotive showcase",
  },
  {
    title: "Industrial",
    description:
      "Construction sites, trades, fleets, crews, and heavy equipment. Marketing content shot safely on location to grow trust, attract bids, and help strong companies hire better.",
    deliverables: "Project recaps, crew profiles, recruiting videos, local ad campaigns",
    placeholderLabel: "Industrial media coming soon",
    flip: true,
    mediaSrc: "/assets/industrial.jpg",
    mediaAlt: "Industrial showcase",
  },
  {
    title: "Real estate",
    description:
      "Residential and commercial listings, custom builds, showhomes, and renovations. Content built to widen listing reach, grow agent visibility, and generate real buyer inquiries.",
    deliverables: "Property walkthroughs, agent brand content, builder series, Meta ads",
    placeholderLabel: "Real estate media coming soon",
    mediaSrc: "/assets/realestate.jpg",
    mediaAlt: "Real estate showcase",
  },
  {
    title: "Business",
    description:
      "Company commercials, corporate events, founder stories, and consistent social content focused on expanding organic reach and turning attention into booked calls and sales.",
    deliverables: "Brand films, event recaps, monthly retainers, full-funnel Meta ads",
    placeholderLabel: "Business media coming soon",
    flip: true,
    mediaSrc: "/assets/businesss.jpg",
    mediaAlt: "Business showcase",
  },
  {
    title: "Institutional",
    description:
      "Strategic video and social distribution for schools, post-secondary programs, and community organizations aiming to reach prospective students, families, and stakeholders.",
    deliverables: "Program highlights, campus tours, student stories, event recaps",
    placeholderLabel: "Institutional media coming soon",
    mediaSrc: "/assets/institutional.jpg",
    mediaAlt: "Institutional showcase",
  },
];
