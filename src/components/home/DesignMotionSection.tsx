"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function DesignMotionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.to(".motion-card", {
        xPercent: -70,
        rotate: (index) => (index % 2 === 0 ? -8 : 8),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="light-section relative min-h-screen overflow-hidden py-28 md:py-40"
    >
      <div className="section-container">
        <h2 className="max-w-6xl text-[17vw] font-semibold uppercase leading-[0.78] tracking-[-0.11em] text-black md:text-[11vw]">
          Design in motion
        </h2>
      </div>

      <div className="mt-20 flex w-max gap-6 pl-[8vw]">
        {Array.from({ length: 6 }).map((_, index) => (
          <article
            key={index}
            className="motion-card flex h-[52vh] w-[68vw] max-w-[580px] items-center justify-center rounded-[2rem] bg-black text-white md:w-[36vw]"
          >
            <div className="object-placeholder h-[42%] w-[42%]" />
          </article>
        ))}
      </div>
    </section>
  );
}