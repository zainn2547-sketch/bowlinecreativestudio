export interface EngagementTier {
  title: string;
  tag?: string;
  recommended?: boolean;
  summary: string;
  bullets: string[];
  mediaSrc?: string;
  mediaAlt?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    title: "One-Off Campaign Shoot",
    tag: "Launches & flagship listings",
    summary:
      "Best for product launches, flagship listings, or testing how full-chain production feels before committing monthly.",
    bullets: [
      "Pre-production creative brief and shot list",
      "Half-day or full-day on-site shoot in Calgary",
      "3 to 5 edited, colour-graded deliverables ready to post",
    ],
    mediaSrc: "/assets/shoot.webp",
    mediaAlt: "Cinema camera rig prepared for a commercial shoot",
  },
  {
    title: "Monthly Content & Social Retainer",
    tag: "Consistent local visibility",
    summary:
      "Built for businesses that want reliable weekly output without managing freelancers or filming in-house.",
    bullets: [
      "1 on-site shoot day per month",
      "8 to 12 edited, captioned 9:16 vertical videos",
      "Full posting schedule and monthly analytics report",
    ],
    mediaSrc: "/assets/monthly.webp",
    mediaAlt: "Video editing timeline and colour grading suite",
  },
  {
    title: "Full-Funnel Content + Meta Ads",
    tag: "Recommended",
    recommended: true,
    summary:
      "Everything in the Monthly Retainer paired with targeted local Meta ad campaigns built directly from your shoots.",
    bullets: [
      "Everything included in Monthly Content & Social",
      "Local Meta ad setup, audience targeting, and creative testing",
      "Monthly lead-flow and return-on-spend reporting",
    ],
    mediaSrc: "/assets/full.webp",
    mediaAlt: "Campaign analytics and paid social performance review",
  },
];

export const SERVICE_FAQS: ServiceFaq[] = [
  {
    question: "How fast is turnaround?",
    answer:
      "First edits are delivered within 5 to 7 business days after shoot day. On monthly retainers, we batch your calendar ahead of time so posts go out on schedule without gaps.",
  },
  {
    question: "Do we own the footage?",
    answer:
      "You receive full commercial usage rights to every finished, edited deliverable we produce for your business. Raw camera files remain archived with the studio, and full raw-footage buyouts are available as an optional add-on.",
  },
  {
    question: "Is there a minimum retainer length?",
    answer:
      "We recommend a 3-month initial ramp for Monthly Content and Full-Funnel Meta Ads so creative testing, organic reach, and Meta's ad algorithm have enough real data to optimize properly.",
  },
  {
    question: "Do you travel outside Calgary?",
    answer:
      "Yes. We film regularly across Calgary and surrounding areas including Cochrane, Airdrie, Okotoks, Canmore, and across Alberta.",
  },
];
