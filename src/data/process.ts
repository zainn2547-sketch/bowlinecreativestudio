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
      "We map out hooks, angles, and shot lists built around what actually makes your local buyers stop scrolling.",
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
      "Efficient, low-disruption on-site shoots in Calgary designed to capture a full month of content in one session.",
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
    title: "Editing & Colour",
    description:
      "Tight pacing, clean sound design, and commercial colour grading formatted for Reels, TikTok, and paid ads.",
    deliverables: [
      "Native 9:16 vertical and 16:9 horizontal edits",
      "Commercial colour grading",
      "Sound design and licensed music",
      "Captions formatted for mobile viewing",
    ],
  },
  {
    number: "04",
    side: "right",
    title: "Publishing & Social Management",
    description:
      "Consistent scheduling, captions, and formatting handled for you so nothing sits on a hard drive.",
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
    title: "Analytics & Reporting",
    description:
      "Clear monthly breakdowns of watch time, reach, and lead flow, with zero vanity metrics.",
    deliverables: [
      "Watch time, reach, and inquiry summary",
      "Breakdown of top-performing concepts",
      "Next month's creative adjustments",
      "Short review call or recap note",
    ],
  },
  {
    number: "06",
    side: "right",
    title: "Paid Meta Ads",
    description:
      "Targeted local ad campaigns that put your best-performing videos in front of Calgary buyers ready to inquire.",
    deliverables: [
      "Campaign setup and Calgary neighbourhood targeting",
      "Multiple ad variations from one shoot",
      "Ongoing creative testing and budget tuning",
      "Lead-focused performance reporting",
    ],
  },
];
