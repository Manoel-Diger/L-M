import { forwardRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface SlideWrapperProps {
  children: ReactNode;
  className?: string;
  id: string;
}

/**
 * Cada seção da apresentação é um "slide" de altura cheia com snap-scroll.
 * O conteúdo interno anima com fade+translate quando entra em viewport,
 * reforçando a sensação de transição de slide, sem depender de paginação.
 */
export const SlideWrapper = forwardRef<HTMLElement, SlideWrapperProps>(
  ({ children, className, id }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className="relative flex h-screen w-full shrink-0 snap-start snap-always items-center justify-center overflow-hidden px-4 sm:px-8 md:px-12 lg:px-16"
      >
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className={cn("mx-auto w-full max-w-7xl", className)}
        >
          {children}
        </motion.div>
      </section>
    );
  }
);

SlideWrapper.displayName = "SlideWrapper";