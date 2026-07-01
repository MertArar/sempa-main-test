"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const aboutText =
  "Trionn is an independent digital studio crafting meaningful brand experiences through strategy, design, and technology.";

const darkColor = { r: 48, g: 48, b: 48 };
const lightColor = { r: 205, g: 205, b: 205 };

function getMixedColor(progress: number) {
  const r = Math.round(darkColor.r + (lightColor.r - darkColor.r) * progress);
  const g = Math.round(darkColor.g + (lightColor.g - darkColor.g) * progress);
  const b = Math.round(darkColor.b + (lightColor.b - darkColor.b) * progress);

  return `rgb(${r}, ${g}, ${b})`;
}

export function AboutRevealSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const chars = gsap.utils.toArray<HTMLElement>(".about-char");

      chars.forEach((char) => {
        char.style.color = getMixedColor(0);
      });

      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 86%",
        end: "top 16%",
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const total = chars.length;
          const revealWindow = 0.26;

          chars.forEach((char, index) => {
            const start =
              (index / Math.max(total - 1, 1)) * (1 - revealWindow);

            const charProgress = gsap.utils.clamp(
              0,
              1,
              (progress - start) / revealWindow,
            );

            char.style.color = getMixedColor(charProgress);
          });
        },
      });

      ScrollTrigger.refresh();

      return () => {
        trigger.kill();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] overflow-hidden bg-[#050505] text-white"
    >
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <span className="absolute left-[9.8vw] top-[58.5%] h-px w-[68vw] bg-white/[0.055]" />
        <span className="absolute left-[26vw] top-[30%] h-px w-[48vw] rotate-[-13deg] bg-white/[0.045]" />
        <span className="absolute left-[39vw] top-[18%] h-[58vh] w-px rotate-[-24deg] bg-white/[0.04]" />
        <span className="absolute right-[9vw] bottom-[8%] h-[18vh] w-px rotate-[19deg] bg-white/[0.04]" />

        <span className="absolute left-[32.1vw] bottom-[25.5%] h-11 w-px rotate-[8deg] bg-orange-400/70" />
        <span className="absolute left-[20.4vw] bottom-[5.5%] h-8 w-px rotate-[-28deg] bg-orange-500/50" />
        <span className="absolute right-[19vw] top-[22%] h-[2px] w-[2px] rounded-full bg-orange-400/45" />
        <span className="absolute left-[8%] top-[28%] h-[2px] w-[2px] rounded-full bg-orange-400/40" />
      </div>

      <div className="pointer-events-none absolute left-[52%] top-[47%] h-[560px] w-[440px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14]">
        <div className="absolute left-[34%] top-[12%] h-[56%] w-[24%] rotate-[-18deg] rounded-[18px] border border-white/[0.13] bg-black/20" />
        <div className="absolute left-[50%] top-[15%] h-[66%] w-[24%] rotate-[14deg] rounded-[18px] border border-white/[0.13] bg-black/20" />
        <div className="absolute left-[28%] top-[58%] h-[18%] w-[48%] rotate-[-9deg] rounded-[16px] border border-white/[0.1] bg-black/20" />
        <div className="absolute left-[36%] top-[70%] h-[17%] w-[46%] rotate-[-13deg] rounded-[16px] border border-white/[0.08] bg-black/20" />
      </div>

      <div className="relative z-10 min-h-[100svh] px-[30px]">
        <p className="absolute left-[30px] top-[21.8vh] text-[14px] font-medium uppercase leading-none tracking-[-0.035em] text-[#c7c7c7]">
          About
        </p>

        <h2 className="absolute left-1/2 top-[21vh] w-[min(82vw,1510px)] -translate-x-1/2 text-center text-[clamp(58px,4.65vw,92px)] font-medium leading-[0.985] tracking-[-0.083em]">
          {aboutText.split("").map((char, index) => {
            if (char === " ") {
              return <span key={index}> </span>;
            }

            return (
              <span key={index} className="about-char inline">
                {char}
              </span>
            );
          })}
        </h2>

        <div className="absolute left-[9.8vw] top-[67.8vh]">
          <p className="max-w-[270px] text-[13px] font-medium uppercase leading-[1.03] tracking-[-0.045em] text-[#c7c7c7]">
            We design for longevity
            <br />
            clarity first, craft always,
            <br />
            built to scale.
          </p>
        </div>

        <div className="absolute left-[66.6vw] top-[67.8vh]">
          <p className="max-w-[430px] text-[18px] font-medium leading-[1.08] tracking-[-0.055em] text-[#c7c7c7]">
            Our mission is to make technology feel human by designing digital
            products that are intuitive, purposeful, and meaningful to people.
          </p>

          <a
            href="#"
            className="mt-[78px] inline-flex w-[178px] items-center justify-between border-b border-white/52 pb-[9px] text-[11px] uppercase tracking-[0.18em] text-[#c7c7c7]"
          >
            <span>More about us</span>
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}