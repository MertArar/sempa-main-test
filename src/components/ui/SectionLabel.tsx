import { cn } from "@/lib/cn";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em]",
        className,
      )}
    >
      <span className="h-px w-10 bg-current opacity-50" />
      <span>{children}</span>
    </div>
  );
}