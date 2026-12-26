"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { RunLane, RunScenario } from "@/content/types";

const lanes: { id: RunLane; label: string; sub: string }[] = [
  { id: "person", label: "사람", sub: "정하고 승인" },
  { id: "rule", label: "프로그램", sub: "정해진 규칙" },
  { id: "ai", label: "AI 모델", sub: "글 · 그림 생성" },
  { id: "service", label: "외부 서비스", sub: "발행 · 저장" },
];

const laneIndex = (id: RunLane) => lanes.findIndex((lane) => lane.id === id);
const laneLabel = (id: RunLane) => lanes[laneIndex(id)].label;
const STEP_MS = 2600;

/**
 * 일 하나가 처음부터 끝까지 실행되는 순서. 세로줄(레인)은 맡는 주체이고, 선 위의 이름표는 다음 단계로 넘기는 것이다.
 * 단계를 누르면 바로 아래에 시작 조건 · 하는 일 · 멈추는 때가 펼쳐지고, 재생하면 한 단계씩 넘어간다.
 */
export function RunFlow({ scenarios }: { scenarios: RunScenario[] }) {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const baseId = useId();

  const scenario = scenarios.find((item) => item.id === scenarioId) ?? scenarios[0];
  const last = scenario.steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      const next = Math.min(current + 1, last);
      setCurrent(next);
      if (next === last) setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, current, last]);

  // 재생 중에만 지금 단계를 화면 안으로 따라간다
  useEffect(() => {
    if (!playing) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    listRef.current?.children[current]?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "nearest" });
  }, [playing, current]);

  const choose = (id: string) => {
    setScenarioId(id);
    setCurrent(0);
    setPlaying(false);
  };

  const togglePlay = () => {
    if (!playing && current === last) setCurrent(0);
    setPlaying(!playing);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="실행 예시 고르기">
        {scenarios.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === scenario.id}
            onClick={() => choose(item.id)}
            className={`pressable min-h-11 rounded-lg border-[1.5px] px-4 text-[15px] font-bold transition-colors duration-150 ${
              item.id === scenario.id
                ? "border-accent-vivid bg-accent-soft text-accent"
                : "border-border bg-surface text-muted hover:border-border-strong"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-lg leading-relaxed">{scenario.summary}</p>
      <p className="mt-1 text-[15px] text-muted">
        <span className="font-bold text-foreground">지금 상태 </span>
        {scenario.state}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          className="pressable inline-flex min-h-11 items-center gap-2 rounded-lg bg-accent px-4 text-[15px] font-bold text-white hover:bg-accent-hover"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="size-4" fill="currentColor">
            {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4.5 2.5v11l9-5.5z" />}
          </svg>
          {playing ? "멈추기" : "실행 순서 재생"}
        </button>
        <p className="numeric text-[15px] text-subtle">
          {current + 1} / {scenario.steps.length}단계
        </p>
        <p className="text-[15px] text-subtle">단계를 눌러도 자세히 볼 수 있습니다</p>
      </div>

      <div className="relative mt-4 rounded-card bg-surface-weak p-3 md:px-0 md:pb-4 md:pt-0">
        {/* 넓은 화면: 맡는 주체별 세로줄 */}
        <div aria-hidden className="absolute inset-0 grid grid-cols-4 max-md:hidden">
          {lanes.map((lane) => (
            <div key={lane.id} className="border-border-strong/60 not-first:border-l not-first:border-dashed" />
          ))}
        </div>
        <div aria-hidden className="relative grid grid-cols-4 py-3 text-center max-md:hidden">
          {lanes.map((lane) => (
            <p key={lane.id} className="text-[15px] font-bold leading-tight">
              {lane.label}
              <span className="block text-[13px] font-normal text-subtle">{lane.sub}</span>
            </p>
          ))}
        </div>

        <ol ref={listRef} className="relative">
          {scenario.steps.map((step, index) => {
            const active = index === current;
            const next = scenario.steps[index + 1];
            const panelId = `${baseId}-${step.id}`;
            return (
              <li key={`${scenario.id}-${step.id}`} className="scroll-my-24">
                <div className="md:grid md:grid-cols-4">
                  <div className="md:px-2" style={{ gridColumnStart: laneIndex(step.lane) + 1 }}>
                    <button
                      type="button"
                      aria-expanded={active}
                      aria-controls={panelId}
                      onClick={() => {
                        setPlaying(false);
                        setCurrent(index);
                      }}
                      className={`pressable flex min-h-16 w-full items-center gap-2.5 rounded-lg border-[1.5px] px-3 py-2 text-left transition-colors duration-150 ${
                        active
                          ? "border-accent-vivid bg-accent-soft"
                          : step.lane === "person"
                            ? "border-warning/50 bg-surface hover:border-warning"
                            : "border-border bg-surface hover:border-border-strong"
                      }`}
                    >
                      <span
                        className={`numeric flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] ${
                          index <= current ? "bg-accent text-white" : "bg-surface-weak text-muted"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-bold leading-tight">{step.label}</span>
                        <span className="mt-0.5 block text-[13px] leading-tight text-subtle">{step.by}</span>
                      </span>
                      <span className={`shrink-0 text-[13px] font-bold md:sr-only ${step.lane === "person" ? "text-warning" : "text-subtle"}`}>
                        {laneLabel(step.lane)}
                      </span>
                    </button>
                  </div>
                </div>

                <div id={panelId} hidden={!active} className="md:px-2">
                  <dl className="role-fade mt-2 grid gap-4 rounded-lg border border-accent-vivid/40 bg-surface p-4 md:grid-cols-3 md:p-5">
                    <Detail term="언제 시작하나" text={step.starts} />
                    <Detail term="무엇을 하나" text={step.does} />
                    <Detail term="언제 멈추나" text={step.stops} />
                  </dl>
                </div>

                {next && (
                  <Handoff
                    from={laneIndex(step.lane)}
                    to={laneIndex(next.lane)}
                    label={step.gives}
                    done={index < current}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <p className="mt-3 text-[15px] text-muted">
        <span className="font-bold text-foreground">끝나면 남는 것 </span>
        {scenario.steps[last].gives}
      </p>
    </div>
  );
}

function Detail({ term, text }: { term: string; text: string }) {
  return (
    <div>
      <dt className="text-[13px] font-bold text-accent">{term}</dt>
      <dd className="mt-1 text-[15px] leading-relaxed">{text}</dd>
    </div>
  );
}

/** 다음 단계로 넘어가는 선. 이름표는 실제로 넘기는 파일이나 신호다. */
function Handoff({ from, to, label, done }: { from: number; to: number; label: string; done: boolean }) {
  const a = from * 100 + 50;
  const b = to * 100 + 50;
  const tone = done ? "text-accent" : "text-placeholder";
  return (
    <div className="relative flex h-14 items-center max-md:pl-6">
      <svg aria-hidden viewBox="0 0 400 56" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full max-md:hidden ${tone}`}>
        <path d={`M${a} 0V28H${b}V52`} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <span aria-hidden className={`absolute inset-y-0 left-6 w-0.5 bg-current md:hidden ${tone}`} />
      <svg
        aria-hidden
        viewBox="0 0 12 8"
        className={`absolute bottom-0 h-2 w-3 -translate-x-1/2 max-md:left-[25px]! ${tone}`}
        style={{ left: `${b / 4}%` }}
      >
        <path d="M0 0h12L6 8z" fill="currentColor" />
      </svg>
      <span
        className="relative whitespace-nowrap rounded-full border border-border bg-surface px-3 py-0.5 text-[13px] font-semibold text-muted max-md:left-0! max-md:ml-4 md:absolute md:-translate-x-1/2"
        style={{ left: `${(a + b) / 8}%` }}
      >
        <span className="sr-only">다음 단계로 넘기는 것: </span>
        {label}
      </span>
    </div>
  );
}
