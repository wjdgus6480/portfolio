"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { ClinicInsight, ThinkingLink } from "@/content/types";

/** 단계 하나를 보여 주는 시간 (자동 넘김) */
const STEP_MS = 3800;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(REDUCED_MOTION);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => true,
  );
}

/**
 * 사고방식 지도: 임상 단계 탭 4개 + 고른 단계의 '임상 → 개발' 한 쌍.
 * 화면에 보이는 동안 단계가 저절로 넘어가고, 사용자가 한 번 누르면 자동 넘김을 멈춘다.
 * 동작 줄이기 설정에서는 자동으로 넘기지 않는다.
 */
export function ThinkingMap({ links }: { links: ThinkingLink[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const reducedMotion = useReducedMotion();
  const playing = auto && visible && !reducedMotion;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % links.length), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, active, links.length]);

  const choose = (index: number, focus = false) => {
    setAuto(false);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % links.length,
      ArrowLeft: (active - 1 + links.length) % links.length,
      Home: 0,
      End: links.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    choose(keys[event.key], true);
  };

  const link = links[active];
  if (!link) return null;

  return (
    <div ref={rootRef}>
      <div role="tablist" aria-label="임상 단계" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-1.5 md:grid-cols-4">
        {links.map((item, index) => {
          const selected = index === active;
          return (
            <button
              key={item.clinic.step}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(index)}
              className={`pressable relative overflow-hidden rounded-lg px-3 py-2.5 text-left transition-colors duration-150 ${
                selected ? "bg-foreground text-white" : "bg-surface-weak text-muted hover:bg-border/60 hover:text-foreground"
              }`}
            >
              <span className={`font-mono text-[11px] font-bold ${selected ? "text-white/60" : "text-subtle"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="ml-1.5 text-[14px] font-bold">{item.clinic.step}</span>
              {/* 자동 넘김 진행 막대 */}
              {selected && playing && (
                <span
                  key={`${active}-progress`}
                  aria-hidden
                  className="step-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-vivid"
                  style={{ animationDuration: `${STEP_MS}ms` }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        aria-live="polite"
        className="mt-2.5 grid items-stretch gap-1 md:grid-cols-[1fr_4.5rem_1fr] md:gap-0"
      >
        <div key={`clinic-${active}`} className="role-fade rounded-xl bg-surface-weak p-4 md:p-5">
          <p className="text-[12px] font-bold text-subtle">임상에서</p>
          <p className="mt-1 text-lg font-bold tracking-tight">{link.clinic.step}</p>
          <p className="mt-1 text-[15px] leading-snug text-muted">{link.clinic.desc}</p>
        </div>

        {/* 흐르는 점선 화살표 */}
        <div aria-hidden className="flex items-center justify-center py-1 text-accent-vivid md:py-0">
          <svg viewBox="0 0 64 24" className="h-6 w-14 max-md:rotate-90">
            <path key={active} className="dash-flow" d="M4 12h50" stroke="currentColor" strokeWidth="2.25" strokeDasharray="4 5" strokeLinecap="round" />
            <path d="M48 5.5 56 12l-8 6.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div
          key={`code-${active}`}
          className="role-fade rounded-xl border-[1.5px] border-accent-vivid/40 bg-accent-soft/70 p-4 [animation-delay:120ms] md:p-5"
        >
          <p className="text-[12px] font-bold text-accent">개발에서</p>
          <p className="mt-1 text-lg font-bold tracking-tight text-accent">{link.code.step}</p>
          <p className="mt-1 text-[15px] leading-snug">{link.code.desc}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * 임상 습관 카드: 앞면은 임상, 뒤집으면 개발.
 * 마우스를 올리면 뒤집히고(마우스 기기만), 누르면 뒤집힌 채로 고정 · 해제된다.
 */
export function HabitCards({ insights }: { insights: ClinicInsight[] }) {
  return (
    <ul className="grid gap-2.5 md:grid-cols-3">
      {insights.map((insight) => (
        <li key={insight.title}>
          <FlipCard insight={insight} />
        </li>
      ))}
    </ul>
  );
}

function FlipCard({ insight }: { insight: ClinicInsight }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`${insight.title} — ${flipped ? "임상 쪽 보기" : "개발 쪽 보기"}`}
      onClick={() => setFlipped((value) => !value)}
      className="group block w-full text-left perspective-distant"
    >
      <span
        className={`grid transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] transform-3d motion-reduce:transition-none ${
          flipped ? "rotate-y-180" : "[@media(hover:hover)]:group-hover:rotate-y-180"
        }`}
      >
        {/* 앞면: 임상 */}
        <span className="col-start-1 row-start-1 flex min-h-44 flex-col rounded-card bg-surface-weak p-5 backface-hidden">
          <span className="text-[12px] font-bold text-subtle">임상</span>
          <span className="mt-1.5 text-[17px] font-bold leading-snug tracking-tight">“{insight.title}”</span>
          <span className="mt-2 text-[15px] leading-relaxed text-muted">{insight.clinic}</span>
          <span className="mt-auto flex items-center gap-1 pt-3 text-[12px] font-semibold text-accent">
            <FlipIcon />
            개발에서는?
          </span>
        </span>
        {/* 뒷면: 개발 */}
        <span className="col-start-1 row-start-1 flex min-h-44 rotate-y-180 flex-col rounded-card bg-accent p-5 text-white backface-hidden">
          <span className="text-[12px] font-bold text-white/75">개발</span>
          <span className="mt-1.5 text-[17px] font-bold leading-snug tracking-tight">“{insight.title}”</span>
          <span className="mt-2 text-[15px] leading-relaxed text-white/90">{insight.code}</span>
          <span className="mt-auto flex items-center gap-1 pt-3 text-[12px] font-semibold text-white/75">
            <FlipIcon />
            임상으로 돌아가기
          </span>
        </span>
      </span>
    </button>
  );
}

function FlipIcon() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8a6.5 6.5 0 0 1 11.6-3M16.5 12a6.5 6.5 0 0 1-11.6 3M15.5 2v3.5H12M4.5 18v-3.5H8" />
    </svg>
  );
}
