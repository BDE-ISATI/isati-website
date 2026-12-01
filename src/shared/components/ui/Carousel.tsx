import { Fragment, useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { cva } from "class-variance-authority";

import ChevronDown from "@/assets/icons/chevron-down.svg?react";
import IsatIcon from "@/assets/logos/isati_notext.svg?react";
import cn from "@/shared/utils/cn";

interface CarouselProps<T> {
  items: T[];
  getKey: (item: T) => string;
  renderItem: (item: T, state: { active: boolean }) => ReactNode;
  mode?: "page" | "center";
  perPage?: number;
  slideWidth?: string;
  autoplay?: number | false;
  loop?: boolean;
  showArrows?: boolean;
  showDots?: boolean;
  selectOnClick?: boolean;
  empty?: ReactNode;
  ariaLabel?: string;
  className?: string;
  pageClassName?: string;
  slideClassName?: string;
}

const trackVariants = cva("flex transition-transform duration-500 ease-out motion-reduce:transition-none", {
  variants: {
    mode: {
      page: "",
      center: "ml-[50%] w-max",
    },
  },
});

const slideVariants = cva("shrink-0", {
  variants: {
    mode: {
      page: "grid w-full grid-cols-2 gap-2 p-1 sm:gap-3 md:grid-cols-3",
      center:
        "w-(--slide-w) px-2 transition-[opacity,scale] duration-500 motion-reduce:transition-none data-[active=false]:scale-90 data-[active=false]:opacity-50",
    },
  },
});

const arrowClassName =
  "shrink-0 cursor-pointer rounded-full p-2 transition-colors hover:bg-current/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent sm:p-3";

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Carousel<T>({
  items,
  getKey,
  renderItem,
  mode = "page",
  perPage = 6,
  slideWidth = "16rem",
  autoplay = false,
  loop = true,
  showArrows = true,
  showDots = true,
  selectOnClick = mode === "center",
  empty = null,
  ariaLabel = "Carrousel",
  className,
  pageClassName,
  slideClassName,
}: CarouselProps<T>) {

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const slides = useMemo(() => {
    if (mode === "center") return items.map((item) => [item]);
    const chunks: T[][] = [];
    for (let i = 0; i < items.length; i += perPage) chunks.push(items.slice(i, i + perPage));
    return chunks;
  }, [items, mode, perPage]);

  const count = slides.length;
  const current = Math.min(index, Math.max(count - 1, 0));

  const goTo = (target: number) => {
    if (loop) setIndex((target + count) % count);
    else setIndex(Math.min(Math.max(target, 0), count - 1));
  };

  useEffect(() => {
    if (!autoplay || paused || count <= 1 || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((i) => (i + 1 >= count ? (loop ? 0 : i) : i + 1));
    }, autoplay);
    return () => window.clearInterval(id);
  }, [autoplay, paused, count, loop, current]);

  if (count === 0) return <>{empty}</>;

  const transform =
    mode === "center"
      ? `translateX(calc(-${current + 0.5} * var(--slide-w)))`
      : `translateX(-${current * 100}%)`;

  const arrows = showArrows && count > 1;

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label={ariaLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      style={{ "--slide-w": slideWidth } as CSSProperties}
      className={cn("flex w-full items-center gap-2 sm:gap-4", className)}
    >
      {arrows && (
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          disabled={!loop && current === 0}
          aria-label="Précédent"
          className={arrowClassName}
        >
          <ChevronDown className="h-6 w-6 rotate-90 sm:h-8 sm:w-8" />
        </button>
      )}

      <div className="flex min-w-0 flex-1 flex-col items-center">
        <div className="w-full overflow-hidden">
          <div className={trackVariants({ mode })} style={{ transform }}>
            {slides.map((slide, slideIndex) => {
              const active = slideIndex === current;
              return (
                <div
                  key={slide.map(getKey).join("|")}
                  data-active={active}
                  aria-hidden={!active}
                  onClick={selectOnClick && !active ? () => goTo(slideIndex) : undefined}
                  className={cn(
                    slideVariants({ mode }),
                    selectOnClick && !active && "cursor-pointer",
                    mode === "page" ? pageClassName : slideClassName,
                  )}
                >
                  {slide.map((item) => (
                    mode === "page"
                      ? <div key={getKey(item)} className={slideClassName}>{renderItem(item, { active })}</div>
                      : <Fragment key={getKey(item)}>{renderItem(item, { active })}</Fragment>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {showDots && count > 1 && (
          <div className="mt-6 flex flex-row flex-wrap justify-center gap-3">
            {slides.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => goTo(dotIndex)}
                aria-label={`Aller à ${dotIndex + 1}`}
                aria-current={dotIndex === current}
                className="cursor-pointer"
              >
                <IsatIcon
                  className={cn(
                    "h-3 w-3 transition-colors duration-300",
                    dotIndex === current ? "text-current" : "text-current/30 hover:text-current/60",
                  )}
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {arrows && (
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          disabled={!loop && current === count - 1}
          aria-label="Suivant"
          className={arrowClassName}
        >
          <ChevronDown className="h-6 w-6 -rotate-90 sm:h-8 sm:w-8" />
        </button>
      )}
    </div>
  );
}
