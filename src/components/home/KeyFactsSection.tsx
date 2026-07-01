"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export function KeyFactsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const heading = gsap.utils.toArray<HTMLElement>(".keyfacts-heading");
      const cards = gsap.utils.toArray<HTMLElement>(".keyfact-card");
      const partners = gsap.utils.toArray<HTMLElement>(".keyfacts-partners");

      gsap.set(heading, {
        y: 86,
        autoAlpha: 0,
        filter: "blur(10px)",
      });

      gsap.set(cards, {
        y: 230,
        z: -180,
        rotateX: -72,
        scale: 0.82,
        autoAlpha: 0,
        clipPath: "inset(0% 0% 100% 0%)",
        transformOrigin: "top center",
        transformStyle: "preserve-3d",
        filter: "blur(10px)",
        force3D: true,
      });

      gsap.set(".keyfact-card-left", {
        x: -90,
        rotateY: -12,
        rotateZ: -4,
      });

      gsap.set(".keyfact-card-center", {
        x: 0,
        rotateY: 0,
        rotateZ: 0,
      });

      gsap.set(".keyfact-card-right", {
        x: 90,
        rotateY: 12,
        rotateZ: 4,
      });

      gsap.set(partners, {
        y: 44,
        autoAlpha: 0,
        filter: "blur(8px)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 52%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(heading, {
        y: 0,
        autoAlpha: 1,
        filter: "blur(0px)",
        duration: 1.05,
        ease: "power4.out",
      });

      tl.to(
        cards,
        {
          x: 0,
          y: 0,
          z: 0,
          rotateX: 0,
          rotateY: 0,
          rotateZ: 0,
          scale: 1,
          autoAlpha: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          filter: "blur(0px)",
          duration: 1.25,
          ease: "power4.out",
          stagger: {
            each: 0.16,
            from: "center",
          },
        },
        "-=0.46",
      );

      tl.to(
        partners,
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          duration: 0.9,
          ease: "power4.out",
        },
        "-=0.54",
      );
    },
    { scope: sectionRef },
  );

  return (
        <section
        ref={sectionRef}
        className="keyfacts-section relative z-[100] -mt-[120svh] min-h-[148svh] overflow-hidden bg-[#D2D2D2] text-[#303030]"
      >
      <div className="relative min-h-[148svh] px-[30px]">
        <div className="keyfacts-heading invisible absolute left-1/2 top-[18.8vh] -translate-x-1/2 text-center">
          <h2 className="text-[clamp(64px,4.95vw,96px)] font-medium leading-[0.94] tracking-[-0.086em] text-[#303030]">
            Key facts
          </h2>

          <p className="mx-auto mt-[18px] max-w-[150px] text-[15px] font-medium leading-[0.96] tracking-[-0.055em] text-[#3a3a3a]">
            A snapshot of our
            <br />
            experience and impact.
          </p>
        </div>

        <div className="keyfacts-cards-scene absolute left-1/2 top-[42.1vh] flex w-[min(60.5vw,1160px)] -translate-x-1/2 items-start justify-between [perspective:1500px]">
          <article className="keyfact-card keyfact-card-left invisible relative h-[460px] w-[370px] overflow-hidden rounded-[5px] bg-[#111] text-white shadow-[0_24px_80px_rgba(0,0,0,0.12)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_38%,rgba(242,242,218,0.72),transparent_30%),linear-gradient(135deg,#16161b_0%,#535353_100%)]" />

            <div className="absolute inset-x-0 top-0 z-10 flex justify-between px-[38px] pt-[39px] text-[15px] font-medium uppercase leading-none tracking-[-0.045em] text-white/84">
              <span>Featured & awards</span>
            </div>

            <div className="absolute left-[29%] top-[11%] h-[235px] w-[150px] rounded-full bg-[radial-gradient(circle,#d4a65d_0%,#b56d2e_27%,transparent_65%)] opacity-70 blur-[17px]" />
            <div className="absolute left-[33%] top-[17%] h-[210px] w-[145px] rounded-[48%] bg-[radial-gradient(circle_at_50%_28%,#d9b26f_0%,#bb7b3d_30%,#473019_64%,transparent_72%)]" />
            <div className="absolute left-[39%] top-[32%] h-[245px] w-[92px] rounded-t-[48px] bg-[#a32332]" />
            <div className="absolute left-[29%] top-[45%] h-[92px] w-[42px] rotate-[-21deg] rounded-full bg-[#a32332]" />
            <div className="absolute left-[58%] top-[44%] h-[108px] w-[38px] rotate-[14deg] rounded-full bg-[#821f2b]" />

            <div className="absolute bottom-[38px] left-[38px] z-10">
              <strong className="block text-[28px] font-semibold italic tracking-[-0.08em] text-white">
                GSAP
              </strong>

              <p className="mt-[22px] max-w-[170px] text-[15px] font-medium leading-[0.98] tracking-[-0.055em] text-white/76">
                Featured on top design platforms worldwide.
              </p>
            </div>

            <strong className="absolute bottom-[31px] right-[31px] z-10 text-[48px] font-medium leading-none tracking-[-0.08em] text-white/82">
              50+
            </strong>
          </article>

          <article className="keyfact-card keyfact-card-center invisible flex h-[460px] w-[370px] flex-col items-center rounded-[5px] bg-[#deddd9] px-[50px] py-[39px] text-center">
            <p className="mb-[76px] text-[15px] font-medium uppercase leading-none tracking-[-0.045em] text-[#555]">
              Projects completed
            </p>

            <div className="flex h-[185px] w-[185px] items-center justify-center rounded-full bg-[#f8f8f8]">
              <strong className="text-[48px] font-medium leading-none tracking-[-0.078em] text-[#646464]">
                1.5K+
              </strong>
            </div>

            <p className="mt-auto max-w-[210px] text-[15px] font-medium leading-[0.98] tracking-[-0.055em] text-[#777]">
              90% of our clients seek our services for a second project.
            </p>
          </article>

          <article className="keyfact-card keyfact-card-right invisible relative h-[460px] w-[370px] origin-center overflow-hidden rounded-[5px] bg-[#25262c] text-white shadow-[0_24px_80px_rgba(0,0,0,0.12)]">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(0,0,0,0.18))]" />

            <p className="absolute right-[38px] top-[39px] z-10 text-[15px] font-medium uppercase leading-none tracking-[-0.045em] text-white/72">
              Our team members
            </p>

            <div className="absolute left-[37px] right-[37px] top-[92px] h-[215px] overflow-hidden bg-[#3d3f47]">
              <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.18)_0_9px,transparent_9px_24px)] opacity-44" />
              <div className="absolute left-1/2 top-[39%] h-[120px] w-[98px] -translate-x-1/2 -translate-y-1/2 rounded-[44%] bg-[radial-gradient(circle_at_50%_30%,#d8b26d_0%,#ba7d3c_32%,#3c3228_64%,transparent_72%)]" />
              <div className="absolute left-1/2 top-[65%] h-[112px] w-[150px] -translate-x-1/2 rounded-t-[46px] bg-[#17191f]" />
            </div>

            <p className="absolute bottom-[39px] left-[37px] z-10 max-w-[145px] text-[15px] font-medium leading-[0.95] tracking-[-0.055em] text-white/62">
              Different skills.
              <br />
              One standard.
            </p>

            <strong className="absolute bottom-[31px] right-[35px] z-10 text-[48px] font-medium leading-none tracking-[-0.08em] text-white/78">
              20+
            </strong>
          </article>
        </div>

        <div className="keyfacts-partners invisible absolute left-1/2 top-[98.5vh] w-[min(50vw,850px)] -translate-x-1/2 text-center">
          <p className="mb-[31px] text-[13px] font-medium uppercase leading-none tracking-[-0.04em] text-[#333]">
            Our business partners
          </p>

          <div className="flex items-center justify-between text-[15px] font-semibold leading-none tracking-[-0.05em] text-[#333]">
            <span>credible</span>
            <span>Yellowtail</span>
            <span>Luxury Presence</span>
            <span>technis</span>
            <span>OCKTO</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .keyfacts-section {
          isolation: isolate;
        }

        .keyfacts-heading,
        .keyfacts-partners,
        .keyfact-card {
          will-change: transform, opacity, filter, clip-path;
          backface-visibility: hidden;
        }

        .keyfacts-cards-scene {
          transform-style: preserve-3d;
        }

        .keyfact-card {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  );
}