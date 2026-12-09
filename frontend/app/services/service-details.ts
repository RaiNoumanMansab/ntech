import { services } from "../service-cards";
import type { DemoProject } from "../projects/demo-projects";

type ServiceDetail = {
  slug: string;
  introduction: string;
  relatedProjects: readonly [DemoProject["slug"], DemoProject["slug"]?];
  deliverables: ReadonlyArray<readonly [title: string, description: string]>;
};

const details = {
  "SaaS Solutions": {
    slug: "saas-solutions",
    relatedProjects: ["retail-workspace", "field-service-desk"],
    introduction: "When customers, staff and partners need to work in the same system, a custom web application can give each group the tools and access they need. We design around the tasks your team handles every day and connect the application to the systems that already hold your data.",
    deliverables: [
      ["Customer portals", "Give customers a place to manage their accounts, submit requests and follow their progress."],
      ["Workflow applications", "Bring approvals, assignments and records into one application with role-based access."],
      ["E-commerce platforms", "Connect storefronts and order workflows with inventory, payments and fulfilment systems."],
    ],
  },
  "AI Software Development": {
    slug: "ai-software-development",
    relatedProjects: ["support-inbox"],
    introduction: "We build AI features around a specific job, such as finding an answer in internal documents or extracting information from a file. We agree on what a good result looks like and test the feature against examples from your workflow.",
    deliverables: [
      ["Document search", "Help teams find answers in approved knowledge sources and see the material behind each response."],
      ["Document processing", "Extract information from incoming files and surface uncertain results for review."],
      ["AI-assisted workflows", "Add drafting, classification or summarisation to the software your team already uses."],
    ],
  },
  "Mobile App Development": {
    slug: "mobile-app-development",
    relatedProjects: ["field-service-desk"],
    introduction: "We build mobile apps around the tasks people need to finish on the move. We design for the devices, connectivity and working conditions your customers or field teams actually encounter.",
    deliverables: [
      ["Customer apps", "Give customers mobile access to bookings, orders or account information."],
      ["Field operations", "Help staff receive assignments, capture evidence and update job status away from a desk."],
      ["Offline workflows", "Let teams capture work in low-connectivity areas and sync updates when they reconnect."],
    ],
  },
  "CRM & GoHighLevel": {
    slug: "crm-gohighlevel",
    relatedProjects: ["campaign-launch-kit"],
    introduction: "We configure GoHighLevel around how your team handles enquiries and follows up with customers. We map lead ownership, pipeline stages and handoffs so the team can see what needs attention.",
    deliverables: [
      ["Pipeline setup", "Define stages, lead ownership and the information your team needs at each step."],
      ["Follow-up workflows", "Schedule routing, reminders and follow-ups based on how the lead progresses."],
      ["CRM integrations", "Connect relevant customer and transaction records with your ERP or POS where supported."],
    ],
  },
  "Digital Marketing & Design": {
    slug: "digital-marketing-design",
    relatedProjects: ["campaign-launch-kit"],
    introduction: "We design websites, landing pages and campaign materials that guide people toward a clear next step. We start with the audience, the offer and the action each page needs to support.",
    deliverables: [
      ["Web design", "Give visitors a clear path to information, an enquiry or a purchase on desktop and mobile."],
      ["Landing pages", "Build focused pages for campaigns with a clear offer and a measurable conversion goal."],
      ["Campaign design", "Create consistent visuals and reusable formats for the channels you use."],
    ],
  },
  "API & Cloud Integration": {
    slug: "api-cloud-integration",
    relatedProjects: ["retail-workspace", "field-service-desk"],
    introduction: "We connect applications so teams can work from consistent information. Before building the integration, we establish which system owns each record and how failed transfers will be surfaced and retried.",
    deliverables: [
      ["API connections", "Exchange data between web applications, CRMs and business platforms."],
      ["Data synchronisation", "Keep shared records up to date with scheduled jobs or event-driven updates."],
      ["Cloud workflows", "Connect hosted services and add monitoring where failures affect business operations."],
    ],
  },
  "AI Automation & Chatbots": {
    slug: "ai-automation-chatbots",
    relatedProjects: ["support-inbox"],
    introduction: "We automate repeatable tasks and design chatbots for clearly defined conversations. We map the common paths and who takes over when a request needs a human decision.",
    deliverables: [
      ["Workflow automation", "Reduce repetitive steps such as triage, reminders and updates across tools."],
      ["Support chatbots", "Answer common questions from approved material and route questions that need a person."],
      ["Lead capture", "Collect the information your team needs and send it to the right place for follow-up."],
    ],
  },
  "Dashboards & reporting": {
    slug: "dashboards-reporting",
    relatedProjects: ["retail-workspace", "campaign-launch-kit"],
    introduction: "We build dashboards around the decisions people need to make. We agree on metric definitions, data sources and refresh schedules so users can understand what a number represents and act on it.",
    deliverables: [
      ["Operations dashboards", "Show teams orders, stock and work queues in one view."],
      ["Performance reporting", "Track agreed measures across teams, time periods or locations."],
      ["Records behind the numbers", "Let users filter results and inspect underlying records when they need to investigate."],
    ],
  },
} satisfies Record<(typeof services)[number][1], ServiceDetail>;

export const serviceCatalog = services.map(([symbol, title, summary]) => ({
  symbol,
  title,
  summary,
  ...details[title],
}));
