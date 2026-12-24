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
    name: "Log a morning round",
    icon: IconPond,
    description:
      "Select a pond and crop cycle, then work through several ponds in one pass, even without a signal.",
    points: [
      "Record dissolved oxygen, pH, temperature and salinity",
      "Log plankton counts, including green algae, for each pond",
      "Log each feed meal, tray leftovers and mortality",
      "Sync your entries when the connection returns",
    ],
  },
  {
    name: "Track growth and adjust feed",
    icon: IconFeedTray,
    description:
      "Compare sample weights over time and check the feeding trays before you plan the next meal.",
    points: [
      "Track average body weight and growth rate",
      "Review feed guidance based on tray residue, water conditions and moulting",
      "See which readings to take when the app needs more information",
    ],
  },
  {
    name: "Follow up on health concerns",
    icon: IconShrimp,
    description:
      "Review unusual water readings and mortality alerts alongside the pond’s health history.",
    points: [
      "Check symptoms against the disease guide",
      "Record microbiology test results and review past Vibrio counts",
      "Record disease observations, chemical use and treatments",
      "Review warnings about banned substances before treatment",
      "Consult a veterinary professional for diagnosis and treatment",
    ],
  },
  {
    name: "Plan harvest and check returns",
    icon: IconRupee,
    description:
      "Compare the value of another week of growth with the extra feed cost and risk of keeping the crop in the pond.",
    points: [
      "Track income and expenses by pond and crop cycle",
      "Record partial and final harvests",
      "Review cost per kilo, break-even count and profit margin",
    ],
  },
];

export const alsoInNeerani = [
  { title: "Aeration", text: "Check overnight oxygen needs, aeration capacity and running costs." },
  { title: "Calculators", text: "Estimate daily feed and compare growth and harvest scenarios." },
  { title: "Inventory", text: "Track feed, chemicals and probiotics and see when stock runs low." },
  { title: "Dealer credit", text: "Track credit balances, interest and repayments." },
  { title: "Tasks", text: "Assign work to team members and verify completed tasks." },
  { title: "Attendance", text: "Record who worked each day and track leave." },
  { title: "Team access", text: "Set who can log rounds, view financial records or read reports." },
  { title: "Reports", text: "Export selected pond, crop and financial records to share with your team." },
];

export const reasons = [
  {
    title: "It speaks the shrimp belt's languages",
    description:
      "Choose from seven languages including Arabic, Bengali, English, Hindi, Odia, Tamil and Telugu.",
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
    text: "Neerani turns the record into alerts and guidance — offline at the pond bank, in seven languages, including Arabic.",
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
