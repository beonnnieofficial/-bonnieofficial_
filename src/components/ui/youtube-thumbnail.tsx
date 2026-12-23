"use client";

import { useState } from "react";

/** บางคลิปไม่มีภาพความละเอียดสูง YouTube จะส่งภาพเทากว้าง 120px มาแทน จึงสลับไปใช้ภาพขนาดปกติ */
export function YoutubeThumbnail({ id, title, className }: { id: string; title: string; className?: string }) {
  const [quality, setQuality] = useState<"maxresdefault" | "hqdefault">("maxresdefault");
  const check = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth <= 120) setQuality("hqdefault");
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={quality === "maxresdefault" ? check : undefined}
      src={`https://img.youtube.com/vi/${id}/${quality}.jpg`}
      alt={title}
      className={className}
      loading="lazy"
      decoding="async"
      onLoad={(e) => quality === "maxresdefault" && check(e.currentTarget)}
      onError={() => setQuality("hqdefault")}
    />
  );
}
