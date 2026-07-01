import { SectionLabel } from "@/components/ui/SectionLabel";
import { stories } from "@/data/home";

export function ClientStoriesSection() {
  return (
    <section
      id="stories"
      className="relative bg-[#050505] py-28 text-white md:py-40"
    >
      <div className="section-container">
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row">
          <SectionLabel className="text-white/42">Client stories</SectionLabel>

          <h2 className="max-w-2xl text-[12vw] font-semibold uppercase leading-[0.88] tracking-[-0.09em] md:text-[6.8vw]">
            Built with trust
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-[2rem] bg-white/12 md:grid-cols-2">
          {stories.map((story) => (
            <article key={story.name} className="bg-[#0c0c0c] p-8 md:p-12">
              <p className="min-h-40 text-2xl leading-snug tracking-[-0.04em] text-white/78 md:text-4xl">
                “{story.quote}”
              </p>

              <p className="mt-12 text-xs uppercase tracking-[0.24em] text-white/42">
                {story.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}