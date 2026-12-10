"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function TeamReveal({ children, className }: { children: ReactNode; className: string }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const cards = list.current?.querySelectorAll<HTMLLIElement>(":scope > li");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!cards?.length || motion.matches || typeof IntersectionObserver === "undefined") return;

    const animations = new Set<Animation>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }, index) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        const animation = target.animate(
          [{ opacity: 0.35, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 520, delay: Math.min(index, 3) * 90, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: 0.15 });

    cards.forEach((card) => observer.observe(card));
    const stop = () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    const onMotionChange = () => { if (motion.matches) stop(); };
    motion.addEventListener("change", onMotionChange);
    return () => {
      stop();
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <ul className={className} ref={list}>{children}</ul>;
}
