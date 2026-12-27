export type ServiceIconName =
  | "readiness"
  | "automation"
  | "agents"
  | "integrations"
  | "support";

export type IndustryId =
  | "legal"
  | "retail"
  | "events-hospitality"
  | "operations";

export type DemonstrationSketch = "enquiry" | "routing" | "handover";

export const siteConfig = {
  name: "CCC AI Solutions",
  parent: "Cabo Code & Curate",
  tagline: "Intelligence meets implementation.",
  description:
    "CCC AI Solutions helps businesses identify practical AI opportunities and implement focused, useful solutions. A technology consultancy under Cabo Code & Curate.",
} as const;

export const navItems = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Industries", href: "#industries", id: "industries" },
  { label: "Approach", href: "#approach", id: "approach" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const services: ReadonlyArray<{
  title: string;
  description: string;
  icon: ServiceIconName;
}> = [
  {
    title: "AI readiness & workflow assessments",
    description:
      "A structured look at your goals, workflows and data. We identify where AI could help, where it should not, and what to do first.",
    icon: "readiness",
  },
  {
    title: "Process automation",
    description:
      "We turn repetitive, document-heavy and handoff-heavy work into reliable, human-supervised workflows.",
    icon: "automation",
  },
  {
    title: "Custom AI agents & applications",
    description:
      "Focused tools built around a specific job to be done — from internal assistants to customer-facing applications.",
    icon: "agents",
  },
  {
    title: "Integrations",
    description:
      "We connect new workflows to the systems your team already uses, with clear data flows and sensible guardrails.",
    icon: "integrations",
  },
  {
    title: "Ongoing support",
    description:
      "Support, documentation and thoughtful iteration after launch, so the solution keeps earning its place.",
    icon: "support",
  },
];

export const industries: ReadonlyArray<{
  id: IndustryId;
  name: string;
  description: string;
  focus: ReadonlyArray<string>;
  badge?: string;
}> = [
  {
    id: "legal",
    name: "Legal & professional services",
    description:
      "Consider how AI could support document review, matter intake, research summaries and repeatable drafting tasks — with professional judgement kept firmly in human hands.",
    focus: [
      "Document review and clause spotting",
      "Matter intake and knowledge handovers",
      "Research summaries with source checks",
    ],
  },
  {
    id: "retail",
    name: "Retail & commerce",
    description:
      "Explore practical ways to support product content, customer enquiries, order administration and the everyday workflows behind a busy catalogue or storefront.",
    focus: [
      "Product data enrichment",
      "Customer enquiry triage",
      "Order and returns support",
    ],
  },
  {
    id: "events-hospitality",
    name: "Events & hospitality",
    badge: "Initial commercial focus",
    description:
      "Our initial commercial focus. We see opportunities to reduce admin around enquiries, bookings, suppliers, guest communications and team handovers — while keeping the human touch front and centre.",
    focus: [
      "Enquiry and booking workflows",
      "Supplier and guest communications",
      "Internal handovers and follow-up",
    ],
  },
  {
    id: "operations",
    name: "General business operations",
    description:
      "Every organisation runs on repeatable work. We look at the document, inbox and reporting tasks that sit across teams — and where a focused AI solution could make them lighter.",
    focus: [
      "Bid and proposal drafting support",
      "Invoice and document workflows",
      "Internal knowledge access",
    ],
  },
];

export const approach: ReadonlyArray<{
  title: string;
  brief: string;
  lead: string;
  description: string;
}> = [
  {
    title: "Discover",
    brief: "Understand the work",
    lead: "Start with the work.",
    description:
      "We map the goal, the workflow, the people involved and the constraints. We look at where time, knowledge or effort is getting lost — and where AI may or may not help.",
  },
  {
    title: "Assess",
    brief: "Choose the starting point",
    lead: "Choose the right starting point.",
    description:
      "We test each opportunity for usefulness, feasibility, risk and effort. You get a clear recommendation: what to pursue, what to defer and what to leave alone.",
  },
  {
    title: "Implement",
    brief: "Build and embed",
    lead: "Build, test and embed.",
    description:
      "We build in small, visible steps, keep people in the loop and connect with the tools your team already uses. Documentation and ownership are part of the build.",
  },
  {
    title: "Optimise",
    brief: "Improve what matters",
    lead: "Make it better over time.",
    description:
      "We review how the solution performs in real use, support your team, refine the edges and decide what should happen next.",
  },
];

export const principles = [
  "Plain-language recommendations",
  "Human oversight by design",
  "Documentation built in",
  "Right-sized next steps",
] as const;

export const demonstrations: ReadonlyArray<{
  from: string;
  to: string;
  description: string;
  tags: ReadonlyArray<string>;
  sketch: DemonstrationSketch;
}> = [
  {
    from: "Event enquiry",
    to: "Structured brief",
    description:
      "A concept exploring how a free-text event enquiry could become a clear, review-ready brief — with a person deciding what happens next.",
    tags: ["Enquiry intake", "Structured summary", "Human approval"],
    sketch: "enquiry",
  },
  {
    from: "Guest request",
    to: "Right-team draft",
    description:
      "A concept exploring how a routine guest request could be understood, routed to the right team and drafted for a team member to approve.",
    tags: ["Request routing", "Draft response", "Human approval"],
    sketch: "routing",
  },
  {
    from: "Supplier handover",
    to: "Action list",
    description:
      "A concept exploring how a document-heavy handover could be condensed into owners, dates and open questions for review.",
    tags: ["Document review", "Action extraction", "Exception flags"],
    sketch: "handover",
  },
];

export const contactChannels = [
  { label: "Email", value: "[To be confirmed]" },
  { label: "Phone / WhatsApp", value: "[To be confirmed]" },
  { label: "Location", value: "[To be confirmed]" },
] as const;
