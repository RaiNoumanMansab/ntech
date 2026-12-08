export const posts = [
  {
    slug: "first-workflow-to-automate",
    category: "Automation",
    title: "How to choose your first workflow to automate",
    summary: "Find the repetitive task worth automating, map its exceptions, and measure what changes.",
    sections: [
      ["Start with a task you can observe", "Pick a task your team does often and watch it happen from start to finish. Record how long each step takes, where information gets copied, and where someone has to wait for a reply. An order confirmation or a weekly stock report is a good candidate because it has a clear start and finish."],
      ["Write down the exceptions", "Ask the person doing the work what happens when a record is missing, an order changes, or a customer responds late. Automate the predictable path and route unusual cases to someone who can resolve them. Give that person the information they need to make the decision."],
      ["Run a small pilot", "Start with one team or one queue. Compare turnaround time, manual corrections, and missed handoffs with your baseline. Keep the original process available during the pilot so the team can recover quickly if an exception slips through."],
    ],
  },
  {
    slug: "build-or-buy-business-software",
    category: "Software Strategy",
    title: "Build or buy? A guide to choosing business software",
    summary: "Compare the cost of adapting your workflow with the cost of building and maintaining your own tools.",
    sections: [
      ["Test your real workflow", "List the three tasks a team must complete on a busy day. Run those tasks through each product demo using realistic sample data. Ask your team where they would need a spreadsheet, a manual approval, or a second tool to finish the job."],
      ["Compare the ongoing costs", "For a packaged product, count licenses, integrations, migration, and training. For a custom build, include hosting, maintenance, support, and future changes. Use a common time period and check how each option handles growth in users or transaction volume."],
      ["Consider buying the basics", "A standard tool may cover billing or authentication while a custom component handles your specialized workflow. Before combining tools, check how they exchange data and which system owns each record."],
    ],
  },
  {
    slug: "design-a-dashboard-teams-use",
    category: "Product Design",
    title: "Designing a dashboard your team will actually use",
    summary: "Build around the decisions people make every day, from spotting stock issues to clearing a backlog.",
    sections: [
      ["Ask what decision comes next", "Speak to the people who will use the dashboard and ask what they would do when a number goes up or down. Give priority to measures that lead to an action, such as investigating an order that has missed its dispatch window."],
      ["Make the numbers understandable", "Each metric needs a clear definition, a time range, and an owner. If a metric updates once a day, show when the data was last refreshed. Give users a way to see the records behind a total when they need to investigate."],
      ["Watch someone use it", "Give a team member a realistic task and watch where they pause or ask for help. Test the view on the screen they use at work. Use what you learn to improve headings, defaults, and the order of information."],
    ],
  },
];
