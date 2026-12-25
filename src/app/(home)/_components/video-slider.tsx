"use client";

import { useRef } from "react";
import { useT } from "@/lib/lang";

const GAP_PX = 16;

export function VideoSlider({ children }: { children: React.ReactNode }) {
  const t = useT();
  const track = useRef<HTMLDivElement>(null);
  const slide = (direction: -1 | 1) => {
    const el = track.current;
    el?.scrollBy({ left: direction * (el.clientWidth + GAP_PX), behavior: "smooth" });
  };

  return (
    <div className="yt-slider-wrapper">
      <button type="button" className="yt-slider-nav prev-btn" aria-label={t("วิดีโอก่อนหน้า", "Previous videos")} onClick={() => slide(-1)}>&#8249;</button>
      <div className="yt-grid" ref={track}>{children}</div>
      <button type="button" className="yt-slider-nav next-btn" aria-label={t("วิดีโอถัดไป", "Next videos")} onClick={() => slide(1)}>&#8250;</button>
    </div>
  );
}
