"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { HeroRole, SystemDiagram, TroubleCase } from "@/content/types";
import { SystemExplorer } from "@/components/project/SystemExplorer";
import { ChipCarousel } from "@/components/ui/ChipCarousel";
import { TechItems } from "@/components/ui/TechTag";

/** Hero가 projects.ts에서 찾아 넘겨 주는 프로젝트 정보. 찾지 못한 slug는 미리 빠진다. */
export type RoleProject = {
  slug: string;
  title: string;
  category?: string;
  contributions: string[];
  /** 공개 저장소 주소. 있으면 카드에 GitHub 링크가 붙는다. */
  github?: string;
  /** 프로젝트 detail.system · troubleshooting. 있으면 관련 프로젝트 카드로 아키텍처를 켜고 끌 수 있다. */
  system?: { system: SystemDiagram; cases?: TroubleCase[] };
};

export type RoleView = Omit<HeroRole, "projects"> & { projects: RoleProject[] };

type RoleExplorerProps = {
  title: string;
  description: string;
  roles: RoleView[];
};

/**
 * 직무 선택(단일 선택 라디오) + 선택한 직무의 소개 · 역량 · 기술 · 프로젝트.
 * 방향키로 직무를 옮기면 그 직무가 바로 선택된다(WAI-ARIA radio group 패턴).
 * 선택해도 포커스는 직무 버튼에 그대로 둔다.
 */
export function RoleExplorer({ title, description, roles }: RoleExplorerProps) {
  const [selectedId, setSelectedId] = useState(roles[0]?.id);
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const panelId = `${baseId}-panel`;

  const selectedIndex = Math.max(
    0,
    roles.findIndex((role) => role.id === selectedId),
  );
  const role = roles[selectedIndex];
  if (!role) return null;

  const select = (index: number) => {
    const next = (index + roles.length) % roles.length;
    setSelectedId(roles[next].id);
    radioRefs.current[next]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: selectedIndex + 1,
      ArrowDown: selectedIndex + 1,
      ArrowLeft: selectedIndex - 1,
      ArrowUp: selectedIndex - 1,
      Home: 0,
      End: roles.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key]);
  };

  return (
    <div>
      <h2 id={headingId} className="text-[22px] font-bold tracking-tight md:text-[26px]">
        {title}
      </h2>
      <p className="mt-2 text-muted">{description}</p>

      <div
        role="radiogroup"
        aria-labelledby={headingId}
        aria-controls={panelId}
        onKeyDown={onKeyDown}
        className="mt-6 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 md:grid-cols-5 md:gap-2.5"
      >
        {roles.map((item, index) => {
          const checked = index === selectedIndex;
          return (
            <button
              key={item.id}
              ref={(el) => {
                radioRefs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              onClick={() => setSelectedId(item.id)}
              className={`pressable flex min-h-14 items-center gap-3 rounded-2xl border px-4 text-left text-[15px] font-semibold transition-colors duration-150 md:text-base ${
                checked
                  ? "border-accent-vivid bg-accent-soft text-accent"
                  : "border-border bg-surface text-muted hover:bg-surface-weak"
              }`}
            >
              <span
                aria-hidden
                className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 ${
                  checked ? "border-accent-vivid" : "border-border-strong"
                }`}
              >
                {checked && <span className="size-2.5 rounded-full bg-accent-vivid" />}
              </span>
              <span className="min-w-0">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id={panelId}
        role="region"
        aria-label={`${role.label} 직무 역량과 프로젝트`}
        className="mt-4 rounded-3xl bg-surface-weak p-5 [--chip-fade-bg:var(--surface-weak)] md:p-8"
      >
        <div key={role.id} className="role-fade">
          <p className="text-[13px] font-bold text-accent">{role.label}</p>
          <p aria-live="polite" className="mt-1.5 text-lg font-bold leading-snug tracking-tight md:text-xl">
            {role.intro}
          </p>

          {Boolean(role.competencies?.length || role.tech?.length) && (
            <dl className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5">
              {role.competencies?.length ? (
                <div>
                  <dt className="text-sm font-bold text-subtle">핵심 역량</dt>
                  <dd className="mt-2.5">
                    <ChipCarousel label="핵심 역량">
                      {role.competencies.map((item) => (
                        <li key={item.name}>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[13px] font-semibold ${
                              item.learned
                                ? "border-dashed border-border-strong bg-transparent text-muted"
                                : "border-border bg-surface text-foreground"
                            }`}
                          >
                            {item.name}
                            {item.learned && <span className="text-[12px] font-medium text-subtle">학습</span>}
                          </span>
                        </li>
                      ))}
                    </ChipCarousel>
                    {role.competencies.some((item) => item.learned) && (
                      <p className="mt-2 text-[13px] text-subtle">
                        점선 표시는 학습한 개념입니다. 실제 적용 경험과 구분했습니다.
                      </p>
                    )}
                  </dd>
                </div>
              ) : null}

              {role.tech?.length ? (
                <div>
                  <dt className="text-sm font-bold text-subtle">관련 기술</dt>
                  <dd className="mt-2.5">
                    <ChipCarousel label="관련 기술">
                      <TechItems items={role.tech} withIcon tone="accent" />
                    </ChipCarousel>
                  </dd>
                </div>
              ) : null}
            </dl>
          )}

          <RoleProjects projects={role.projects} />
        </div>
      </div>
    </div>
  );
}

