import Image from "next/image";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";

/** 카드와 상세 헤더가 같은 name을 공유해야 페이지 이동 시 morph된다. */
export const brandTransitionName = (slug: string) => `project-brand-${slug}`;
export const titleTransitionName = (slug: string) => `project-title-${slug}`;

const sizes = {
  card: "size-10 rounded-xl text-lg sm:size-12 sm:rounded-2xl sm:text-xl",
  hero: "size-24 rounded-3xl text-4xl md:size-32 md:text-5xl",
};

/** 두세 글자 마크는 한 줄에 들어가게 글자를 줄인다 */
const markSizes = { card: "text-[11px] sm:text-[13px]", hero: "text-2xl md:text-[34px]" };

type BrandMarkProps = {
  project: Pick<Project, "slug" | "title" | "logo" | "mark">;
  size: keyof typeof sizes;
};

/** 프로젝트 로고. 로고가 없으면 mark, 그것도 없으면 제목 첫 글자 모노그램을 표시한다. */
export function BrandMark({ project, size }: BrandMarkProps) {
  return (
    <ViewTransition name={brandTransitionName(project.slug)} share="morph" default="none">
      <div
        className={`relative flex shrink-0 items-center justify-center overflow-hidden border border-border bg-surface font-bold tracking-tight text-accent ${sizes[size]}`}
      >
        {project.logo ? (
          <Image
            src={project.logo.src}
            alt={project.logo.alt}
            fill
            sizes="128px"
            className="object-cover"
          />
        ) : project.mark ? (
          <span aria-hidden className={`whitespace-nowrap ${markSizes[size]}`}>{project.mark}</span>
        ) : (
          <span aria-hidden>{Array.from(project.title)[0]?.toUpperCase()}</span>
        )}
      </div>
    </ViewTransition>
  );
}
