const questions = [
  {
    question: "What kind of software can you build?",
    answer: "We build web and mobile apps, internal business systems, dashboards and AI automation. We can also connect tools you already use, such as a CRM, inventory system or help desk.",
  },
  {
    question: "Can you improve software we already use?",
    answer: "Yes. We start by looking at what already works, where your team gets stuck and how your systems share data. That helps us identify whether an integration, a feature update or a larger rebuild makes sense.",
  },
  {
    question: "How long does a project take?",
    answer: "The timeline depends on the features, integrations and approvals involved. Once we understand the scope, we can suggest a phased plan with milestones for review and launch.",
  },
  {
    question: "How do you estimate the cost?",
    answer: "We estimate after discussing what you want to build, who will use it and which systems it needs to connect to. If there are several ways to approach the work, we can outline what each option would include.",
  },
  {
    question: "What should I share in my first enquiry?",
    answer: "Tell us which problem you want to solve, who will use the software, and which tools your team already uses. If there’s a target launch date, include that too.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="shell grid scroll-mt-5 gap-5 py-[clamp(28px,5vw,58px)] min-[840px]:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)] min-[840px]:gap-10" aria-labelledby="faq-title">
      <header>
        <p className="eyebrow eyebrow-raised">FAQs</p>
        <h2 id="faq-title" className="mt-3 text-(length:--font-section-title) leading-tight">
          Questions Before <em className="text-accent not-italic">You Start?</em>
        </h2>
      </header>
      <div className="grid gap-2.5">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group rounded-xl border border-line bg-surface open:border-[#d6ae8e]">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-2.5 font-semibold text-ink hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
              {question}
              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-[#f7e4ca] font-medium text-accent" aria-hidden="true">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <p className="max-w-[67ch] px-4 pb-4 text-sm leading-relaxed text-muted">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
