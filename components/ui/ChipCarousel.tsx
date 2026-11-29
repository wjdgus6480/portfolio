"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

type ChipCarouselProps = {
  /** 버튼 이름에 쓰인다 (예: "관련 기술" → "관련 기술 이전 보기") */
  label: string;
  /** <li> 목록 */
  children: ReactNode;
  className?: string;
};

/**
 * 칩 목록을 한 줄로 두고 넘치면 양옆 < > 버튼으로 넘겨 본다.
 * 다 보이면 버튼을 숨기고, 끝에 닿은 쪽 버튼은 비활성화한다. 터치 · 트랙패드 가로 스크롤도 그대로 된다.
 */
export function ChipCarousel({ label, children, className = "" }: ChipCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ overflow: false, atStart: true, atEnd: true });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ overflow: max > 1, atStart: el.scrollLeft <= 1, atEnd: el.scrollLeft >= max - 1 });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [update, children]);

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = (direction: 1 | -1) => (
    <button
      type="button"
      aria-label={`${label} ${direction === 1 ? "다음" : "이전"} 보기`}
      onClick={() => scrollBy(direction)}
      disabled={direction === 1 ? edges.atEnd : edges.atStart}
      className="pressable flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent-vivid hover:text-accent disabled:pointer-events-none disabled:opacity-35"
    >
      <svg aria-hidden viewBox="0 0 20 20" className="size-4">
        <path
          d={direction === 1 ? "M7.5 4.5 13 10l-5.5 5.5" : "M12.5 4.5 7 10l5.5 5.5"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {edges.overflow && arrow(-1)}
      <div className="relative min-w-0 flex-1">
        <ul
          ref={trackRef}
          className="chip-track flex snap-x gap-2 overflow-x-auto scroll-smooth py-0.5 [&>li]:shrink-0 [&>li]:snap-start [&>li]:whitespace-nowrap"
        >
          {children}
        </ul>
        {/* 넘친 쪽 가장자리를 흐리게 해 더 있다는 걸 보여 준다 */}
        {edges.overflow && !edges.atStart && (
          <span aria-hidden className="chip-fade-start pointer-events-none absolute inset-y-0 left-0 w-6" />
        )}
        {edges.overflow && !edges.atEnd && (
          <span aria-hidden className="chip-fade-end pointer-events-none absolute inset-y-0 right-0 w-6" />
        )}
      </div>
      {edges.overflow && arrow(1)}
    </div>
  );
}
