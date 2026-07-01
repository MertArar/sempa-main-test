"use client";

import { useRef } from "react";
import { cn } from "@/lib/cn";
import { gsap } from "@/lib/gsap";

type MagneticButtonProps = {
  children: React.ReactNode;
  className?: string;
};

export function MagneticButton({ children, className }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const handleMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.22,
      y: y * 0.22,
      duration: 0.45,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    const button = buttonRef.current;
    if (!button) return;

    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.45)",
    });
  };

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "group relative h-14 overflow-hidden rounded-full border border-white/20 px-7 text-sm uppercase tracking-[0.18em] text-white",
        className,
      )}
    >
      <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
        {children}
      </span>
      <span className="absolute inset-x-0 bottom-0 h-0 bg-white transition-all duration-300 group-hover:h-full" />
    </button>
  );
}