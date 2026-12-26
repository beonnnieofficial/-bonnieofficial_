"use client";

import { useState } from "react";
import type { Video } from "@/lib/sheets/types";
import { RemoteImage } from "./remote-image";
import { YoutubeThumbnail } from "./youtube-thumbnail";

/** ปกจากชีต ถ้าไม่มีหรือโหลดไม่ได้ใช้ปก YouTube คลิปจากเว็บอื่นแสดงชื่อเว็บแทน */
export function VideoCover({ video, className }: { video: Video; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (video.image && !failed) {
    return (
      <RemoteImage src={video.image} alt={video.title} width={400} className={className} onError={() => setFailed(true)} />
    );
  }
  if (video.id) return <YoutubeThumbnail id={video.id} title={video.title} className={className} />;
  return <div className="video-cover-empty">{new URL(video.url).hostname.replace(/^www\./, "")}</div>;
}
