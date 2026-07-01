import { navItems } from "@/data/home";

export function SiteHeader() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full mix-blend-difference">
      <div className="mx-auto flex h-24 w-[92vw] items-center justify-between text-white">
        <a
          href="#top"
          className="text-[13px] font-semibold uppercase tracking-[0.32em]"
        >
          SEMPA
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] uppercase tracking-[0.22em] opacity-80 transition-opacity hover:opacity-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-white/30 px-5 py-2 text-[11px] uppercase tracking-[0.22em]"
        >
          Let&apos;s talk
        </a>
      </div>
    </header>
  );
}