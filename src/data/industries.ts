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
      "Dealerships, detailers, wrap shops, and garages looking to reach local buyers and book more bays.",
    deliverables: "Inventory reels, shop features, delivery videos, Meta lead ads",
    placeholderLabel: "Automotive media coming soon",
    mediaSrc: "/assets/automotive.jpg",
    mediaAlt: "Automotive showcase",
  },
  {
    title: "Industrial",
    description:
      "Construction, trades, fleets, and heavy equipment filmed on location to win bids and recruit stronger crews.",
    deliverables: "Project recaps, crew profiles, recruiting videos, local ad campaigns",
    placeholderLabel: "Industrial media coming soon",
    flip: true,
    mediaSrc: "/assets/industrial.jpg",
    mediaAlt: "Industrial showcase",
  },
  {
    title: "Real estate",
    description:
      "Residential, commercial, and custom builds shot to widen listing reach and bring in buyer inquiries.",
    deliverables: "Property walkthroughs, agent brand content, builder series, Meta ads",
    placeholderLabel: "Real estate media coming soon",
    mediaSrc: "/assets/realestate.jpg",
    mediaAlt: "Real estate showcase",
  },
  {
    title: "Business",
    description:
      "Brand films, events, and ongoing social content built to grow reach and turn attention into sales.",
    deliverables: "Brand films, event recaps, monthly retainers, full-funnel Meta ads",
    placeholderLabel: "Business media coming soon",
    flip: true,
    mediaSrc: "/assets/businesss.jpg",
    mediaAlt: "Business showcase",
  },
  {
    title: "Institutional",
    description:
      "Video and social campaigns for schools, programs, and organizations reaching students and families.",
    deliverables: "Program highlights, campus tours, student stories, event recaps",
    placeholderLabel: "Institutional media coming soon",
    mediaSrc: "/assets/institutional.jpg",
    mediaAlt: "Institutional showcase",
  },
];
