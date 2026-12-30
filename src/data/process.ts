export interface ProcessStep {
  number: string;
  side: "left" | "right";
  title: string;
  description: string;
  deliverables: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    side: "left",
    title: "Ideation",
    description:
      "We lock in your goal, audience, and concepts before shoot day so every frame has a purpose.",
    deliverables: [
      "Creative brief and campaign angle",
      "Shot list and location plan",
      "Short-form scripts and opening hooks",
      "Format plan tailored to each platform",
    ],
  },
  {
    number: "02",
    side: "right",
    title: "Filming",
    description:
      "On-location production tailored to your space, from dealership bays and job sites to listings and storefronts.",
    deliverables: [
      "4K video capture",
      "Clean audio and lighting",
      "On-location direction",
      "Organized footage built for multiple edits",
    ],
  },
  {
    number: "03",
    side: "left",
    title: "Editing",
    description:
      "Colour, sound, and pacing cut natively for each platform, never recycled crops.",
    deliverables: [
      "Native vertical and horizontal edits",
      "Colour grading",
      "Sound design and licensed music",
      "Captions formatted for mobile viewing",
    ],
  },
  {
    number: "04",
    side: "right",
    title: "Deployment and social management",
    description:
      "We write captions, schedule posts, and keep your feeds consistent so footage never sits on a drive.",
    deliverables: [
      "Monthly posting calendar",
      "Caption writing and publishing",
      "Scheduling across Instagram, TikTok, and YouTube",
      "Consistent feed pacing",
    ],
  },
  {
    number: "05",
    side: "left",
    title: "Analytic breakdowns",
    description:
      "Plain-English monthly reviews covering reach, retention, inquiries, and what we adjust next.",
    deliverables: [
      "Reach and retention summary",
      "Breakdown of top-performing concepts",
      "Next month's creative adjustments",
      "Short review call or recap note",
    ],
  },
  {
    number: "06",
    side: "right",
    title: "Paid Meta ads",
    description:
      "Targeted Instagram and Facebook campaigns built directly from our shoots to turn views into leads.",
    deliverables: [
      "Campaign setup and local targeting",
      "Multiple ad variations from one shoot",
      "Ongoing testing and budget tuning",
      "Lead-focused reporting",
    ],
  },
];
