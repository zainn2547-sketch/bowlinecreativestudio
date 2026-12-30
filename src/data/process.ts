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
      "Planning happens before a camera leaves the bag. We align on your goal, who you are speaking to, and the ideas worth filming so shoot day stays focused.",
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
      "On-location video production fitted to your space, whether that is a dealership floor, an active job site, a listing, or a storefront in Calgary.",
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
      "Colour, sound, and pacing cut for the screen people actually watch on. A horizontal brand video and a vertical Reel are built as separate edits.",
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
      "We schedule the posts, write the captions, and keep your accounts active when your week fills up, so footage does not end up forgotten on a drive.",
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
      "Monthly reviews in plain English. What went out, what people actually watched, what sparked inquiries, and what we are changing next month.",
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
      "The same studio that planned and shot the creative turns it into targeted campaigns on Instagram and Facebook, keeping message and visuals aligned.",
    deliverables: [
      "Campaign setup and local targeting",
      "Multiple ad variations from one shoot",
      "Ongoing testing and budget tuning",
      "Lead-focused reporting",
    ],
  },
];
