"use client";

import { useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { services } from "@/data/home";
import { gsap, useGSAP } from "@/lib/gsap";

export function ServicesStoneSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.to(".stone-object", {
        rotate: 28,
        yPercent: -8,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.from(".stone-card", {
        y: 80,
        opacity: 0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 55%",
          end: "center center",
          scrub: 1,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="dark-smoke relative min-h-screen overflow-hidden py-32 text-white md:py-44"
    >
      <div className="grid-lines opacity-20" />

      <div className="section-container relative z-10">
        <div className="mb-20 flex items-start justify-between gap-8">
          <SectionLabel className="text-white/45">Capabilities</SectionLabel>

          <p className="max-w-md text-right text-base leading-7 text-white/52">
            The real 3D model will be placed here later. The placeholder keeps
            the timing, scale and scroll rhythm ready.
          </p>
        </div>

        <div className="relative grid min-h-[72vh] place-items-center">
          <div className="stone-object object-placeholder h-[42vw] max-h-[560px] w-[42vw] max-w-[560px]" />

          <div className="absolute inset-0 grid content-end gap-4 md:grid-cols-4 md:items-end">
            {services.map((service, index) => (
              <article
                key={service}
                className="stone-card rounded-[1.4rem] border border-white/12 bg-white/[0.035] p-6 backdrop-blur-md"
              >
                <span className="mb-10 block text-xs uppercase tracking-[0.24em] text-white/38">
                  0{index + 1}
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.04em]">
                  {service}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}