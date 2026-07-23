export type ExperienceRole = {
  company: string;
  title: string;
  period: string;
  context: string;
  challenge: string;
  ownership: string;
  approach: string;
  impact: string[];
  tools: string[];
};

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    company: "GoodRx",
    title: "CRM & Marketing Automation Manager",
    period: "2022–2024",
    context:
      "GoodRx’s B2B healthcare professional program needed reliable lifecycle communication across a complex provider journey—from trial through ongoing product usage.",
    challenge:
      "The team relied on Braze while the broader organization was consolidating onto Salesforce Marketing Cloud. Deliverability, journey continuity, and conversion quality had to hold through an 11-month platform migration.",
    ownership:
      "Owned CRM and marketing automation end-to-end for the provider program: journey design, campaign operations, deliverability, IP warming, and migration leadership.",
    approach:
      "Treated automation as a product system—mapping triggers, states, and failure points; rebuilding journeys with cleaner logic; and protecting conversion during the cutover rather than optimizing in isolation.",
    impact: [
      "Led an 11-month Braze-to-Salesforce Marketing Cloud migration",
      "Improved second-time Provider Mode usage by 15%",
      "Improved paid-trial-to-paid conversion by 10%",
      "Managed deliverability and IP warming through the transition",
    ],
    tools: [
      "Salesforce Marketing Cloud",
      "Braze",
      "Salesforce",
      "SQL",
      "Amplitude",
      "Tableau",
      "Google Analytics",
      "AMPscript",
      "Asana",
      "Jira",
    ],
  },
  {
    company: "Adobe",
    title: "Campaign Marketing Manager, Spark / Express",
    period: "2020–2022",
    context:
      "Adobe Spark was evolving into Adobe Express inside an early product-led growth organization. Activation, onboarding, and cross-device continuity were central to growth.",
    challenge:
      "Users needed clearer paths from first session into habitual creation—especially across desktop and mobile—while the product itself was being rebranded and migrated.",
    ownership:
      "Built lifecycle and activation programs, administered Braze as the primary owner, and supported the Spark-to-Express rebrand and migration from a growth systems perspective.",
    approach:
      "Combined product understanding with lifecycle design: onboarding experiments, QR-based desktop-to-mobile activation, and instrumentation that made activation behavior actionable for the PLG team.",
    impact: [
      "Improved onboarding performance by 25%",
      "Increased desktop-to-mobile activation through QR flows by 17%",
      "Served as the primary Braze administrator",
      "Supported the Spark-to-Adobe Express rebrand and migration",
    ],
    tools: [
      "Braze",
      "Adobe Campaign",
      "Amplitude",
      "Google Analytics",
      "SQL",
      "Figma",
      "HTML/CSS",
      "Liquid",
      "Airtable",
      "Asana",
      "Jira",
    ],
  },
  {
    company: "Sierra Club",
    title: "Marketing Systems / CRM",
    period: "Earlier career",
    context:
      "A national nonprofit operating at scale across membership, fundraising, advocacy, events, email, and SMS—with millions of constituent records and a mix of legacy systems.",
    challenge:
      "Staff and volunteers needed to work inside modern Salesforce and Marketing Cloud systems without losing institutional knowledge or operational continuity.",
    ownership:
      "Supported systems migration, training, and day-to-day CRM operations spanning email, SMS, events, membership, fundraising, and advocacy.",
    approach:
      "Focused on making complex systems usable: documenting workflows, training hundreds of users, and connecting communication channels to constituent records and program goals.",
    impact: [
      "Helped migrate legacy systems to Salesforce and Salesforce Marketing Cloud",
      "Supported millions of constituent records",
      "Trained approximately 500–800 staff and volunteers",
      "Worked across email, SMS, events, membership, fundraising, and advocacy systems",
    ],
    tools: [
      "Salesforce",
      "Salesforce Marketing Cloud",
      "SendGrid",
      "HTML/CSS",
      "AMPscript",
      "Google Analytics",
      "Airtable",
    ],
  },
];

export const CAREER_ARC = [
  {
    label: "Systems implementation",
    detail: "CRM migrations, training, operational scale",
  },
  {
    label: "Lifecycle and automation",
    detail: "Journeys, deliverability, conversion systems",
  },
  {
    label: "Product-led growth",
    detail: "Activation, onboarding, cross-device adoption",
  },
  {
    label: "AI product building",
    detail: "ArtPraxis — product, UX, and AI orchestration",
  },
] as const;
