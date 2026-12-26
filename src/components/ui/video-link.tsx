import type { Video } from "@/lib/sheets/types";
import { VideoCover } from "./video-cover";

type Props = { video: Video; className: string; imageClassName?: string; titleClassName: string };

export function VideoLink({ video, className, imageClassName, titleClassName }: Props) {
  return (
    <a href={video.url} target="_blank" rel="noopener noreferrer" className={className}>
      <VideoCover video={video} className={imageClassName} />
      {video.title ? <div className={titleClassName}>{video.title}</div> : null}
    </a>
  );
}
