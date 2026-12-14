import {
  IconPond,
  IconFeedTray,
  IconRupee,
  IconShrimp,
  IconLanguages,
  IconOfflineSync,
  IconRoles,
  IconBuoy,
  IconRadioTower,
  IconCloudDrop,
  IconPhoneApp,
} from "@/components/icons";

/* ── Images ─────────────────────────────────────────────────────────── */

export const yellowDeviceImg = "/attached_assets/upcheck-yellow-device.webp";
export const appScreenshotImg = "/attached_assets/upcheck-farm-app.jpg";
export const aquaculturePensImg = "/attached_assets/aquaculture-pens.webp";
export const shrimpHarvestImg = "/attached_assets/shrimp-harvest.webp";
export const fishermanBoatImg = "/attached_assets/fisherman-boat.webp";
export const diseaseShrimpImg = "/attached_assets/disease-shrimp.jpg";
export const platformAccuracyImg = "/attached_assets/platform-accuracy.webp";
export const liveAnalyticsSeaImg = "/attached_assets/live-analytics-sea.webp";
export const aiFeedingSeaweedImg = "/attached_assets/ai-feeding-seaweed.jpg";
export const traceabilityPlaceholderImg = "/attached_assets/traceability-placeholder.webp";

/* ── The four headline workflows ─────────────────────────────────────── */

export const detailedSections = [
  {
    name: "Pond, Crop & Daily Records",
    icon: IconPond,
    description:
      "Keep every pond and crop cycle in one place: water quality, feed, mortality and treatments. Log several ponds in one pass during the morning round.",
    points: [
      "Water quality, feed meals and mortality",
      "Morning rounds across several ponds",
      "Works offline at the pond bank and syncs when signal returns",
      "Cycle, pond and treatment records kept together",
    ],
  },
  {
    name: "Growth & Feed Guidance",
    icon: IconFeedTray,
    description:
      "Record growth and feeding, then use the current pond conditions and tray residue to make day-to-day feed decisions.",
    points: [
      "Sample body weight and growth",
      "Tray-residue and water-condition guidance",
      "Where information is thin, the app asks for another measurement",
    ],
  },
  {
    name: "Health & Harvest Decisions",
    icon: IconRupee,
    description:
      "Bring health observations and risk signals into practical decisions for treatments, aeration and harvest timing.",
    points: [
      "Disease encyclopedia and symptom-based checks",
      "Water, health and mortality risk alerts",
      "Aeration and harvest timing guidance",
      "Recommendations are not a substitute for expert advice",
    ],
  },
  {
    name: "Money & Farm Operations",
    icon: IconShrimp,
    description:
      "Manage farm costs and income, keep track of stock, and coordinate work between owners, managers and workers.",
    points: [
      "Expenses, income, dealer credit and cycle profitability",
      "Inventory and low-stock alerts",
      "Tasks, attendance and role-based access",
      "Reports and records can be exported",
    ],
  },
];

// Everything else in the app, beyond the four headline workflows above.
export const alsoInNeerani = [
  { title: "Daily logging", text: "Water, feed meals, mortality and treatments stay attached to the right pond and crop cycle." },
  { title: "Abnormal-reading alerts", text: "Important water and health changes are surfaced for follow-up rather than buried in charts." },
  { title: "Workforce and tasks", text: "Assign work, verify completion and keep attendance and leave records." },
  { title: "Inventory", text: "Track feed, chemicals and probiotics and receive low-stock warnings." },
  { title: "Money and dealer credit", text: "Record income and expenses and track dealer credit, due dates and repayments." },
  { title: "Harvest planning", text: "Compare whether holding a crop longer is worth the remaining feed and risk." },
  { title: "What-if calculators", text: "Model changes to feed, stocking or price before committing." },
  { title: "Exports", text: "Share selected farm, pond, money, team and cycle records in useful file formats." },
];

export const neeraniReviewFeatures = [
  {
    title: "News and market information",
    text: "Searchable news, regional shrimp price information and offline bookmarks have been developed, but the Android release must be confirmed before they are presented as available.",
  },
  {
    title: "Photo gallery",
    text: "Role-scoped photo browsing, sorting and downloads are merged development work. Device and release checks are still required.",
  },
  {
    title: "Advanced inventory views",
    text: "Individual and combined farm inventory views and restocking improvements need release verification.",
  },
  {
    title: "Arabic",
    text: "Arabic is selectable in development, but the current public app listing advertises six languages. Do not publish Arabic as available until the store build confirms it.",
  },
  {
    title: "Announcements and farm sections",
    text: "Targeted announcements and farm-section permissions have backend or branch-level work. They are not confirmed public Android features.",
  },
];

export const reasons = [
  {
    title: "It speaks the shrimp belt's languages",
    description:
      "The public Neerani app supports six languages: English, Hindi, Bengali, Tamil, Telugu and Odia. The person who walks the pond bank at dawn does not need to rely on English.",
    icon: IconLanguages,
  },
  {
    title: "It works where the signal doesn't",
    description:
      "Ponds are not where the towers are. Neerani keeps working through a dead patch and reconciles when the connection returns — because a logging tool that fails at the pond bank is one nobody uses twice.",
    icon: IconOfflineSync,
  },
  {
    title: "A record several people can be trusted with",
    description:
      "Workers log, managers verify, and money is visible only to whom the owner allows. A farm with hired labour cannot run on one shared password — and a lender or consultant can be given a read-only view without handing over the books.",
    icon: IconRoles,
  },
];

// The connected-system story told by the scrubbed flow diagram.
export const flowNodes = [
  {
    step: "01",
    icon: IconBuoy,
    title: "Neero in the water",
    text: "The buoy wakes every 15 minutes, measures pH, oxygen and temperature, and sleeps again.",
  },
  {
    step: "02",
    icon: IconRadioTower,
    title: "Over the air",
    text: "Readings travel in small hourly batches — mobile data where there is coverage, a long-range link where there isn't.",
  },
  {
    step: "03",
    icon: IconCloudDrop,
    title: "Filed under the pond",
    text: "The cloud keeps every batch against the pond and the crop cycle it came from.",
  },
  {
    step: "04",
    icon: IconPhoneApp,
    title: "In your hand",
    text: "Neerani turns the record into alerts and guidance — offline at the pond bank, with support for six app languages.",
  },
];

// Procedural floating bubble configurations
export const bubbleConfigs = [
  { size: 28, left: 8, duration: 14, delay: 0 },
  { size: 16, left: 18, duration: 10, delay: 3 },
  { size: 34, left: 28, duration: 18, delay: 1 },
  { size: 20, left: 45, duration: 12, delay: 5 },
  { size: 24, left: 62, duration: 15, delay: 2 },
  { size: 14, left: 74, duration: 9, delay: 4 },
  { size: 30, left: 85, duration: 16, delay: 1.5 },
  { size: 18, left: 93, duration: 11, delay: 6 },
];
