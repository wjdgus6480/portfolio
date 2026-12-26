import Image from "next/image";
import type { Project } from "@/content/types";

type Shot = { src: string; alt: string; width?: number; height?: number };

/**
 * 카드 위쪽 그림. 모든 카드가 직접 만든 화면 두 장을 같은 방식으로 겹쳐 세운다 (preview, 없으면 detail.screens).
 * 세로 화면은 나란히, 가로 화면은 넓게 겹친다. 화면이 없으면 아무것도 그리지 않는다 (가짜 화면을 만들지 않는다)
 */
export function ProjectPreview({ project }: { project: Project }) {
  const shots: Shot[] | undefined = project.preview ?? project.detail?.screens?.slice(0, 2);
  if (!shots?.length) return null;
  const [back, front] = shots.length > 1 ? shots : [null, shots[0]];
  const wide = isWide(front);

  return (
    <div className="relative mb-6 h-52 overflow-hidden rounded-2xl bg-linear-to-br from-accent-soft via-surface-weak to-surface-weak md:h-60">
      <div className="tilt-media absolute inset-0">
        {back && (
          <Shot
            shot={back}
            depth="back"
            className={wide ? "left-[5%] top-6 w-[66%] -rotate-3" : "left-[16%] top-9 w-[30%] -rotate-6 opacity-90 md:w-[27%]"}
          />
        )}
        <Shot
          shot={front}
          depth="front"
          className={wide ? "right-[5%] top-[38%] w-[58%] rotate-2" : "right-[18%] top-5 w-[34%] rotate-3 md:w-[30%]"}
        />
      </div>
      {project.previewNote && (
        <span className="absolute right-3 top-3 rounded-full bg-surface px-2.5 py-1 text-xs font-bold text-muted">{project.previewNote}</span>
      )}
    </div>
  );
}

function isWide({ width, height }: Shot) {
  return !!width && !!height && width > height;
}

type ShotProps = { shot: Shot; depth: "back" | "front"; className: string };

function Shot({ shot, depth, className }: ShotProps) {
  const wide = isWide(shot);
  return (
    <div
      data-depth={depth}
      className={`preview-shot absolute overflow-hidden rounded-xl border border-white/80 bg-surface shadow-[0_18px_40px_-18px_rgb(25_31_40/0.35)] ${className}`}
      style={{ aspectRatio: wide ? `${shot.width} / ${shot.height}` : "9 / 19.5" }}
    >
      <Image src={shot.src} alt={shot.alt} fill sizes={wide ? "340px" : "180px"} className="object-cover object-top" />
    </div>
  );
}
