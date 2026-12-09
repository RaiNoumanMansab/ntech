export const demoProjects = [
  {
    slug: "retail-workspace",
    category: "Retail Operations",
    title: "Retail Workspace",
    summary: "A single workspace for orders, stock levels and the dispatch queue.",
    challenge: "A retail team needs to see which orders are ready to ship and which products need restocking, without comparing several spreadsheets.",
    approach: "The workspace brings orders and inventory into the same view. Staff can see low-stock alerts while fulfilment teams work from a shared dispatch queue.",
    features: ["Order and fulfilment overview", "Stock alerts by product", "Dispatch queue with order status"],
    preview: {
      label: "Order activity",
      stats: [["Orders today", "48"], ["In stock", "1,284"], ["Pending", "12"]],
      activity: "8 orders ready to ship",
      bars: ["h-[35%]", "h-[57%]", "h-[49%]", "h-[72%]", "h-[65%]", "h-[85%]", "h-[76%]", "h-[97%]"],
      panel: "from-[#53374f] to-[#261a30]",
      barColor: "bg-[#e7bb86]",
    },
  },
  {
    slug: "field-service-desk",
    category: "Field Operations",
    title: "Field Service Desk",
    summary: "A shared schedule for dispatchers and a mobile job flow for technicians.",
    challenge: "Dispatchers need to see who is available, while technicians need accurate job information and a simple way to record work on site.",
    approach: "The dispatch board shows upcoming visits and assignments. Technicians use a mobile job checklist to capture notes and update status as work progresses.",
    features: ["Dispatch calendar and assignments", "Mobile job checklists", "Visit notes and status updates"],
    preview: {
      label: "Weekly visits",
      stats: [["Assigned", "24"], ["On site", "6"], ["Complete", "18"]],
      activity: "3 visits scheduled this afternoon",
      rows: [["09:30", "Equipment inspection", "Complete"], ["11:00", "Site walkthrough", "On site"], ["14:15", "Scheduled maintenance", "Assigned"]],
      panel: "from-[#324b44] to-[#1e302e]",
      statusColor: "bg-[#ddede5] text-[#2f5747]",
    },
  },
  {
    slug: "support-inbox",
    category: "AI & Automation",
    title: "Support Inbox",
    summary: "An AI-assisted support workspace for triage, suggested replies and human review.",
    challenge: "Support teams spend time sorting repetitive requests while trying to keep urgent cases from getting buried in the queue.",
    approach: "Incoming requests are grouped by topic. The inbox suggests responses from approved help material and flags uncertain cases for a team member to review.",
    features: ["Topic-based request triage", "Draft replies grounded in help articles", "Human review and escalation queue"],
    preview: {
      label: "Support queue",
      stats: [["Open", "32"], ["In review", "9"], ["Resolved", "41"]],
      activity: "5 requests flagged for review",
      rows: [["#042", "Invoice clarification", "Draft ready"], ["#043", "Delivery update", "In review"], ["#044", "Account access", "Escalated"]],
      panel: "from-[#465076] to-[#252739]",
      statusColor: "bg-[#e3e7f6] text-[#424d7d]",
    },
  },
] as const;

export const projectCatalog = [
  ...demoProjects,
  {
    slug: "campaign-launch-kit",
    category: "Marketing & CRM",
    title: "Campaign Launch Kit",
    summary: "A campaign landing page that routes enquiries into a shared follow-up queue.",
    challenge: "A marketing team needs to track which campaigns generate enquiries and give sales enough context to follow up quickly.",
    approach: "The landing page records the campaign source when a visitor submits an enquiry. The workspace groups incoming leads by campaign and shows who owns each follow-up.",
    features: ["Campaign landing page and enquiry form", "Lead source and campaign tracking", "Follow-up queue with lead ownership"],
    preview: {
      label: "Campaign activity",
      stats: [["Visits", "820"], ["Enquiries", "34"], ["In review", "8"]],
      activity: "4 new leads awaiting follow-up",
      bars: ["h-[30%]", "h-[49%]", "h-[40%]", "h-[62%]", "h-[74%]", "h-[91%]", "h-[70%]", "h-[88%]"],
      panel: "from-[#674455] to-[#322134]",
      barColor: "bg-[#e7bb86]",
    },
  },
] as const;

export type DemoProject = (typeof projectCatalog)[number];
