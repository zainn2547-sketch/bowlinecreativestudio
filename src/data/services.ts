export interface EngagementTier {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  placeholderLabel: string;
  /** Optional R2 image URL to render inside .media-slot */
  mediaSrc?: string;
  mediaAlt?: string;
}

export const ENGAGEMENT_TIERS: EngagementTier[] = [
  {
    title: "Single project",
    description:
      "One shoot day with planning, filming, and platform-ready edits for a launch, listing, or event.",
    ctaLabel: "Plan a shoot",
    ctaHref: "/contact",
    placeholderLabel: "Photo coming soon",
    mediaSrc: "/assets/shoot.jpg",
    mediaAlt: "Single project shoot day",
  },
  {
    title: "Monthly content",
    description:
      "Recurring shoots, editing, posting, and monthly analytics to keep your reach climbing.",
    ctaLabel: "Discuss a retainer",
    ctaHref: "/contact",
    placeholderLabel: "Photo coming soon",
    mediaSrc: "/assets/monthly.jpg",
    mediaAlt: "Monthly content editing and posting",
  },
  {
    title: "Full chain with ads",
    description:
      "All six steps combined: strategy, shoots, social management, reporting, and paid Meta ads.",
    ctaLabel: "Build a campaign",
    ctaHref: "/contact",
    placeholderLabel: "Photo coming soon",
    mediaSrc: "/assets/full.jpg",
    mediaAlt: "Full chain strategy and ad campaigns",
  },
];
