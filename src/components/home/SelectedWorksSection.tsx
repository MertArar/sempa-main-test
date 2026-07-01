"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const selectedWorks = [
  {
    image: "/img1.jpg",
    title: "MyWorker AI",
    description:
      "AI platform simplifying hiring, management, and workforce scaling.",
  },
  {
    image: "/img1.jpg",
    title: "Nexa Systems",
    description:
      "Digital infrastructure for modern teams, products, and operations.",
  },
  {
    image: "/img1.jpg",
    title: "Urban Flow",
    description:
      "A product experience designed for scale, clarity, and daily use.",
  },
];

export function SelectedWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const leftContent = section.querySelector<HTMLElement>(
        ".selected-works-left",
      );

      const centerDivider = section.querySelector<HTMLElement>(
        ".selected-works-center-divider",
      );

      const rail = section.querySelector<HTMLElement>(".selected-works-rail");

      const cards = gsap.utils.toArray<HTMLElement>(".selected-work-card");

      if (!leftContent || !centerDivider || !rail || cards.length === 0) return;

      gsap.set(leftContent, {
        x: 0,
        autoAlpha: 1,
        force3D: true,
      });

      gsap.set(centerDivider, {
        x: 0,
        force3D: true,
      });

      gsap.set(rail, {
        x: 0,
        y: 230,
        rotateX: -18,
        scale: 0.96,
        autoAlpha: 0,
        transformOrigin: "bottom center",
        transformStyle: "preserve-3d",
        force3D: true,
      });

      gsap.set(cards, {
        transformStyle: "preserve-3d",
        force3D: true,
      });

      gsap.set(".selected-work-image-frame", {
        clipPath: "inset(12% 0% 0% 0%)",
        filter: "blur(8px)",
      });

      const getLeftExit = () => {
        const rect = leftContent.getBoundingClientRect();
        return -(rect.right + window.innerWidth * 0.12);
      };

      const getDividerExit = () => {
        return -window.innerWidth * 0.56;
      };

      const getRailMove = () => {
        const firstCard = cards[0];
        const lastCard = cards[cards.length - 1];

        const firstLeft = firstCard.offsetLeft;
        const lastLeft = lastCard.offsetLeft;

        return -(lastLeft - firstLeft);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 3.8}`,
          scrub: 1.45,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(rail, {
        y: 0,
        rotateX: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.85,
        ease: "power4.out",
      });

      tl.to(
        ".selected-work-image-frame",
        {
          clipPath: "inset(0% 0% 0% 0%)",
          filter: "blur(0px)",
          duration: 0.85,
          ease: "power4.out",
        },
        0,
      );

      tl.to(
        leftContent,
        {
          x: getLeftExit,
          autoAlpha: 0,
          duration: 1.25,
          ease: "none",
        },
        0.18,
      );

      tl.to(
        centerDivider,
        {
          x: getDividerExit,
          duration: 1.25,
          ease: "none",
        },
        0.18,
      );

      tl.to(
        rail,
        {
          x: getRailMove,
          duration: 2.4,
          ease: "none",
        },
        0.72,
      );

      tl.to({}, { duration: 0.35 });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="selected-works-section relative min-h-[100svh] overflow-hidden bg-[#eeeeee] text-[#3b3b3b]"
    >
      <div className="pointer-events-none absolute left-0 top-0 z-0 h-px w-full bg-[#d5d5d5]" />

      <div className="selected-works-center-divider pointer-events-none absolute left-1/2 top-0 z-0 h-full w-px -translate-x-1/2 bg-[#d5d5d5]" />

      <div className="relative h-[100svh] w-full overflow-hidden px-[30px]">
        <div className="selected-works-left absolute left-[12.7vw] top-[47.5vh] z-10 -translate-y-1/2">
          <h2 className="max-w-[640px] text-[clamp(66px,4.85vw,98px)] font-medium leading-[0.94] tracking-[-0.088em] text-[#3f3f3f]">
            Selected work
            <br />& explorations
          </h2>

          <a
            href="/projects"
            className="group mt-[58px] flex w-[198px] items-center justify-between border-b border-[#555]/70 pb-[10px] font-mono text-[13px] uppercase leading-none tracking-[-0.045em] text-[#414141]"
          >
            <span>View all projects</span>

            <span className="translate-y-[-1px] transition-transform duration-300 group-hover:translate-x-[5px]">
              →
            </span>
          </a>
        </div>

        <div className="selected-works-window absolute left-[53.8vw] top-[21.2vh] z-20 w-[46vw] overflow-visible [perspective:1600px]">
          <div className="selected-works-rail flex w-max items-start gap-[8vw]">
            {selectedWorks.map((work, index) => (
              <article
                key={`${work.title}-${index}`}
                className="selected-work-card w-[min(42.2vw,770px)] shrink-0"
              >
                <div className="selected-work-image-frame relative aspect-[1.465/1] w-full overflow-hidden rounded-[6px] bg-[#d8d8d8] shadow-[0_24px_90px_rgba(0,0,0,0.12)]">
                  <Image
                    src={work.image}
                    alt={work.title}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 1024px) 90vw, 43vw"
                    className="object-cover"
                  />

                  <div className="pointer-events-none absolute inset-[32px] border border-white/45" />
                </div>

                <div className="mt-[24px] grid grid-cols-[1fr_178px] gap-[40px]">
                  <div>
                    <h3 className="text-[clamp(28px,1.72vw,36px)] font-medium leading-[0.95] tracking-[-0.075em] text-[#3d3d3d]">
                      {work.title}
                    </h3>

                    <p className="mt-[16px] max-w-[330px] text-[15px] font-medium leading-[1.04] tracking-[-0.055em] text-[#4f4f4f]">
                      {work.description}
                    </p>
                  </div>

                  <a
                    href="/projects"
                    className="group mt-[55px] flex items-center justify-between border-b border-[#555]/70 pb-[10px] font-mono text-[13px] uppercase leading-none tracking-[-0.045em] text-[#414141]"
                  >
                    <span>Explore project</span>

                    <span className="translate-y-[-1px] transition-transform duration-300 group-hover:translate-x-[5px]">
                      →
                    </span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .selected-works-section {
          isolation: isolate;
        }

        .selected-works-left,
        .selected-works-center-divider,
        .selected-works-rail,
        .selected-work-card,
        .selected-work-image-frame {
          will-change: transform, opacity, filter, clip-path;
          backface-visibility: hidden;
        }

        .selected-works-rail {
          transform-style: preserve-3d;
        }

        .selected-work-card {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
}