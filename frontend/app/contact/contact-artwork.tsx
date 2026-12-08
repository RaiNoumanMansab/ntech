"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactArtwork() {
  const artwork = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = artwork.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    }, { threshold: 0.3 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <aside ref={artwork} className="min-w-0 self-center text-center">
      <div className="relative isolate mx-auto grid h-34 w-full max-w-84 place-items-center min-[821px]:h-46" aria-hidden="true">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse,#dfb78b52,transparent_68%)]" />
        <div className="absolute h-20 w-62 -rotate-12 rounded-[50%] border border-accent/25">
          <span className={`absolute top-0 left-0 size-2.5 rounded-full bg-[#ffd694] shadow-[0_0_10px_2px_#d89252] [offset-path:ellipse(50%_50%_at_50%_50%)] ${visible ? "motion-safe:animate-[orbital-travel_4s_linear_1]" : ""}`} />
        </div>
        <div className="absolute h-23 w-54 rotate-12 rounded-[50%] border border-[#b88c61]/45">
          <span className={`absolute top-0 left-0 size-2 rounded-full bg-[#e6b7e4] shadow-[0_0_9px_2px_#a65e9d] [offset-path:ellipse(50%_50%_at_50%_50%)] [offset-distance:50%] ${visible ? "motion-safe:animate-[orbital-travel_4s_linear_-2s_1.5_reverse]" : ""}`} />
        </div>
        <div className={`relative -rotate-6 ${visible ? "motion-safe:animate-[tech-logo-float_2.4s_ease-in-out_2]" : ""}`}>
          <div className="absolute inset-0 translate-x-3 translate-y-2 rounded-xl border border-[#b88c61]/45 bg-[#edd8c1]" />
          <div className="relative grid w-40 gap-2.5 rounded-xl border border-[#896078] bg-linear-to-br from-[#71495f] to-[#432b43] px-5 py-4.5">
            <div className="h-1.5 w-7 rounded-full bg-champagne" />
            <div className="h-1 w-full rounded-full bg-on-dark/55" />
            <div className="h-1 w-2/3 rounded-full bg-on-dark/35" />
            <div className="absolute -bottom-1.5 left-5 size-3 rotate-45 border-r border-b border-[#896078] bg-[#593a51]" />
          </div>
        </div>
      </div>
      <p className="mx-auto max-w-[30ch] text-sm leading-relaxed text-muted">
        Share your goal, any tools you already use, and your ideal timeline.
      </p>
    </aside>
  );
}
