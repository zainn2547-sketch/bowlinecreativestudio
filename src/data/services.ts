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
      "One shoot day with ideation, filming, and a batch of platform-ready edits for a launch, listing, event, or brand push.",
    ctaLabel: "Plan a shoot",
    ctaHref: "/contact",
    placeholderLabel: "Photo coming soon",
    mediaSrc: "/assets/shoot.jpg",
    mediaAlt: "Single project shoot day",
  },
  {
    title: "Monthly content",
    description:
      "Recurring shoots paired with editing, posting, and monthly analytics reviews to keep your reach climbing week after week.",
    ctaLabel: "Discuss a retainer",
    ctaHref: "/contact",
    placeholderLabel: "Photo coming soon",
    mediaSrc: "/assets/monthly.jpg",
    mediaAlt: "Monthly content editing and posting",
  },
  {
    title: "Full chain with ads",
    description:
      "All six steps combined: strategy, production, social deployment, reporting, and Meta ad campaigns built straight from our shoots.",
    ctaLabel: "Build a campaign",
    ctaHref: "/contact",
    placeholderLabel: "Photo coming soon",
    mediaSrc: "/assets/full.jpg",
    mediaAlt: "Full chain strategy and ad campaigns",
  },
];
