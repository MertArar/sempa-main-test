"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const marqueeItems = ["INSPIRE", "INNOVATE", "IMPACT"];

gsap.registerPlugin(ScrollTrigger);

export function ImpactMarquee() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const stripes = gsap.utils.toArray<HTMLElement>(".impact-transition-stripe");

      gsap.set(stripes, {
        scaleY: 0,
        transformOrigin: "bottom center",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=260%",
          scrub: 1.4,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to({}, { duration: 0.9 });

      tl.to(stripes, {
        scaleY: 1,
        ease: "none",
        duration: 1.45,
        stagger: {
          each: 0.22,
          from: "start",
        },
      });

      tl.to({}, { duration: 0.35 });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="impact-marquee-section relative min-h-[100svh] overflow-hidden bg-[#050505] text-white"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_47%,rgba(255,255,255,0.035),transparent_25%),linear-gradient(to_bottom,rgba(255,255,255,0.01),rgba(0,0,0,0)_40%,rgba(0,0,0,0.34))]" />

      <div className="pointer-events-none absolute inset-0 z-10 opacity-70">
        <span className="absolute left-[14vw] top-[18vh] h-[2px] w-[2px] rounded-full bg-orange-500/40" />
        <span className="absolute left-[27vw] top-[11vh] h-[2px] w-[2px] rounded-full bg-orange-500/35" />
        <span className="absolute right-[19vw] top-[16vh] h-[2px] w-[2px] rounded-full bg-orange-500/35" />
        <span className="absolute right-[10vw] top-[33vh] h-[2px] w-[2px] rounded-full bg-orange-500/35" />
        <span className="absolute left-[23vw] bottom-[9vh] h-[2px] w-[2px] rounded-full bg-orange-500/30" />
        <span className="absolute right-[20vw] bottom-[14vh] h-[2px] w-[2px] rounded-full bg-orange-500/30" />
      </div>

      <p className="absolute left-[9.8vw] top-[16.4vh] z-20 max-w-[210px] text-[15px] font-medium uppercase leading-[0.98] tracking-[-0.048em] text-[#d2d2d2]">
        Focused vision.
        <br />
        Measured execution.
      </p>

      <div className="pointer-events-none absolute left-1/2 top-[46.8%] z-10 h-[650px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.58]">
        <div className="absolute left-[38%] top-[7%] h-[42%] w-[24%] rotate-[-7deg] rounded-[18px] border border-white/[0.055] bg-[linear-gradient(115deg,rgba(255,255,255,0.13),rgba(255,255,255,0.025)_35%,rgba(0,0,0,0.7)_66%)] shadow-[0_0_64px_rgba(255,255,255,0.045)]" />

        <div className="absolute left-[54%] top-[0%] h-[49%] w-[24%] rotate-[10deg] rounded-[18px] border border-white/[0.055] bg-[linear-gradient(115deg,rgba(255,255,255,0.12),rgba(255,255,255,0.025)_35%,rgba(0,0,0,0.72)_66%)] shadow-[0_0_60px_rgba(255,255,255,0.045)]" />

        <div className="absolute left-[34%] top-[44%] h-[43%] w-[24%] rotate-[8deg] rounded-[18px] border border-white/[0.05] bg-[linear-gradient(115deg,rgba(255,255,255,0.095),rgba(255,255,255,0.02)_35%,rgba(0,0,0,0.76)_66%)] shadow-[0_0_56px_rgba(255,255,255,0.035)]" />

        <div className="absolute left-[48%] top-[48%] h-[46%] w-[24%] rotate-[10deg] rounded-[18px] border border-white/[0.045] bg-[linear-gradient(115deg,rgba(255,255,255,0.075),rgba(255,255,255,0.018)_35%,rgba(0,0,0,0.78)_66%)] shadow-[0_0_48px_rgba(255,255,255,0.03)]" />

        <div className="absolute left-[27%] top-[26%] h-[20%] w-[42%] rotate-[7deg] rounded-[16px] border border-white/[0.045] bg-[linear-gradient(110deg,rgba(255,255,255,0.08),rgba(0,0,0,0.68))]" />

        <div className="absolute left-[58%] top-[31%] h-[18%] w-[34%] rotate-[-16deg] rounded-[16px] border border-white/[0.04] bg-[linear-gradient(110deg,rgba(255,255,255,0.065),rgba(0,0,0,0.72))]" />

        <span className="absolute left-[55%] top-[7%] h-[9%] w-[2px] rotate-[9deg] rounded-full bg-orange-500/70 shadow-[0_0_16px_rgba(255,90,24,0.45)]" />
        <span className="absolute left-[39%] top-[21%] h-[8%] w-[2px] rotate-[7deg] rounded-full bg-orange-500/60 shadow-[0_0_14px_rgba(255,90,24,0.35)]" />
      </div>

      <div className="absolute left-0 top-[52.2%] z-20 w-full -translate-y-1/2 overflow-hidden">
        <div className="impact-marquee-track flex w-max items-center">
          {Array.from({ length: 6 }).map((_, groupIndex) => (
            <div
              key={groupIndex}
              className="flex shrink-0 items-center whitespace-nowrap"
            >
              {marqueeItems.map((item) => (
                <div key={`${groupIndex}-${item}`} className="flex items-center">
                  <span className="px-[4.25vw] text-[clamp(92px,7.45vw,150px)] font-medium uppercase leading-none tracking-[-0.085em] text-[#d2d2d2]">
                    {item}
                  </span>

                  <span className="px-[1.4vw] text-[clamp(44px,3.1vw,64px)] font-light leading-none tracking-[-0.08em] text-[#9a9a9a]">
                    +
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="absolute bottom-[9.7vh] left-1/2 z-20 -translate-x-1/2 text-[15px] font-medium uppercase leading-none tracking-[-0.05em] text-[#d2d2d2]">
        ✦ From idea to outcome.
      </p>

      <div className="pointer-events-none absolute inset-0 z-[80] flex flex-col-reverse overflow-hidden">
        <div className="impact-transition-stripe h-1/4 w-full origin-bottom scale-y-0 bg-[#D2D2D2]" />
        <div className="impact-transition-stripe h-1/4 w-full origin-bottom scale-y-0 bg-[#D2D2D2]" />
        <div className="impact-transition-stripe h-1/4 w-full origin-bottom scale-y-0 bg-[#D2D2D2]" />
        <div className="impact-transition-stripe h-1/4 w-full origin-bottom scale-y-0 bg-[#D2D2D2]" />
      </div>

      <style jsx>{`
        .impact-marquee-track {
          animation: impactMarquee 64s linear infinite;
          will-change: transform;
        }

        @keyframes impactMarquee {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .impact-marquee-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}