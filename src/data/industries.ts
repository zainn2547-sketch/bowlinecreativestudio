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
    previewAngle: "Move inventory faster and keep detail, wrap, and service bays booked locally.",
    bottleneck:
      "Static lot photos blur together on Marketplace and Instagram, leaving high-margin builds and service bays competing purely on price. Buyers in Calgary need to see craftsmanship, sound, and real results before they book a bay or walk into a showroom.",
    shootFirst: [
      "30-second rolling and detail feature highlighting a flagship build or wrap job",
      "Before-and-after bay transformation cut for 9:16 Reels and local Meta lead ads",
      "Walkaround inventory spotlight answering the top three buyer questions up front",
    ],
    mediaSrc: "/assets/automotive.webp",
    mediaAlt: "Automotive exterior photographed in Calgary",
  },
  {
    slug: "industrial",
    title: "Industrial",
    previewAngle: "Build trust with commercial buyers and attract skilled tradespeople across Alberta.",
    bottleneck:
      "Strong trades, construction crews, and industrial operators often look invisible online compared to louder competitors with half the capability. Decision-makers checking your company before awarding a bid or accepting a job offer want proof of real crews, safe sites, and modern equipment.",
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
    previewAngle: "Widen listing reach and turn neighbourhood walkthroughs into direct buyer inquiries.",
    bottleneck:
      "Standard slideshow tours rarely hold attention past three seconds, and most agents only market properties instead of building local recognition. Consistent, sharp video turns individual listings into an inbound pipeline of buyers and sellers across Calgary neighbourhoods.",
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
    previewAngle: "Replace sporadic phone clips with a predictable content and paid-lead engine.",
    bottleneck:
      "Most local businesses know they should post consistently, but filming falls off the moment client work gets busy. Without a repeatable shoot and ad system, your brand stays reliant on referrals while competitors capture local search and social attention.",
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
    previewAngle: "Show prospective students, families, and communities what makes your program stand out.",
    bottleneck:
      "Brochures and static web pages struggle to convey the real energy of a campus, training program, or community organization. Families and applicants want authentic visual proof of facilities, instructors, and student outcomes before they register or attend an open house.",
    shootFirst: [
      "Campus and facility walkthrough highlighting hands-on spaces and daily atmosphere",
      "Short student or program highlight cut for open-house registration Meta campaigns",
      "Event coverage recap designed for stakeholders, donors, and community social feeds",
    ],
    mediaSrc: "/assets/institutional.webp",
    mediaAlt: "Institutional campus and community program highlight",
  },
];
