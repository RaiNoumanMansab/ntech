"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  ["Discover", "Define the problem, users and business requirements."],
  ["Design", "Review workflows and prototypes before development."],
  ["Build", "Develop in stages so your team can review progress."],
  ["Test", "Validate core workflows, performance and reliability."],
  ["Launch", "Roll out the software and support your team through the transition."],
];

export default function ProcessTimeline() {
  const timeline = useRef<HTMLOListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const list = timeline.current;
    if (!list || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.15) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.15 });

    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <ol className="steps" role="list" ref={timeline} data-visible={visible}>
      {steps.map(([title, description], index) => (
        <li key={title}>
          <span className="step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
