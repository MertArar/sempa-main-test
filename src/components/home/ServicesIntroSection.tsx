"use client";

import { useRef } from "react";
import { services } from "@/data/home";
import { gsap, useGSAP } from "@/lib/gsap";

export function ServicesIntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".service-word",
        {
          yPercent: 100,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 45%",
            scrub: 1,
          },
        },
      );

      gsap.to(sectionRef.current, {
        backgroundColor: "#050505",
        color: "#f4f1ea",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center center",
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
      id="services"
      className="relative min-h-screen bg-[#e9e5dc] py-32 text-black md:py-44"
    >
      <div className="section-container">
        <p className="mb-16 max-w-md text-sm uppercase leading-7 tracking-[0.22em] opacity-50">
          Services built around the same visual and technical rhythm as the
          homepage flow.
        </p>

        <div className="space-y-3">
          {services.map((service) => (
            <div key={service} className="overflow-hidden">
              <h2 className="service-word text-[16vw] font-semibold uppercase leading-[0.82] tracking-[-0.1em] md:text-[10vw]">
                {service}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}