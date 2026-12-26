import Image from "next/image";
import type { Project } from "@/content/types";
import { ProjectCover } from "./ProjectCover";

type Shot = { src: string; alt: string };

/**
 * 카드 위쪽 그림. 형식은 두 가지만 쓴다.
 * - 화면형: 직접 써볼 수 있는 서비스. 실제 세로 화면 두 장을 겹쳐 세운다 (preview, 없으면 detail.screens)
 * - 도식형: 업무 자동화. cover를 같은 틀의 도식 · 숫자 · 차트로 그린다
 * 둘 다 없으면 아무것도 그리지 않는다 (가짜 화면을 만들지 않는다)
 */
export function ProjectPreview({ project }: { project: Project }) {
  if (project.cover) return <ProjectCover cover={project.cover} />;
  const shots: Shot[] | undefined = project.preview ?? project.detail?.screens?.slice(0, 2);
  if (!shots?.length) return null;
  const [back, front] = shots.length > 1 ? shots : [null, shots[0]];

  return (
    <div className="relative mb-6 h-52 overflow-hidden rounded-2xl bg-linear-to-br from-accent-soft via-surface-weak to-surface-weak md:h-60">
      <div className="tilt-media absolute inset-0">
        {back && <Shot shot={back} depth="back" className="left-[16%] top-9 w-[30%] -rotate-6 opacity-90 md:w-[27%]" sizes="160px" />}
        <Shot shot={front} depth="front" className="right-[18%] top-5 w-[34%] rotate-3 md:w-[30%]" sizes="180px" />
      </div>
    </div>
  );
}

type ShotProps = { shot: Shot; depth: "back" | "front"; className: string; sizes: string };

function Shot({ shot, depth, className, sizes }: ShotProps) {
  return (
    <div
      data-depth={depth}
      className={`preview-shot absolute aspect-[9/19.5] overflow-hidden rounded-xl border border-white/80 bg-surface shadow-[0_18px_40px_-18px_rgb(25_31_40/0.35)] ${className}`}
    >
      <Image src={shot.src} alt={shot.alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}
