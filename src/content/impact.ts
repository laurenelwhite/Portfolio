export type ImpactItem = {
  company: string;
  product?: string;
  points: string[];
};

export const SELECTED_IMPACT: ImpactItem[] = [
  {
    company: "Adobe",
    product: "Spark / Express",
    points: [
      "Built lifecycle and activation programs as part of the early product-led growth organization",
      "Increased onboarding activation by approximately 25%",
      "Increased desktop-to-mobile activation through QR flows by approximately 17%",
      "Served as the primary Braze administrator",
      "Supported the Spark-to-Adobe Express rebrand and migration",
    ],
  },
  {
    company: "GoodRx",
    points: [
      "Owned CRM and marketing automation for a B2B healthcare professional program",
      "Managed CRM migration operations across an 11-month Braze-to-Salesforce Marketing Cloud transition",
      "Improved second-time Provider Mode usage by 15%",
      "Tested Gold trial renewal and churn journeys, with reported lifts above 10%",
      "Managed deliverability and IP warming",
    ],
  },
  {
    company: "Sierra Club",
    points: [
      "Helped migrate legacy systems to Salesforce and Salesforce Marketing Cloud",
      "Supported millions of constituent records",
      "Trained approximately 500 staff and volunteers",
      "Worked across email, SMS, events, membership, fundraising, and advocacy systems",
    ],
  },
];

export const HOW_I_WORK = [
  {
    title: "Understand the system",
    description:
      "Map the product, data, and behavioral loops before proposing change.",
  },
  {
    title: "Find the behavioral leverage point",
    description:
      "Identify where clarity, timing, or friction most affects adoption.",
  },
  {
    title: "Design the experience",
    description:
      "Shape the interface, messaging, and flow so the next step feels obvious.",
  },
  {
    title: "Instrument and iterate",
    description:
      "Measure what matters, learn from failure states, and refine with evidence.",
  },
  {
    title: "Operationalize the solution",
    description:
      "Turn the winning approach into durable systems, ownership, and quality checks.",
  },
] as const;
