import { useCallback, useEffect, useRef, useState } from "react";

interface UseSlideNavigationOptions {
  count: number;
}

/**
 * Controla o estado de navegação da apresentação:
 * - índice do slide ativo (usado pelos dots e pela URL/hash)
 * - navegação por teclado (setas ← →)
 * - navegação programática (dots, botões de seta)
 * - sincronização com o scroll manual do usuário via IntersectionObserver
 */
export function useSlideNavigation({ count }: UseSlideNavigationOptions) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const isProgrammaticScroll = useRef(false);

  const registerSlide = useCallback((index: number) => (el: HTMLElement | null) => {
    slideRefs.current[index] = el;
  }, []);

  const goTo = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(count - 1, index));
    const target = slideRefs.current[clamped];
    if (target) {
      isProgrammaticScroll.current = true;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveIndex(clamped);
      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 700);
    }
  }, [count]);

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  // Navegação por teclado: setas esquerda/direita avançam ou voltam slide.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const isTypingContext =
        target && ["INPUT", "TEXTAREA"].includes(target.tagName);
      if (isTypingContext) return;

      if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        prev();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  // Sincroniza o índice ativo com o scroll manual (roda do mouse / trackpad / touch).
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const index = slideRefs.current.findIndex((el) => el === entry.target);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { root: container, threshold: [0.6] }
    );

    slideRefs.current.forEach((slide) => {
      if (slide) observer.observe(slide);
    });

    return () => observer.disconnect();
  }, [count]);

  return { containerRef, registerSlide, activeIndex, goTo, next, prev };
}
