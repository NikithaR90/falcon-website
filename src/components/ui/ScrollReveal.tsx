"use client";
import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    // Mark JS as active — CSS uses this to enable the hidden start state
    document.body.classList.add("reveal-ready");

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.add("in-view");
            obs.unobserve(target);
          }
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -40px 0px" }
    );

    // Skip the first section (hero) — animate every subsequent section
    const sections = Array.from(document.querySelectorAll("main section"));
    sections.slice(1).forEach((sec) => {
      const container = sec.querySelector<HTMLElement>(".container");
      const el = container ?? (sec as HTMLElement);
      el.setAttribute("data-reveal", "");
      obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  return null;
}
