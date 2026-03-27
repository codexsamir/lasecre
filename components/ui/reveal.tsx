"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: "sm" | "md" | "lg";
};

const yOffset = {
  sm: "translate-y-2",
  md: "translate-y-4",
  lg: "translate-y-8"
};

export function Reveal({ children, className = "", delay = 0, y = "md" }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-900 ease-out ${
        visible ? "translate-y-0 opacity-100 blur-0" : `${yOffset[y]} opacity-0 blur-[2px]`
      }`}
    >
      {children}
    </div>
  );
}
