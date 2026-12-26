"use client";

import { useId, useRef, useState } from "react";
import type { SystemDiagram, SystemNode, TroubleCase } from "@/content/types";
import { TechTag } from "@/components/ui/TechTag";

type SystemExplorerProps = {
  system: SystemDiagram;
  cases?: TroubleCase[];
  /** 놓이는 면. weak = 회색 면 위(홈 직무 패널), plain = 흰 면 위(상세 페이지) */
  surface?: "weak" | "plain";
};

/**
 * 층으로 쌓인 시스템 아키텍처 + 구성 요소별 트러블슈팅.
 * 층 사이에는 내려가는 요청(↓)과 올라오는 응답(↑)을 순서 번호와 함께 적어 데이터가 오가는 길을 보여 준다.
 * 상자를 누르면 아래에 역할 · 기술 · 고민한 점과 그 부분에서 해결한 문제가 나오고,
 * 맨 아래 문제 목록을 누르면 거꾸로 그 문제가 생긴 상자가 선택된다.
 */
export function SystemExplorer({ system, cases = [], surface = "weak" }: SystemExplorerProps) {
  const nodes = new Map(system.nodes.map((node) => [node.id, node]));
  const caseCount = (id: string) => cases.filter((item) => item.node === id).length;

  const [selected, setSelected] = useState(cases[0]?.node ?? system.nodes[0]?.id);
  const [openCase, setOpenCase] = useState<string | undefined>(cases[0]?.id);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const box = surface === "weak" ? "bg-surface" : "bg-surface-weak";
  const frame = surface === "weak" ? "bg-surface-weak" : "bg-surface";
  const node = selected ? nodes.get(selected) : undefined;
  const nodeCases = cases.filter((item) => item.node === selected);

  const selectNode = (id: string) => {
    setSelected(id);
    setOpenCase(cases.find((item) => item.node === id)?.id);
  };

  const jumpToCase = (item: TroubleCase) => {
    setSelected(item.node);
    setOpenCase(item.id);
    panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const renderNodes = (ids: string[]) => (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-2">
      {ids.map((id) => {
        const item = nodes.get(id);
        if (!item) return null;
        return (
          <NodeButton
            key={id}
            node={item}
            count={caseCount(id)}
            active={id === selected}
            box={box}
            controls={panelId}
            onClick={() => selectNode(id)}
          />
        );
      })}
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-subtle">
        <span className="inline-flex items-center gap-1">
          <span aria-hidden className="font-bold text-accent">↓</span> 요청
        </span>
        <span className="inline-flex items-center gap-1">
          <span aria-hidden className="font-bold text-success">↑</span> 응답
        </span>
        <span>상자를 누르면 하는 일과 해결한 문제가 나옵니다</span>
      </div>

      {/* 아키텍처 */}
      <div className={`mt-2.5 rounded-card p-3 md:p-4 ${frame}`}>
        {system.tiers.map((tier, index) => (
          <div key={tier.label}>
            <Boundary label={tier.label} sub={tier.sub}>
              {renderNodes(tier.nodes)}
            </Boundary>
            {system.links[index] && index < system.tiers.length - 1 && <Connector {...system.links[index]} />}
          </div>
        ))}

        {system.feed && (
          <>
            <Connector up={system.feed.up} protocol={system.feed.protocol} />
            <Boundary label={system.feed.label} dashed>
              <div className="flex flex-col items-stretch gap-1 md:flex-row md:items-center">
                {system.feed.nodes.map((id, index) => {
                  const item = nodes.get(id);
                  if (!item) return null;
                  return (
                    <div key={id} className="flex flex-col items-stretch gap-1 md:flex-1 md:flex-row md:items-center">
                      {index > 0 && (
                        <span aria-hidden className="text-center text-sm font-bold text-placeholder md:px-0.5">
                          <span className="md:hidden">↓</span>
                          <span className="max-md:hidden">→</span>
                        </span>
                      )}
                      <div className="md:flex-1">
                        <NodeButton
                          node={item}
                          count={caseCount(id)}
                          active={id === selected}
                          box={box}
                          controls={panelId}
                          onClick={() => selectNode(id)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Boundary>
          </>
        )}
      </div>

      {/* 선택한 구성 요소 설명 + 그곳에서 해결한 문제 */}
      {node && (
        <div
          ref={panelRef}
          id={panelId}
          aria-live="polite"
          className={`mt-3 scroll-mt-24 rounded-card border border-accent-vivid/40 p-5 md:p-6 ${box}`}
        >
          <div key={node.id} className="role-fade">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
                <KindIcon kind={node.kind} />
              </span>
              <div className="min-w-0">
                <p className="text-lg font-bold leading-tight tracking-tight">{node.label}</p>
                {node.sub && <p className="text-[13px] text-subtle">{node.sub}</p>}
              </div>
            </div>
            <p className="mt-3 text-[15px] text-muted">{node.role}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {node.tech.map((tech) => (
                <li key={tech}>
                  <TechTag withIcon>{tech}</TechTag>
                </li>
              ))}
            </ul>
            {node.concerns.map((concern) => (
              <p key={concern} className="mt-3 flex gap-2 text-[15px] leading-relaxed">
                <span className="shrink-0 font-bold text-accent">고민한 점</span>
                <span className="text-muted">{concern}</span>
              </p>
            ))}

            {nodeCases.length > 0 && (
              <div className="mt-5">
                <p className="text-sm font-bold text-subtle">이 부분에서 해결한 문제</p>
                <ul className="mt-2 space-y-2">
                  {nodeCases.map((item) => (
                    <li key={item.id}>
                      <TroubleCard
                        item={item}
                        open={openCase === item.id}
                        surface={surface}
                        onToggle={() => setOpenCase(openCase === item.id ? undefined : item.id)}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 전체 문제 목록 → 누르면 그 문제가 생긴 상자로 */}
      {cases.length > 0 && (
        <div className="mt-4">
          <p className="text-sm font-bold text-subtle">해결한 문제 {cases.length}건 — 누르면 아키텍처에서 위치를 보여 줍니다</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {cases.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => jumpToCase(item)}
                  className={`pressable inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 text-left text-[13px] font-semibold transition-colors duration-150 ${
                    openCase === item.id
                      ? "border-accent-vivid bg-accent-soft text-accent"
                      : `border-border text-muted hover:text-foreground ${box}`
                  }`}
                >
                  <span className="text-subtle">{nodes.get(item.node)?.label}</span>
                  <span aria-hidden className="text-placeholder">·</span>
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** 층 경계: 실제 아키텍처 그림처럼 점선 테두리 + 왼쪽 위 이름표 */
function Boundary({
  label,
  sub,
  dashed = true,
  children,
}: {
  label: string;
  sub?: string;
  dashed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`rounded-xl border-[1.5px] p-2.5 pt-2 md:p-3 md:pt-2.5 ${dashed ? "border-dashed" : ""} border-border-strong`}>
      <p className="mb-2 flex flex-wrap items-baseline gap-x-2 text-[12px]">
        <span className="font-bold uppercase tracking-[0.08em] text-accent">{label}</span>
        {sub && <span className="text-subtle">{sub}</span>}
      </p>
      {children}
    </div>
  );
}

/** 층 사이 연결: 왼쪽은 내려가는 요청, 오른쪽은 올라오는 응답. 가운데 프로토콜 표시. */
function Connector({ down, up, protocol }: { down?: string; up?: string; protocol?: string }) {
  return (
    <div className="grid grid-cols-1 gap-1 px-1 py-2 text-[13px] leading-snug md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-3">
      <p className={`flex items-center gap-2 text-accent ${down ? "" : "max-md:hidden"}`}>
        {down && (
          <>
            <ArrowLine direction="down" className="text-accent" />
            <span className="font-semibold">{down}</span>
          </>
        )}
      </p>
      {protocol ? (
        <span className="justify-self-start rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-semibold text-muted md:justify-self-center">
          {protocol}
        </span>
      ) : (
        <span className="max-md:hidden" />
      )}
      <p className={`flex items-center gap-2 text-success md:flex-row-reverse md:text-right ${up ? "" : "max-md:hidden"}`}>
        {up && (
          <>
            <ArrowLine direction="up" className="text-success" />
            <span className="font-semibold">{up}</span>
          </>
        )}
      </p>
    </div>
  );
}

function ArrowLine({ direction, className = "" }: { direction: "up" | "down"; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 28" className={`h-7 w-3 shrink-0 ${className}`}>
      {direction === "down" ? (
        <path d="M6 1v24M1.5 20.5 6 25l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M6 27V3M1.5 7.5 6 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function NodeButton({
  node,
  count,
  active,
  box,
  controls,
  onClick,
}: {
  node: SystemNode;
  count: number;
  active: boolean;
  box: string;
  controls: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-controls={controls}
      onClick={onClick}
      className={`pressable relative flex h-full min-h-14 w-full items-center gap-2.5 rounded-lg border-[1.5px] px-3 py-2 text-left transition-colors duration-150 ${
        active ? "border-accent-vivid bg-accent-soft" : `border-border hover:border-border-strong ${box}`
      }`}
    >
      <span className={`shrink-0 ${active ? "text-accent" : "text-subtle"}`}>
        <KindIcon kind={node.kind} />
      </span>
      <span className="min-w-0">
        <span className={`block text-[14px] font-bold leading-tight ${active ? "text-accent" : "text-foreground"}`}>{node.label}</span>
        {node.sub && <span className="mt-0.5 block text-[12px] leading-tight text-subtle">{node.sub}</span>}
      </span>
      {count > 0 && (
        <span className="absolute -right-1.5 -top-2 inline-flex h-5 items-center rounded-full bg-success px-2 text-[11px] font-bold text-white">
          <span className="sr-only">이 부분에서 </span>해결 {count}
        </span>
      )}
    </button>
  );
}

/** 구성 요소 종류별 아이콘 (화면 · 서버 · 로직 · DB · 외부 API · 예약 작업 · 사람 · 파일) */
function KindIcon({ kind }: { kind: SystemNode["kind"] }) {
  const paths: Record<SystemNode["kind"], React.ReactNode> = {
    client: (
      <>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    server: (
      <>
        <rect x="4" y="3.5" width="16" height="7" rx="1.5" />
        <rect x="4" y="13.5" width="16" height="7" rx="1.5" />
        <path d="M8 7h.01M8 17h.01" />
      </>
    ),
    logic: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="1.5" />
        <path d="M10 2.5v3.5M14 2.5v3.5M10 18v3.5M14 18v3.5M2.5 10H6M2.5 14H6M18 10h3.5M18 14h3.5" />
      </>
    ),
    db: (
      <>
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
        <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
      </>
    ),
    external: <path d="M7 18.5h10.5a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.4 9.2 4.7 4.7 0 0 0 7 18.5Z" />,
    job: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
      </>
    ),
    file: (
      <>
        <path d="M14 3H7a1.5 1.5 0 0 0-1.5 1.5v15A1.5 1.5 0 0 0 7 21h10a1.5 1.5 0 0 0 1.5-1.5V7.5Z" />
        <path d="M14 3v4.5h4.5M9 13h6M9 16.5h6" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[kind]}
    </svg>
  );
}

const steps = [
  { key: "symptom", label: "문제", dot: "bg-error", text: "text-error" },
  { key: "cause", label: "원인", dot: "bg-warning", text: "text-warning" },
  { key: "fix", label: "해결", dot: "bg-success", text: "text-success" },
] as const;

function TroubleCard({
  item,
  open,
  surface,
  onToggle,
}: {
  item: TroubleCase;
  open: boolean;
  surface: "weak" | "plain";
  onToggle: () => void;
}) {
  const inner = surface === "weak" ? "bg-surface-weak" : "bg-surface";
  const bodyId = useId();
  return (
    <div className={`rounded-xl ${inner}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
      >
        <span className="font-bold leading-snug">{item.title}</span>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className={`size-5 shrink-0 text-subtle transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 7.5 10 12.5l5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div id={bodyId} className="px-4 pb-4">
          {/* 문제 → 원인 → 해결: 넓은 화면은 가로, 좁은 화면은 세로 */}
          <ol className="grid gap-2 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.key} className="rounded-lg bg-surface p-3.5 ring-1 ring-border">
                <p className={`flex items-center gap-1.5 text-[13px] font-bold ${step.text}`}>
                  <span aria-hidden className={`size-2 rounded-full ${step.dot}`} />
                  {index + 1}. {step.label}
                </p>
                <p className="mt-1.5 text-[15px] leading-relaxed">{item[step.key]}</p>
              </li>
            ))}
          </ol>
          {item.prevent && (
            <p className="mt-2.5 text-[14px] text-muted">
              <span className="font-bold text-foreground">그 뒤로 </span>
              {item.prevent}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
