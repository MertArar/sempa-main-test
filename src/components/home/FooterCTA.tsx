import { MagneticButton } from "@/components/ui/MagneticButton";

export function FooterCTA() {
  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#050505] px-0 py-24 text-white md:py-36"
    >
      <div className="grid-lines opacity-25" />

      <div className="section-container relative z-10">
        <p className="mb-10 text-xs uppercase tracking-[0.3em] text-white/42">
          Start a project
        </p>

        <div className="flex flex-col items-start justify-between gap-12 md:flex-row md:items-end">
          <h2 className="max-w-6xl text-[18vw] font-semibold uppercase leading-[0.78] tracking-[-0.11em] md:text-[10vw]">
            Let&apos;s build the next one
          </h2>

          <MagneticButton>Contact</MagneticButton>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/12 pt-8 text-xs uppercase tracking-[0.22em] text-white/38 md:flex-row">
          <span>© 2026 Sempa</span>
          <span>Strategy / Design / Technology</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[-3vw] left-0 whitespace-nowrap text-[18vw] font-semibold uppercase leading-none tracking-[-0.12em] text-white/[0.035]">
        SEMPA SEMPA SEMPA
      </div>
    </footer>
  );
}