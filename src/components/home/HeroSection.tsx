"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const objectRef = useRef<HTMLDivElement | null>(null);
  const linesRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const intro = gsap.timeline({
        defaults: {
          ease: "power4.out",
          duration: 1.05,
        },
      });

      intro
        .from(".hero-title-line", {
          yPercent: 110,
          opacity: 0,
          stagger: 0.07,
        })
        .from(
          ".hero-cta",
          {
            y: 14,
            opacity: 0,
          },
          "-=0.65",
        )
        .from(
          ".hero-object",
          {
            y: 48,
            scale: 0.9,
            rotate: -4,
            opacity: 0,
          },
          "-=0.75",
        )
        .from(
          ".hero-info",
          {
            y: 18,
            opacity: 0,
          },
          "-=0.65",
        )
        .from(
          ".hero-bottom-note",
          {
            y: 12,
            opacity: 0,
          },
          "-=0.55",
        )
        .from(
          ".hero-scroll-dot",
          {
            scale: 0,
            opacity: 0,
          },
          "-=0.45",
        );

      gsap.to(".hero-title", {
        yPercent: -8,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "70% top",
          scrub: true,
        },
      });

      gsap.to(".hero-object", {
        yPercent: -16,
        rotate: 8,
        scale: 1.035,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-lines", {
        yPercent: -8,
        opacity: 0.13,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: sectionRef },
  );

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const object = objectRef.current;
    const lines = linesRef.current;

    if (!object || !lines) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(object, {
      x: x * 18,
      y: y * 12,
      rotateY: x * 6,
      rotateX: y * -4,
      duration: 0.8,
      ease: "power3.out",
    });

    gsap.to(lines, {
      x: x * -10,
      y: y * -7,
      duration: 1,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(objectRef.current, {
      x: 0,
      y: 0,
      rotateX: 0,
      rotateY: 0,
      duration: 0.85,
      ease: "power3.out",
    });

    gsap.to(linesRef.current, {
      x: 0,
      y: 0,
      duration: 0.85,
      ease: "power3.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#050505] text-white"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_44%,rgba(255,255,255,0.045),transparent_27%),linear-gradient(to_bottom,rgba(255,255,255,0.015),rgba(0,0,0,0)_34%,rgba(0,0,0,0.36))]" />

      <div
        ref={linesRef}
        className="hero-lines pointer-events-none absolute inset-0 opacity-[0.24]"
      >
        <span className="absolute left-0 top-[34%] h-px w-full rotate-[-12deg] bg-white/[0.08]" />
        <span className="absolute left-0 top-[55%] h-px w-full rotate-[-21deg] bg-white/[0.075]" />
        <span className="absolute left-[39%] top-0 h-full w-px rotate-[23deg] bg-white/[0.075]" />
        <span className="absolute left-[54%] top-0 h-full w-px rotate-[31deg] bg-white/[0.07]" />
        <span className="absolute left-0 bottom-[9%] h-px w-full rotate-[-4deg] bg-white/[0.07]" />

        <span className="absolute right-[24%] top-[25%] h-[1px] w-14 rotate-[-13deg] bg-orange-500/70" />
        <span className="absolute right-[32%] top-[47%] h-[1px] w-10 rotate-[-22deg] bg-blue-400/60" />
        <span className="absolute left-[15%] top-[19%] h-[2px] w-[2px] rounded-full bg-orange-400/50" />
        <span className="absolute left-[32%] top-[11%] h-[2px] w-[2px] rounded-full bg-orange-400/45" />
        <span className="absolute right-[18%] bottom-[25%] h-[2px] w-[2px] rounded-full bg-orange-400/35" />
      </div>

      <div className="relative z-10 min-h-[100svh] px-[30px] pb-[30px] pt-[clamp(132px,17vh,185px)]">
        <div className="hero-title relative z-20 w-[min(760px,calc(100vw-60px))]">
          <h1 className="text-[clamp(68px,6.7vw,122px)] font-medium leading-[0.92] tracking-[-0.078em] text-white/78">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-title-line block whitespace-nowrap">
                Designed to
              </span>
            </span>

            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-title-line block whitespace-nowrap">
                mean impact.
              </span>
            </span>
          </h1>

          <a
            href="#contact"
            className="hero-cta mt-[34px] inline-flex w-[178px] items-center justify-between border-b border-white/46 pb-[9px] text-[11px] uppercase tracking-[0.18em] text-white/66"
          >
            <span>Start a project</span>
            <span>→</span>
          </a>
        </div>

        <div className="hero-object pointer-events-none absolute left-[53.5%] top-[48%] z-10 h-[min(60vh,620px)] w-[min(32vw,500px)] min-w-[360px] -translate-x-1/2 -translate-y-1/2">
          <div
            ref={objectRef}
            className="relative h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="absolute left-[34%] top-[17%] h-[48%] w-[23%] rotate-[-18deg] rounded-[18px] border border-white/[0.055] bg-[linear-gradient(118deg,rgba(255,255,255,0.16),rgba(255,255,255,0.035)_32%,rgba(0,0,0,0.62)_58%,rgba(255,255,255,0.05))] shadow-[0_0_70px_rgba(255,255,255,0.055)]" />

            <div className="absolute left-[50%] top-[11%] h-[59%] w-[24%] rotate-[14deg] rounded-[18px] border border-white/[0.055] bg-[linear-gradient(118deg,rgba(255,255,255,0.16),rgba(255,255,255,0.03)_32%,rgba(0,0,0,0.66)_58%,rgba(255,255,255,0.05))] shadow-[0_0_78px_rgba(255,255,255,0.05)]" />

            <div className="absolute left-[37%] top-[31%] h-[27%] w-[40%] rotate-[-10deg] rounded-full bg-[radial-gradient(circle,rgba(255,75,20,0.98),rgba(255,75,20,0.26)_38%,transparent_72%)] blur-[22px]" />

            <div className="absolute left-[43%] top-[24%] h-[31%] w-[22%] rotate-[16deg] rounded-full bg-[radial-gradient(circle,rgba(255,115,32,0.58),rgba(255,115,32,0.15)_38%,transparent_72%)] blur-[12px]" />

            <div className="absolute left-[26%] top-[54%] h-[18%] w-[45%] rotate-[-8deg] rounded-[16px] border border-white/[0.045] bg-[linear-gradient(110deg,rgba(255,255,255,0.075),rgba(0,0,0,0.62))]" />

            <div className="absolute left-[36%] top-[68%] h-[18%] w-[46%] rotate-[-12deg] rounded-[16px] border border-white/[0.04] bg-[linear-gradient(110deg,rgba(255,255,255,0.06),rgba(0,0,0,0.72))]" />

            <div className="absolute left-[29%] top-[26%] h-[61%] w-[52%] rotate-[17deg] border-l border-r border-white/[0.07]" />

            <span className="absolute left-[43%] top-[29%] h-[22%] w-[2px] rotate-[19deg] rounded-full bg-white/76 shadow-[0_0_20px_rgba(255,255,255,0.42)]" />
            <span className="absolute left-[57%] top-[58%] h-[17%] w-[2px] rotate-[-20deg] rounded-full bg-white/58 shadow-[0_0_16px_rgba(255,255,255,0.35)]" />
            <span className="absolute left-[58%] top-[22%] h-[19%] w-[2px] rotate-[17deg] rounded-full bg-orange-400/70 shadow-[0_0_20px_rgba(255,90,24,0.45)]" />
          </div>
        </div>

        <div className="hero-info absolute bottom-[7.5%] right-[4.7%] z-20 hidden w-[252px] md:block">
          <div className="mb-[22px] grid grid-cols-[92px_1fr] overflow-hidden border border-white/[0.09] text-[10px] uppercase tracking-[-0.02em] text-white/66">
            <div className="flex h-[70px] flex-col items-center justify-center gap-1 border-r border-white/[0.09]">
              <span className="text-[24px] leading-none">◉</span>
              <span>Est. 2012</span>
            </div>

            <div className="flex h-[70px] items-center px-4 leading-[1.12]">
              14+ years shaping digital direction.
            </div>
          </div>

          <p className="text-[18px] leading-[1.08] tracking-[-0.048em] text-white/70">
            Websites, AI products, brands, and systems built for clarity, scale
            and impact.
          </p>
        </div>

        <div className="hero-bottom-note absolute bottom-[29px] left-1/2 z-20 hidden -translate-x-1/2 text-center text-[11px] uppercase leading-[1.18] tracking-[-0.02em] text-white/70 md:block">
          <span>Hold to&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; blast</span>
          <br />
          <span>Dare ⚡ to touch the lines.</span>
        </div>

        <div className="hero-scroll-dot absolute bottom-[26px] left-[32px] z-20 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-white/32 text-[9px] text-white/42">
          ↓
        </div>
      </div>
    </section>
  );
}