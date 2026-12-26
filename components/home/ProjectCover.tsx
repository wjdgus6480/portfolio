import type { ReactNode } from "react";
import type { ProjectCover as Cover } from "@/content/types";

/** 카드 위쪽 그림. 화면 캡처가 없거나 캡처로는 구분되지 않는 프로젝트를 도식 · 숫자 · 차트로 보여 준다 */
export function ProjectCover({ cover }: { cover: Cover }) {
  const Body = { steps: Steps, compare: Compare, bars: Bars }[cover.type] as (props: { cover: Cover }) => ReactNode;
  return (
    <div role="img" aria-label={cover.alt} className="mb-6 h-52 overflow-hidden rounded-2xl md:h-60">
      <div aria-hidden className="h-full">
        <Body cover={cover} />
      </div>
    </div>
  );
}

type Of<T extends Cover["type"]> = { cover: Extract<Cover, { type: T }> };

const icons: Record<Of<"steps">["cover"]["steps"][number]["icon"], ReactNode> = {
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.6-3.8 3.4-6 7-6s6.4 2.2 7 6" />
    </>
  ),
  rule: <path d="M10 6h10M10 12h10M10 18h10M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17" />,
  ai: <path d="M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8zM18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />,
  approve: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8 12.3l2.8 2.8L16 9.5" />
    </>
  ),
};

function Steps({ cover }: Of<"steps">) {
  return (
    <ol className="flex h-full items-center bg-accent-soft px-3 md:px-6">
      {cover.steps.map(({ icon, label, sub }, i) => (
        <li key={label} className="relative flex flex-1 flex-col items-center text-center">
          {i > 0 && <span className="absolute right-1/2 top-6 mr-7 h-0.5 w-[calc(100%-3.5rem)] bg-accent/30 md:top-8 md:mr-10 md:w-[calc(100%-5rem)]" />}
          <span
            className={`flex size-12 items-center justify-center rounded-2xl md:size-16 ${
              i === cover.steps.length - 1 ? "bg-accent text-white" : "bg-surface text-accent"
            }`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-6 md:size-8">
              {icons[icon]}
            </svg>
          </span>
          <span className="mt-3 text-[15px] font-bold">{label}</span>
          <span className="text-xs text-muted md:text-[13px]">{sub}</span>
        </li>
      ))}
    </ol>
  );
}

function Compare({ cover }: Of<"compare">) {
  const max = Math.max(...cover.rows.map((r) => r.amount));
  return (
    <div className="flex h-full flex-col justify-center gap-4 bg-foreground px-6 text-white md:px-8">
      <p className="text-[13px] font-medium text-white/70">{cover.title}</p>
      {cover.rows.map(({ label, value, amount }, i) => {
        const last = i === cover.rows.length - 1;
        return (
          <div key={label}>
            <p className="flex items-baseline gap-3">
              <span className={`numeric font-bold tracking-tight ${last ? "text-3xl md:text-4xl" : "text-xl text-white/60"}`}>{value}</span>
              <span className="text-[13px] text-white/70">{label}</span>
            </p>
            <div className={`mt-1.5 h-2 rounded-full ${last ? "bg-accent-vivid" : "bg-white/25"}`} style={{ width: `${(amount / max) * 100}%` }} />
          </div>
        );
      })}
    </div>
  );
}

function Bars({ cover }: Of<"bars">) {
  const max = Math.max(...cover.values);
  return (
    <div className="flex h-full flex-col bg-success-soft px-5 pb-4 pt-5 md:px-7">
      <p className="flex items-center justify-between text-[13px]">
        <span className="font-bold">{cover.title}</span>
        <span className="text-muted">{cover.note}</span>
      </p>
      <div className="mt-4 flex min-h-0 flex-1 items-end gap-1.5 md:gap-2.5">
        {cover.values.map((v, i) => (
          <div key={i} className="flex h-full flex-1 flex-col justify-end">
            <div className={`rounded-t-md bg-success ${v === max ? "" : "opacity-45"}`} style={{ height: `${(v / max) * 100}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-1.5 text-center text-[11px] text-muted md:gap-2.5">
        {cover.values.map((_, i) => (
          <span key={i} className="flex-1">{i + 1}</span>
        ))}
      </div>
    </div>
  );
}
