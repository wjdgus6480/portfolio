"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type ImageCarouselProps = {
  /** 스크린 리더와 버튼 이름에 쓰인다 */
  label: string;
  images: { src: string; alt: string; caption: string }[];
};

/** 큰 사진을 한 장씩 넘겨 본다. 화살표 · 아래 이름 버튼 · 손가락으로 밀기를 모두 쓸 수 있다. */
export function ImageCarousel({ label, images }: ImageCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => setCurrent(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, []);

  const goTo = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = (direction: 1 | -1) => (
    <button
      type="button"
      aria-label={`${label} ${direction === 1 ? "다음" : "이전"} 사진`}
      onClick={() => goTo(current + direction)}
      disabled={direction === 1 ? current >= images.length - 1 : current <= 0}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors duration-150 hover:border-accent-vivid hover:text-accent disabled:pointer-events-none disabled:opacity-35"
    >
      <svg aria-hidden viewBox="0 0 20 20" className="size-5">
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
    <section aria-roledescription="carousel" aria-label={label}>
      <div className="relative overflow-hidden rounded-xl border border-border bg-surface-weak">
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label={`${label} 사진 목록`}
          className="chip-track flex snap-x snap-mandatory overflow-x-auto"
        >
          {images.map(({ src, alt }, index) => (
            <li key={src} className="relative aspect-[16/9] w-full shrink-0 snap-start">
              <Image
                src={src}
                alt={alt}
                fill
                priority={index === 0}
                sizes="(min-width: 1200px) 1120px, 100vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <p aria-live="polite" className="min-w-0 flex-1 font-semibold">
          {images[current]?.caption}{" "}
          <span className="ml-1 whitespace-nowrap text-sm font-medium text-subtle">
            {current + 1} / {images.length}
          </span>
        </p>
        {arrow(-1)}
        {arrow(1)}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {images.map(({ src, caption }, index) => (
          <button
            key={src}
            type="button"
            aria-pressed={index === current}
            onClick={() => goTo(index)}
            className={`min-h-11 rounded-xl border px-4 text-sm font-semibold transition-colors duration-150 ${
              index === current
                ? "border-accent-vivid bg-accent-soft text-accent"
                : "border-border bg-surface text-muted hover:bg-surface-weak"
            }`}
          >
            {caption.split(" — ")[0]}
          </button>
        ))}
      </div>
    </section>
  );
}
