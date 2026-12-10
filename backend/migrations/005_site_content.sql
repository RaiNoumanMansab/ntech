CREATE TABLE soft_hill.site_content (
  section text PRIMARY KEY CHECK (section IN ('services', 'blogs', 'contact')),
  content jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO soft_hill.site_content (section, content) VALUES
  ('services', '[
  {
    "symbol": "〈/〉",
    "title": "SaaS Solutions",
    "summary": "Build web applications, customer portals and e-commerce platforms around your business workflows.",
    "slug": "saas-solutions",
    "relatedProjects": [
      "retail-workspace",
      "field-service-desk"
    ],
    "introduction": "When customers, staff and partners need to work in the same system, a custom web application can give each group the tools and access they need. We design around the tasks your team handles every day and connect the application to the systems that already hold your data.",
    "deliverables": [
      [
        "Customer portals",
        "Give customers a place to manage their accounts, submit requests and follow their progress."
      ],
      [
        "Workflow applications",
        "Bring approvals, assignments and records into one application with role-based access."
      ],
      [
        "E-commerce platforms",
        "Connect storefronts and order workflows with inventory, payments and fulfilment systems."
      ]
    ]
  },
  {
    "symbol": "✧",
    "title": "AI Software Development",
    "summary": "Build AI-powered tools that help teams find information and handle complex tasks.",
    "slug": "ai-software-development",
    "relatedProjects": [
      "support-inbox"
    ],
    "introduction": "We build AI features around a specific job, such as finding an answer in internal documents or extracting information from a file. We agree on what a good result looks like and test the feature against examples from your workflow.",
    "deliverables": [
      [
        "Document search",
        "Help teams find answers in approved knowledge sources and see the material behind each response."
      ],
      [
        "Document processing",
        "Extract information from incoming files and surface uncertain results for review."
      ],
      [
        "AI-assisted workflows",
        "Add drafting, classification or summarisation to the software your team already uses."
      ]
    ]
  },
  {
    "symbol": "▯",
    "title": "Mobile App Development",
    "summary": "Build mobile apps for customers and teams in the field.",
    "slug": "mobile-app-development",
    "relatedProjects": [
      "field-service-desk"
    ],
    "introduction": "We build mobile apps around the tasks people need to finish on the move. We design for the devices, connectivity and working conditions your customers or field teams actually encounter.",
    "deliverables": [
      [
        "Customer apps",
        "Give customers mobile access to bookings, orders or account information."
      ],
      [
        "Field operations",
        "Help staff receive assignments, capture evidence and update job status away from a desk."
      ],
      [
        "Offline workflows",
        "Let teams capture work in low-connectivity areas and sync updates when they reconnect."
      ]
    ]
  },
  {
    "symbol": "▦",
    "title": "CRM & GoHighLevel",
    "summary": "Set up sales pipelines and follow-ups in GoHighLevel, and connect your CRM with ERP and POS systems.",
    "slug": "crm-gohighlevel",
    "relatedProjects": [
      "campaign-launch-kit"
    ],
    "introduction": "We configure GoHighLevel around how your team handles enquiries and follows up with customers. We map lead ownership, pipeline stages and handoffs so the team can see what needs attention.",
    "deliverables": [
      [
        "Pipeline setup",
        "Define stages, lead ownership and the information your team needs at each step."
      ],
      [
        "Follow-up workflows",
        "Schedule routing, reminders and follow-ups based on how the lead progresses."
      ],
      [
        "CRM integrations",
        "Connect relevant customer and transaction records with your ERP or POS where supported."
      ]
    ]
  },
  {
    "symbol": "↗",
    "title": "Digital Marketing & Design",
    "summary": "Design websites, landing pages and campaign assets that support your marketing goals.",
    "slug": "digital-marketing-design",
    "relatedProjects": [
      "campaign-launch-kit"
    ],
    "introduction": "We design websites, landing pages and campaign materials that guide people toward a clear next step. We start with the audience, the offer and the action each page needs to support.",
    "deliverables": [
      [
        "Web design",
        "Give visitors a clear path to information, an enquiry or a purchase on desktop and mobile."
      ],
      [
        "Landing pages",
        "Build focused pages for campaigns with a clear offer and a measurable conversion goal."
      ],
      [
        "Campaign design",
        "Create consistent visuals and reusable formats for the channels you use."
      ]
    ]
  },
  {
    "symbol": "◇",
    "title": "API & Cloud Integration",
    "summary": "Connect your apps and sync data across business systems and cloud services.",
    "slug": "api-cloud-integration",
    "relatedProjects": [
      "retail-workspace",
      "field-service-desk"
    ],
    "introduction": "We connect applications so teams can work from consistent information. Before building the integration, we establish which system owns each record and how failed transfers will be surfaced and retried.",
    "deliverables": [
      [
        "API connections",
        "Exchange data between web applications, CRMs and business platforms."
      ],
      [
        "Data synchronisation",
        "Keep shared records up to date with scheduled jobs or event-driven updates."
      ],
      [
        "Cloud workflows",
        "Connect hosted services and add monitoring where failures affect business operations."
      ]
    ]
  },
  {
    "symbol": "◎",
    "title": "AI Automation & Chatbots",
    "summary": "Automate routine tasks and use chatbots to answer common questions, capture leads and route enquiries.",
    "slug": "ai-automation-chatbots",
    "relatedProjects": [
      "support-inbox"
    ],
    "introduction": "We automate repeatable tasks and design chatbots for clearly defined conversations. We map the common paths and who takes over when a request needs a human decision.",
    "deliverables": [
      [
        "Workflow automation",
        "Reduce repetitive steps such as triage, reminders and updates across tools."
      ],
      [
        "Support chatbots",
        "Answer common questions from approved material and route questions that need a person."
      ],
      [
        "Lead capture",
        "Collect the information your team needs and send it to the right place for follow-up."
      ]
    ]
  },
  {
    "symbol": "▥",
    "title": "Dashboards & reporting",
    "summary": "Give teams a clear view of their sales, stock levels and operational performance.",
    "slug": "dashboards-reporting",
    "relatedProjects": [
      "retail-workspace",
      "campaign-launch-kit"
    ],
    "introduction": "We build dashboards around the decisions people need to make. We agree on metric definitions, data sources and refresh schedules so users can understand what a number represents and act on it.",
    "deliverables": [
      [
        "Operations dashboards",
        "Show teams orders, stock and work queues in one view."
      ],
      [
        "Performance reporting",
        "Track agreed measures across teams, time periods or locations."
      ],
      [
        "Records behind the numbers",
        "Let users filter results and inspect underlying records when they need to investigate."
      ]
    ]
  }
]'::jsonb),
  ('blogs', '[
  {
    "slug": "first-workflow-to-automate",
    "category": "Automation",
    "title": "How to choose your first workflow to automate",
    "summary": "Find the repetitive task worth automating, map its exceptions, and measure what changes.",
    "sections": [
      [
        "Start with a task you can observe",
        "Pick a task your team does often and watch it happen from start to finish. Record how long each step takes, where information gets copied, and where someone has to wait for a reply. An order confirmation or a weekly stock report is a good candidate because it has a clear start and finish."
      ],
      [
        "Write down the exceptions",
        "Ask the person doing the work what happens when a record is missing, an order changes, or a customer responds late. Automate the predictable path and route unusual cases to someone who can resolve them. Give that person the information they need to make the decision."
      ],
      [
        "Run a small pilot",
        "Start with one team or one queue. Compare turnaround time, manual corrections, and missed handoffs with your baseline. Keep the original process available during the pilot so the team can recover quickly if an exception slips through."
      ]
    ]
  },
  {
    "slug": "build-or-buy-business-software",
    "category": "Software Strategy",
    "title": "Build or buy? A guide to choosing business software",
    "summary": "Compare the cost of adapting your workflow with the cost of building and maintaining your own tools.",
    "sections": [
      [
        "Test your real workflow",
        "List the three tasks a team must complete on a busy day. Run those tasks through each product demo using realistic sample data. Ask your team where they would need a spreadsheet, a manual approval, or a second tool to finish the job."
      ],
      [
        "Compare the ongoing costs",
        "For a packaged product, count licenses, integrations, migration, and training. For a custom build, include hosting, maintenance, support, and future changes. Use a common time period and check how each option handles growth in users or transaction volume."
      ],
      [
        "Consider buying the basics",
        "A standard tool may cover billing or authentication while a custom component handles your specialized workflow. Before combining tools, check how they exchange data and which system owns each record."
      ]
    ]
  },
  {
    "slug": "design-a-dashboard-teams-use",
    "category": "Product Design",
    "title": "Designing a dashboard your team will actually use",
    "summary": "Build around the decisions people make every day, from spotting stock issues to clearing a backlog.",
    "sections": [
      [
        "Ask what decision comes next",
        "Speak to the people who will use the dashboard and ask what they would do when a number goes up or down. Give priority to measures that lead to an action, such as investigating an order that has missed its dispatch window."
      ],
      [
        "Make the numbers understandable",
        "Each metric needs a clear definition, a time range, and an owner. If a metric updates once a day, show when the data was last refreshed. Give users a way to see the records behind a total when they need to investigate."
      ],
      [
        "Watch someone use it",
        "Give a team member a realistic task and watch where they pause or ask for help. Test the view on the screen they use at work. Use what you learn to improve headings, defaults, and the order of information."
      ]
    ]
  }
]'::jsonb),
  ('contact', '{
  "email": "",
  "phone": "+92 334 6681017",
  "whatsapp": "923346681017",
  "address": "",
  "hours": "",
  "facebook": "",
  "instagram": "",
  "x": ""
}'::jsonb);
