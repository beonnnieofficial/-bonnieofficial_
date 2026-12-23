import type { Video } from "@/lib/sheets/types";
import { YoutubeThumbnail } from "./youtube-thumbnail";

type Props = { video: Video; className: string; imageClassName?: string; titleClassName: string };

export function VideoLink({ video, className, imageClassName, titleClassName }: Props) {
  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" className={className}>
      <YoutubeThumbnail id={video.id} title={video.title} className={imageClassName} />
      {video.title ? <div className={titleClassName}>{video.title}</div> : null}
    </a>
  );
}