/**
 * 관련 프로젝트 목록. 아키텍처가 있는 프로젝트 카드는 켜고 끄는 스위치다 —
 * 누르면 바로 아래에 아키텍처와 해결한 문제가 열리고, 다시 누르면 닫힌다. 처음엔 모두 닫혀 있다.
 * 상세 페이지로는 카드 오른쪽 '상세' 링크로 간다.
 */
function RoleProjects({ projects }: { projects: RoleProject[] }) {
  const [openSlug, setOpenSlug] = useState<string>();
  const baseId = useId();
  const open = projects.find((project) => project.slug === openSlug && project.system);
  const hasSystem = projects.some((project) => project.system);

  if (projects.length === 0) {
    return (
      <>
        <h3 className="mt-7 text-sm font-bold text-subtle">관련 프로젝트</h3>
        <p className="mt-2.5 rounded-2xl bg-surface p-5 text-[15px] text-muted">관련 프로젝트를 준비하고 있습니다.</p>
      </>
    );
  }

  return (
    <>
      <h3 className="mt-7 text-sm font-bold text-subtle">관련 프로젝트</h3>
      {hasSystem && (
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-accent">
          <svg aria-hidden viewBox="0 0 20 20" className="size-4 shrink-0">
            <path
              d="M10 2.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Zm0 4.25v.01M10 9.5v4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          프로젝트를 누르면 아키텍처와 해결한 문제가 아래에 열립니다. 다시 누르면 닫힙니다.
        </p>
      )}
      <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
        {projects.map((project) => {
          const isOpen = project.slug === open?.slug;
          const summary = (
            <div className="min-w-0 flex-1">
              <p className="flex items-baseline gap-2">
                <span className="font-bold tracking-tight">{project.title}</span>
                {project.category && (
                  // GitHub 링크까지 있는 카드는 좁은 화면에서 제목 자리가 모자라 분류를 숨긴다
                  <span className={`truncate text-[12px] text-subtle ${project.github ? "hidden sm:inline" : ""}`}>
                    {project.category}
                  </span>
                )}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[13px] text-muted">{project.contributions.join(" · ")}</p>
            </div>
          );
          return (
            <li
              key={project.slug}
              className={`flex h-full items-stretch overflow-hidden rounded-xl border-[1.5px] transition-colors duration-150 ${
                isOpen ? "border-accent-vivid bg-accent-soft" : "border-transparent bg-surface"
              }`}
            >
              {project.system ? (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${baseId}-system`}
                  onClick={() => setOpenSlug(isOpen ? undefined : project.slug)}
                  className="pressable flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left"
                >
                  {summary}
                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-bold ${
                      isOpen ? "bg-accent text-white" : "bg-surface-weak text-muted"
                    }`}
                  >
                    아키텍처 {isOpen ? "ON" : "OFF"}
                  </span>
                </button>
              ) : (
                <div className="flex min-w-0 flex-1 items-center px-4 py-3">{summary}</div>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub 저장소 (새 창)`}
                  className="flex shrink-0 items-center gap-0.5 border-l border-border/70 px-3 text-[13px] font-semibold text-subtle transition-colors duration-150 hover:text-accent"
                >
                  GitHub <span aria-hidden>↗</span>
                </a>
              )}
              <Link
                href={`/projects/${project.slug}`}
                transitionTypes={["nav-forward"]}
                aria-label={`${project.title} 상세 보기`}
                className="group flex shrink-0 items-center gap-0.5 border-l border-border/70 px-3 text-[13px] font-semibold text-subtle transition-colors duration-150 hover:text-accent"
              >
                상세
                <svg
                  aria-hidden
                  viewBox="0 0 20 20"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </li>
          );
        })}
      </ul>

      <div id={`${baseId}-system`}>
        {open?.system && (
          <section className="role-fade mt-4" aria-label={`${open.title} 아키텍처와 해결한 문제`}>
            <h4 className="text-sm font-bold text-subtle">{open.title} — 아키텍처와 해결한 문제</h4>
            <div className="mt-2">
              <SystemExplorer key={open.slug} system={open.system.system} cases={open.system.cases} surface="weak" />
            </div>
          </section>
        )}
      </div>
    </>
  );
}
