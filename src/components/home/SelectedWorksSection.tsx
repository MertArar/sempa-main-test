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
    image: "/img2.jpg",
    title: "Nexa Systems",
    description:
      "Digital infrastructure for modern teams, products, and operations.",
  },
  {
    image: "/img3.jpg",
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
      const track = section.querySelector<HTMLElement>(".selected-works-track");
      const slides = gsap.utils.toArray<HTMLElement>(".selected-work-slide");

      if (!leftContent || !track || slides.length === 0) return;

      gsap.set(leftContent, { x: 0, autoAlpha: 1 });
      gsap.set(track, { x: 0, y: 180, autoAlpha: 0, force3D: true });

      gsap.set(".selected-work-card", {
        y: 120,
        rotateX: -18,
        scale: 0.96,
        transformOrigin: "bottom center",
        transformStyle: "preserve-3d",
      });

      const getLeftExit = () => {
        const rect = leftContent.getBoundingClientRect();
        return -(rect.right + window.innerWidth * 0.1);
      };

      const getTrackMove = () => {
        const slideWidth = slides[0].offsetWidth;
        return -slideWidth * (slides.length - 1);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 3.5}`,
          scrub: 1.35,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, {
        y: 0,
        autoAlpha: 1,
        duration: 0.75,
        ease: "power4.out",
      });

      tl.to(
        ".selected-work-card",
        {
          y: 0,
          rotateX: 0,
          scale: 1,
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
          duration: 1.2,
          ease: "none",
        },
        0.2,
      );

      tl.to(
        track,
        {
          x: getTrackMove,
          duration: 2.5,
          ease: "none",
        },
        0.72,
      );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="selected-works-section relative h-[100svh] overflow-hidden bg-[#eeeeee] text-[#3b3b3b]"
    >
      <div className="pointer-events-none absolute left-0 top-0 z-0 h-px w-full bg-[#d5d5d5]" />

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
          <span>→</span>
        </a>
      </div>

      <div className="selected-works-track absolute left-1/2 top-0 z-20 flex h-full w-max">
        {selectedWorks.map((work, index) => (
          <div
            key={`${work.title}-${index}`}
            className="selected-work-slide relative h-full w-[54vw] shrink-0 border-l border-[#d5d5d5]"
          >
            <article className="selected-work-card absolute left-[4vw] top-[21.2vh] w-[min(42.2vw,770px)]">
              <div className="relative aspect-[1.465/1] w-full overflow-hidden rounded-[6px] bg-[#d8d8d8] shadow-[0_24px_90px_rgba(0,0,0,0.12)]">
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  priority={index === 0}
                  sizes="43vw"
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
                  <span>→</span>
                </a>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}