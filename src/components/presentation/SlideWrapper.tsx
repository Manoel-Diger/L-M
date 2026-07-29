import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SlideWrapperProps {
  children: ReactNode;
  className?: string;
  id: string;
}

export const SlideWrapper = forwardRef<HTMLElement, SlideWrapperProps>(
  ({ children, className, id }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className="relative flex h-dvh w-full shrink-0 snap-start snap-always items-center justify-center overflow-y-auto py-16 sm:overflow-hidden sm:py-6 px-6 md:px-16 lg:px-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={cn("mx-auto w-full max-w-6xl my-auto", className)}
        >
          {children}
        </motion.div>
      </section>
    );
  }
);
SlideWrapper.displayName = "SlideWrapper";