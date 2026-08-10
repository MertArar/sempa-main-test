"use client";

import {
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import {
  gsap,
  useGSAP,
} from "@/lib/gsap";

import { Hero3D } from "./Hero3D";

export function HeroSection() {
  const sectionRef =
    useRef<HTMLElement | null>(
      null,
    );

  /*
   * Charge sırasında titreşecek wrapper.
   */
  const shakeRef =
    useRef<HTMLDivElement | null>(
      null,
    );

  const linesRef =
    useRef<HTMLDivElement | null>(
      null,
    );

  /*
   * Ürün hover alanı.
   */
  const productHoverRef =
    useRef<HTMLDivElement | null>(
      null,
    );

  /*
   * Three.js blast.
   */
  const blastRef =
    useRef(false);

  /*
   * Sol tık hâlâ basılı mı?
   */
  const pressedRef =
    useRef(false);

  /*
   * Blast bir kez tetiklendi mi?
   */
  const blastTriggeredRef =
    useRef(false);

  /*
   * Mouse basıldığı an.
   */
  const holdStartTimeRef =
    useRef<number | null>(
      null,
    );

  /*
   * Trionn tarzı vibration RAF.
   */
  const vibrationFrameRef =
    useRef<number | null>(
      null,
    );

  /*
   * Ürün üzerindeki mouse bilgisi.
   */
  const pointerRef =
    useRef({
      x: 0,
      y: 0,
      active: false,
    });

  /*
   * =====================================================
   * TRIONN CHARGE SETTINGS
   * =====================================================
   */

  /*
   * Trionn:
   * blast yaklaşık 0.5 saniye sonra başlıyor.
   */
  const CHARGE_DURATION = 0.5;

  /*
   * Trionn exact px değerini yayınlamamış.
   *
   * Bu nedenle çok küçük,
   * yüksek frekanslı titreşim kullanıyoruz.
   */
  const VIBRATION_X = 2.4;
  const VIBRATION_Y = 1.5;

  /*
   * Titreşim frekansı.
   *
   * Büyük değer =
   * küçük ama hızlı vibration.
   */
  const VIBRATION_SPEED = 78;

  /*
   * =====================================================
   * INTRO + SCROLL
   * =====================================================
   */

  useGSAP(
    () => {
      const intro =
        gsap.timeline({
          defaults: {
            ease: "power4.out",
            duration: 1.05,
          },
        });

      intro
        .from(
          ".hero-title-line",
          {
            yPercent: 110,
            opacity: 0,
            stagger: 0.07,
          },
        )

        .from(
          ".hero-cta",
          {
            y: 14,
            opacity: 0,
          },
          "-=0.65",
        )

        .from(
          ".hero-3d",
          {
            y: 36,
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

      /*
       * Title scroll.
       */
      gsap.to(
        ".hero-title",
        {
          yPercent: -8,
          opacity: 0.2,

          ease: "none",

          scrollTrigger: {
            trigger:
              sectionRef.current,

            start: "top top",
            end: "70% top",

            scrub: true,
          },
        },
      );

      /*
       * 3D scroll.
       */
      gsap.to(
        ".hero-3d",
        {
          yPercent: -5,

          ease: "none",

          scrollTrigger: {
            trigger:
              sectionRef.current,

            start: "top top",
            end: "bottom top",

            scrub: true,
          },
        },
      );

      /*
       * Background lines.
       */
      gsap.to(
        ".hero-lines",
        {
          yPercent: -8,
          opacity: 0.13,

          ease: "none",

          scrollTrigger: {
            trigger:
              sectionRef.current,

            start: "top top",
            end: "bottom top",

            scrub: true,
          },
        },
      );
    },

    {
      scope: sectionRef,
    },
  );

  /*
   * =====================================================
   * MOUSE MOVE
   * =====================================================
   */

  const handleMouseMove = (
    event: ReactMouseEvent<HTMLElement>,
  ) => {
    const sectionRect =
      event.currentTarget.getBoundingClientRect();

    const sectionX =
      (event.clientX -
        sectionRect.left) /
        sectionRect.width -
      0.5;

    const sectionY =
      (event.clientY -
        sectionRect.top) /
        sectionRect.height -
      0.5;

    gsap.to(
      linesRef.current,
      {
        x: sectionX * -10,
        y: sectionY * -7,

        duration: 1,

        ease: "power3.out",

        overwrite: "auto",
      },
    );

    /*
     * =====================================================
     * PRODUCT HOVER
     * =====================================================
     */

    const product =
      productHoverRef.current;

    if (!product) {
      return;
    }

    const productRect =
      product.getBoundingClientRect();

    const isInsideProduct =
      event.clientX >=
        productRect.left &&
      event.clientX <=
        productRect.right &&
      event.clientY >=
        productRect.top &&
      event.clientY <=
        productRect.bottom;

    if (!isInsideProduct) {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;

      pointerRef.current.active =
        false;

      return;
    }

    pointerRef.current.active =
      true;

    const productX =
      (event.clientX -
        productRect.left) /
        productRect.width -
      0.5;

    const productY =
      (event.clientY -
        productRect.top) /
        productRect.height -
      0.5;

    pointerRef.current.x =
      productX;

    pointerRef.current.y =
      productY;
  };

  /*
   * Hero dışına çıkınca hover reset.
   */
  const handleMouseLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;

    pointerRef.current.active =
      false;

    gsap.to(
      linesRef.current,
      {
        x: 0,
        y: 0,

        duration: 0.85,

        ease: "power3.out",

        overwrite: "auto",
      },
    );
  };

  /*
   * =====================================================
   * STOP VIBRATION
   * =====================================================
   */

  const stopVibration = () => {
    if (
      vibrationFrameRef.current !==
      null
    ) {
      cancelAnimationFrame(
        vibrationFrameRef.current,
      );

      vibrationFrameRef.current =
        null;
    }

    const target =
      shakeRef.current;

    if (!target) {
      return;
    }

    /*
     * Trionn release davranışı:
     *
     * 0.7s
     * cubic-bezier(0.25, 0.46, 0.45, 0.94)
     */
    target.style.transition =
      "transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)";

    target.style.transform =
      "translate3d(0px, 0px, 0px)";
  };

  /*
   * =====================================================
   * TRIONN STYLE CHARGE
   * =====================================================
   */

  const startCharge = () => {
    const target =
      shakeRef.current;

    if (!target) {
      return;
    }

    /*
     * Eski animation varsa kapat.
     */
    if (
      vibrationFrameRef.current !==
      null
    ) {
      cancelAnimationFrame(
        vibrationFrameRef.current,
      );
    }

    /*
     * Mouse down anını kaydet.
     */
    holdStartTimeRef.current =
      performance.now();

    blastTriggeredRef.current =
      false;

    /*
     * Charge sırasında CSS transition yok.
     *
     * Her frame transform'u
     * kendimiz yazıyoruz.
     */
    target.style.transition =
      "none";

    /*
     * =====================================================
     * RAF LOOP
     * =====================================================
     */

    const tick = (
      now: number,
    ) => {
      /*
       * Mouse artık basılı değilse
       * animasyon devam etmesin.
       */
      if (!pressedRef.current) {
        return;
      }

      const start =
        holdStartTimeRef.current;

      if (start === null) {
        return;
      }

      const elapsed =
        (now - start) / 1000;

      /*
       * =================================================
       * 0 - 0.5 SECOND
       * CHARGE VIBRATION
       * =================================================
       */

      if (
        elapsed <
        CHARGE_DURATION
      ) {
        /*
         * GSAP step shake değil.
         *
         * Trionn mantığı:
         * sx / sy sine wave'den geliyor.
         */

        const phase =
          elapsed *
          VIBRATION_SPEED;

        /*
         * X ve Y'yi biraz farklı
         * frekanslarda çalıştırıyoruz.
         *
         * Böylece mekanik sağ-sol zıplama
         * yerine vibration hissi oluşuyor.
         */
        const sx =
          Math.sin(phase) *
            VIBRATION_X +
          Math.sin(
            phase * 1.73,
          ) *
            0.55;

        const sy =
          Math.cos(
            phase * 1.31,
          ) *
            VIBRATION_Y;

        target.style.transform =
          `translate3d(${sx}px, ${sy}px, 0px)`;

        vibrationFrameRef.current =
          requestAnimationFrame(
            tick,
          );

        return;
      }

      /*
       * =================================================
       * 0.5 SECOND
       * BLAST START
       * =================================================
       */

      if (
        !blastTriggeredRef.current
      ) {
        blastTriggeredRef.current =
          true;

        /*
         * Mevcut çalışan Hero3D
         * blast sistemini tetikle.
         */
        blastRef.current =
          true;
      }

      /*
       * Blast başladığında
       * titreşimi merkeze geri getir.
       */
      target.style.transition =
        "transform 0.18s ease-out";

      target.style.transform =
        "translate3d(0px, 0px, 0px)";

      vibrationFrameRef.current =
        null;
    };

    vibrationFrameRef.current =
      requestAnimationFrame(
        tick,
      );
  };

  /*
   * =====================================================
   * LEFT CLICK DOWN
   * =====================================================
   */

  const handlePointerDown = (
    event: ReactPointerEvent<HTMLElement>,
  ) => {
    const target =
      event.target as HTMLElement;

    /*
     * CTA / input vb. alanlarda yok.
     */
    if (
      target.closest(
        "a, button, input, textarea, select, [data-no-blast]",
      )
    ) {
      return;
    }

    /*
     * Desktop:
     * sadece SOL TIK.
     */
    if (
      event.pointerType ===
        "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    if (
      pressedRef.current
    ) {
      return;
    }

    event.preventDefault();

    pressedRef.current =
      true;

    /*
     * Blast ilk anda kapalı.
     */
    blastRef.current =
      false;

    /*
     * Trionn charge başlat.
     */
    startCharge();

    try {
      event.currentTarget.setPointerCapture(
        event.pointerId,
      );
    } catch {
      /*
       * Desteklenmiyorsa sorun değil.
       */
    }
  };

  /*
   * =====================================================
   * RELEASE
   * =====================================================
   */

  const releaseBlast = () => {
    pressedRef.current =
      false;

    blastRef.current =
      false;

    blastTriggeredRef.current =
      false;

    holdStartTimeRef.current =
      null;

    /*
     * Vibration kapat.
     */
    stopVibration();
  };

  /*
   * =====================================================
   * GLOBAL RELEASE
   * =====================================================
   */

  useEffect(() => {
    const stop = () => {
      releaseBlast();
    };

    window.addEventListener(
      "pointerup",
      stop,
    );

    window.addEventListener(
      "pointercancel",
      stop,
    );

    window.addEventListener(
      "blur",
      stop,
    );

    return () => {
      window.removeEventListener(
        "pointerup",
        stop,
      );

      window.removeEventListener(
        "pointercancel",
        stop,
      );

      window.removeEventListener(
        "blur",
        stop,
      );

      if (
        vibrationFrameRef.current !==
        null
      ) {
        cancelAnimationFrame(
          vibrationFrameRef.current,
        );
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      onMouseMove={
        handleMouseMove
      }
      onMouseLeave={
        handleMouseLeave
      }
      onPointerDown={
        handlePointerDown
      }
      onPointerUp={
        releaseBlast
      }
      onPointerCancel={
        releaseBlast
      }
      className="
        relative
        min-h-[100svh]
        cursor-pointer
        overflow-hidden
        bg-[#090909]
      "
    >
      {/* ================================= */}
      {/* SHAKE WRAPPER */}
      {/* ================================= */}

      <div
        ref={shakeRef}
        className="
          relative
          min-h-[100svh]
          will-change-transform
        "
      >
        {/* ================================= */}
        {/* BACKGROUND LINES */}
        {/* ================================= */}

        <div
          ref={linesRef}
          className="
            hero-lines
            pointer-events-none
            absolute
            inset-0
            opacity-[0.24]
          "
        >
          <span className="absolute left-0 top-[34%] h-px w-full rotate-[-12deg] bg-white/[0.08]" />

          <span className="absolute left-0 top-[55%] h-px w-full rotate-[-21deg] bg-white/[0.075]" />

          <span className="absolute left-[39%] top-0 h-full w-px rotate-[23deg] bg-white/[0.075]" />

          <span className="absolute left-[54%] top-0 h-full w-px rotate-[31deg] bg-white/[0.07]" />

          <span className="absolute bottom-[9%] left-0 h-px w-full rotate-[-4deg] bg-white/[0.07]" />

          <span className="absolute right-[24%] top-[25%] h-[1px] w-14 rotate-[-13deg] bg-orange-500/70" />

          <span className="absolute right-[32%] top-[47%] h-[1px] w-10 rotate-[-22deg] bg-blue-400/60" />

          <span className="absolute left-[15%] top-[19%] h-[2px] w-[2px] rounded-full bg-orange-400/50" />

          <span className="absolute left-[32%] top-[11%] h-[2px] w-[2px] rounded-full bg-orange-400/45" />

          <span className="absolute bottom-[25%] right-[18%] h-[2px] w-[2px] rounded-full bg-orange-400/35" />
        </div>

        {/* ================================= */}
        {/* FULL HERO WEBGL */}
        {/* ================================= */}

        <div
          className="
            hero-3d
            pointer-events-none
            absolute
            inset-0
            z-10
          "
        >
          <Hero3D
            blastRef={
              blastRef
            }
            pointerRef={
              pointerRef
            }
          />
        </div>

        {/* ================================= */}
        {/* PRODUCT HOVER AREA */}
        {/* ================================= */}

        <div
          ref={
            productHoverRef
          }
          className="
            pointer-events-none
            absolute
            left-1/2
            top-[52%]
            z-10
            h-[46vh]
            w-[72vw]
            -translate-x-1/2
            -translate-y-1/2

            md:left-[62%]
            md:top-[49%]
            md:h-[62vh]
            md:w-[34vw]
          "
        />

        {/* ================================= */}
        {/* CONTENT */}
        {/* ================================= */}

        <div className="relative z-20 min-h-[100svh] px-[30px] pb-[30px] pt-[clamp(132px,17vh,185px)]">
          {/* TITLE */}

          <div className="hero-title relative z-20 w-[min(760px,calc(100vw-60px))]">
            <h1 className="text-[clamp(68px,6.7vw,122px)] font-medium leading-[0.92] tracking-[-0.078em] text-white/78">
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hero-title-line block whitespace-nowrap">
                  Pompa to
                </span>
              </span>

              <span className="block overflow-hidden pb-[0.04em]">
                <span className="hero-title-line block whitespace-nowrap">
                  pompa pompa.
                </span>
              </span>
            </h1>

            <a
              href="#contact"
              className="
                hero-cta
                mt-[34px]
                inline-flex
                w-[178px]
                cursor-pointer
                items-center
                justify-between
                border-b
                border-white/46
                pb-[9px]
                text-[11px]
                uppercase
                tracking-[0.18em]
                text-white/66
              "
            >
              <span>
                Hakkımızda
              </span>

              <span>
                →
              </span>
            </a>
          </div>

          {/* RIGHT INFO */}

          <div className="hero-info absolute bottom-[7.5%] right-[4.7%] z-20 hidden w-[252px] md:block">
            <div className="mb-[22px] grid grid-cols-[92px_1fr] overflow-hidden border border-white/[0.09] text-[10px] uppercase tracking-[-0.02em] text-white/66">
              <div className="flex h-[70px] flex-col items-center justify-center gap-1 border-r border-white/[0.09]">
                <span className="text-[24px] leading-none">
                  ◉
                </span>

                <span>
                  Est. 1972
                </span>
              </div>

              <div className="flex h-[70px] items-center px-4 leading-[1.12]">
                50+ years shaping industrial direction.
              </div>
            </div>

            <p className="text-[18px] leading-[1.08] tracking-[-0.048em] text-white/70">
              Industrial pumps and fluid systems engineered for reliability, efficiency, and performance.

            </p>
          </div>

          {/* HOLD NOTE */}

          <div className="hero-bottom-note pointer-events-none absolute bottom-[29px] left-1/2 z-20 hidden -translate-x-1/2 text-center text-[11px] uppercase leading-[1.18] tracking-[-0.02em] text-white/70 md:block">
            <span>
              Hold to
              &nbsp;&nbsp;&nbsp;&nbsp;
              blast
            </span>

            <br />

            <span>
              Dare ⚡ to break the structure.
            </span>
          </div>

          {/* MOBILE */}

          <div className="hero-bottom-note pointer-events-none absolute bottom-[30px] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.08em] text-white/55 md:hidden">
            Hold to blast
          </div>

          {/* SCROLL */}

          <div className="hero-scroll-dot pointer-events-none absolute bottom-[26px] left-[32px] z-20 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-white/32 text-[9px] text-white/42">
            ↓
          </div>
        </div>
      </div>
    </section>
  );
}