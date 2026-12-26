import type { ReactNode } from "react";
import type { ProjectCover as Cover } from "@/content/types";

/** 도식형 카드 그림. 배경 · 제목 자리 · 색은 모든 카드가 같고 가운데 그림만 다르다 */
export function ProjectCover({ cover }: { cover: Cover }) {
  return (
    <div role="img" aria-label={cover.alt} className="mb-6 h-52 overflow-hidden rounded-2xl bg-accent-soft md:h-60">
      <div aria-hidden className="flex h-full flex-col px-5 pb-5 pt-5 md:px-7">
        <p className="flex items-center justify-between gap-3 text-[13px]">
          <span className="font-bold">{cover.title}</span>
          {cover.note && <span className="shrink-0 text-muted">{cover.note}</span>}
        </p>
        <div className="mt-4 flex min-h-0 flex-1 flex-col justify-center">{body(cover)}</div>
      </div>
    </div>
  );
}

function body(cover: Cover): ReactNode {
  switch (cover.type) {
    case "steps":
      return <Steps cover={cover} />;
    case "compare":
      return <Compare cover={cover} />;
    case "bars":
      return <Bars cover={cover} />;
    case "gates":
      return <Gates cover={cover} />;
    case "files":
      return <Files cover={cover} />;
  }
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
    <ol className="-mx-2 flex items-center">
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
          <span className="mt-2 text-[15px] font-bold">{label}</span>
          <span className="text-xs text-muted md:text-[13px]">{sub}</span>
        </li>
      ))}
    </ol>
  );
}

function Compare({ cover }: Of<"compare">) {
  const max = Math.max(...cover.rows.map((r) => r.amount));
  return (
    <div className="space-y-4">
      {cover.rows.map(({ label, value, amount }, i) => {
        const last = i === cover.rows.length - 1;
        return (
          <div key={label}>
            <p className="flex items-baseline gap-3">
              <span className={`numeric font-bold tracking-tight ${last ? "text-3xl text-accent md:text-4xl" : "text-xl text-muted"}`}>{value}</span>
              <span className="text-[13px] text-muted">{label}</span>
            </p>
            <div className={`mt-1.5 h-2.5 rounded-full ${last ? "bg-accent" : "bg-accent/25"}`} style={{ width: `${(amount / max) * 100}%` }} />
          </div>
        );
      })}
    </div>
  );
}

function Bars({ cover }: Of<"bars">) {
  const max = Math.max(...cover.values);
  return (
    <>
      <div className="flex min-h-0 flex-1 items-end gap-1.5 md:gap-2.5">
        {cover.values.map((v, i) => (
          <div key={i} className={`flex-1 rounded-t-md ${v === max ? "bg-accent" : "bg-accent/35"}`} style={{ height: `${(v / max) * 100}%` }} />
        ))}
      </div>
      <div className="mt-1.5 flex gap-1.5 text-center text-[11px] text-muted md:gap-2.5">
        {cover.values.map((_, i) => (
          <span key={i} className="flex-1">{i + 1}</span>
        ))}
      </div>
    </>
  );
}

const gateTones = { green: "bg-success", yellow: "bg-[#f5b301]", red: "bg-error" };

function Gates({ cover }: Of<"gates">) {
  return (
    <ul className="grid grid-cols-3 gap-2 md:gap-3">
      {cover.gates.map(({ tone, label, sub }) => (
        <li key={label} className="flex flex-col items-center rounded-2xl bg-surface px-1 py-4 text-center md:py-5">
          <span className={`size-7 rounded-full md:size-9 ${gateTones[tone]}`} />
          <span className="mt-2.5 text-[13px] font-bold md:text-[15px]">{label}</span>
          <span className="text-xs text-muted md:text-[13px]">{sub}</span>
        </li>
      ))}
    </ul>
  );
}

function Files({ cover }: Of<"files">) {
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <span className="flex h-24 flex-1 flex-col items-center justify-center rounded-2xl bg-accent text-center text-[13px] font-bold text-white md:h-28 md:text-[15px]">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mb-1.5 size-6 md:size-8">
          {icons.ai}
        </svg>
        {cover.from}
      </span>
      <span className="text-lg font-bold text-accent">→</span>
      {cover.files.map((file) => (
        <span key={file} className="flex h-24 flex-1 flex-col items-center justify-center rounded-2xl bg-surface text-[12px] font-bold md:h-28 md:text-[15px]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mb-1.5 size-6 text-accent md:size-8">
            <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />
          </svg>
          {file}
        </span>
      ))}
    </div>
  );
}
