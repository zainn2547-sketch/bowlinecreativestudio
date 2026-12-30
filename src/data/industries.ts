export interface IndustryShowcase {
  slug: string;
  title: string;
  previewAngle: string;
  bottleneck: string;
  shootFirst: string[];
  flip?: boolean;
  mediaSrc: string;
  mediaAlt: string;
}

export const INDUSTRIES: IndustryShowcase[] = [
  {
    slug: "automotive",
    title: "Automotive",
    previewAngle:
      "Keep detailing, wrap, performance, and service bays booked, and move dealership inventory faster.",
    bottleneck:
      "Static lot photos and quick phone clips blur together on Instagram and Marketplace, leaving detailing studios, wrap shops, performance bays, and dealerships competing on price. Calgary drivers want to see real finish quality, sound, and shop standards before they trust you with their vehicle.",
    shootFirst: [
      "30-second rolling and macro detail feature showcasing paint correction, PPF, wraps, or custom builds",
      "Before-and-after shop transformation cut for 9:16 Reels and local Meta booking ads",
      "Fast-paced inventory or service spotlight answering the top three customer questions up front",
    ],
    mediaSrc: "/assets/automotive.webp",
    mediaAlt: "Automotive exterior photographed in Calgary",
  },
  {
    slug: "industrial",
    title: "Industrial",
    previewAngle:
      "Build trust with commercial buyers and attract skilled tradespeople across Alberta.",
    bottleneck:
      "Capable trades and industrial operators often look invisible online next to louder competitors. Decision-makers and skilled hires want visual proof of real crews, safe sites, and modern equipment before calling.",
    shootFirst: [
      "On-site project progression film showing crew precision and heavy equipment in action",
      "60-second recruiting video featuring real team members explaining why they stay",
      "Short capability spotlight tailored for commercial bids and LinkedIn outreach",
    ],
    flip: true,
    mediaSrc: "/assets/industrial.webp",
    mediaAlt: "Industrial metalwork and crane operation on location",
  },
  {
    slug: "real-estate",
    title: "Real estate",
    previewAngle:
      "Widen listing reach and turn neighbourhood walkthroughs into direct buyer inquiries.",
    bottleneck:
      "Slideshow tours lose viewers in three seconds and do little to build lasting local recognition. Sharp, consistent video turns individual listings into an inbound pipeline across Calgary neighbourhoods.",
    shootFirst: [
      "Fast-paced 45-second architectural walkthrough built for Instagram Reels and Meta ads",
      "Agent-led neighbourhood spotlight pairing a live listing with local lifestyle context",
      "Custom build or renovation progress reel showing finish quality up close",
    ],
    mediaSrc: "/assets/realestate.webp",
    mediaAlt: "Modern residential interior photographed for real estate",
  },
  {
    slug: "business",
    title: "Business",
    previewAngle:
      "Replace sporadic phone clips with a predictable content and paid-lead engine.",
    bottleneck:
      "Filming in-house usually stalls the moment client work gets busy, leaving growth reliant on referrals. A repeatable shoot and ad system keeps your brand visible to local buyers every week.",
    shootFirst: [
      "Founder-led 45-second brand story clarifying who you help and how to book",
      "Monthly batch of 8 to 10 short-form authority clips answering real customer objections",
      "Local Meta retargeting ad turning website visitors and video viewers into booked calls",
    ],
    flip: true,
    mediaSrc: "/assets/businesss.webp",
    mediaAlt: "Commercial business environment and team collaboration",
  },
  {
    slug: "institutional",
    title: "Institutional",
    previewAngle:
      "Show prospective students, families, and communities what makes your program stand out.",
    bottleneck:
      "Static brochures rarely capture the real energy of a campus, training program, or community space. Prospective families and applicants want authentic visual proof of facilities and outcomes before registering.",
    shootFirst: [
      "Campus and facility walkthrough highlighting hands-on spaces and daily atmosphere",
      "Short student or program highlight cut for open-house registration Meta campaigns",
      "Event coverage recap designed for stakeholders, donors, and community social feeds",
    ],
    mediaSrc: "/assets/institutional.webp",
    mediaAlt: "Institutional campus and community program highlight",
  },
];
