import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatNumberProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  accent?: "tech" | "finance";
  className?: string;
}

/** Número que conta de 0 até o valor final quando o slide entra em foco. */
export function StatNumber({ value, suffix = "", prefix = "", label, accent = "tech", className }: StatNumberProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <div ref={ref} className={cn("flex flex-col", className)}>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className={cn(
          "font-display text-6xl font-bold leading-none md:text-7xl",
          accent === "tech" ? "text-gradient-tech" : "text-gradient-finance"
        )}
      >
        {prefix}
        {display}
        {suffix}
      </motion.span>
      <span className="mt-3 max-w-[14rem] text-sm text-muted-foreground">{label}</span>
    </div>
  );
}
