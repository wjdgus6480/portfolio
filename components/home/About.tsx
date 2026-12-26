import { profile } from "@/content/profile";
import { sections } from "@/content/site";
import { HabitCards, ThinkingMap } from "@/components/home/AboutInteractive";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TiltSurface } from "@/components/ui/TiltSurface";

/**
 * 소개: 물리치료사 → 개발자.
 * ① 전후 카드(마우스를 따라 살짝 기울어짐) ② 임상 단계 ↔ 개발 단계 사고방식 지도(탭 · 자동 넘김)
 * ③ 임상에서 가져온 습관(뒤집는 카드).
 */
export function About() {
  const { title, lead, paragraphs, before, after, thinking, insights } = profile.about;

  return (
    <Section {...sections.about} title={title}>
      <div className="-mt-6 max-w-[42em] md:-mt-8">
        {lead && <p className="font-semibold leading-snug md:text-lg">{lead}</p>}
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-1.5 text-[15px] leading-relaxed text-muted">
            {paragraph}
          </p>
        ))}
      </div>

      {/* ① 전후 카드 */}
      <div className="mt-8 grid items-stretch gap-2.5 md:grid-cols-[1fr_auto_1fr] md:gap-3">
        <Reveal className="h-full">
          <TiltSurface className="h-full rounded-card bg-surface-weak p-5 md:p-6">
            <CardHead icon={<ClinicIcon />} label={before.label} tone="clinic" />
            <p className="mt-3 text-2xl font-extrabold tracking-tight">{before.role}</p>
            <p className="mt-0.5 text-[15px] text-muted">{before.detail}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {before.skills.map((skill) => (
                <li key={skill} className="rounded-lg bg-surface px-2.5 py-1 text-[13px] font-semibold">
                  {skill}
                </li>
              ))}
            </ul>
          </TiltSurface>
        </Reveal>

        <div aria-hidden className="flex items-center justify-center gap-2 md:flex-col md:gap-1.5">
          <span className="about-arrow flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent max-md:rotate-90">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="text-[11px] font-bold text-accent">같은 사고방식</span>
        </div>

        <Reveal index={1} className="h-full">
          <TiltSurface className="h-full rounded-card bg-accent p-5 text-white md:p-6">
            <CardHead icon={<CodeIcon />} label={after.label} tone="code" />
            <p className="mt-3 text-2xl font-extrabold tracking-tight">{after.role}</p>
            <p className="mt-0.5 text-[15px] text-white/80">{after.detail}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {after.skills.map((skill) => (
                <li key={skill} className="rounded-lg bg-white/15 px-2.5 py-1 text-[13px] font-semibold">
                  {skill}
                </li>
              ))}
            </ul>
          </TiltSurface>
        </Reveal>
      </div>

      {/* ② 사고방식 지도 */}
      <h3 className="mt-12 text-lg font-bold tracking-tight md:mt-14 md:text-xl">환자를 볼 때와 같은 순서로 문제를 봅니다</h3>
      <p className="mt-1 text-[13px] text-subtle">단계를 누르면 개발에서는 어떻게 이어지는지 보여 줍니다.</p>
      <div className="mt-3">
        <ThinkingMap links={thinking} />
      </div>

      {/* ③ 임상에서 가져온 습관 */}
      <h3 className="mt-12 text-lg font-bold tracking-tight md:mt-14 md:text-xl">임상에서 가져온 습관</h3>
      <p className="mt-1 text-[13px] text-subtle">카드에 마우스를 올리거나 누르면 개발에서는 어떻게 쓰는지 볼 수 있습니다.</p>
      <div className="mt-3">
        <HabitCards insights={insights} />
      </div>
    </Section>
  );
}

function CardHead({ icon, label, tone }: { icon: React.ReactNode; label: string; tone: "clinic" | "code" }) {
  return (
    <p className={`flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] ${tone === "clinic" ? "text-subtle" : "text-white/85"}`}>
      <span
        className={`flex size-7 items-center justify-center rounded-lg ${
          tone === "clinic" ? "bg-surface text-accent" : "bg-white/15 text-white"
        }`}
      >
        {icon}
      </span>
      {label}
    </p>
  );
}

function ClinicIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </svg>
  );
}
