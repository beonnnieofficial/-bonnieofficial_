"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/lib/lang";
import { imageUrl } from "@/lib/media";

const INTERVAL_MS = 3000;
const SWIPE_PX = 40;

export function Banner({ images }: { images: string[] }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const count = images.length;

  // ตั้งเวลาใหม่ทุกครั้งที่เปลี่ยนภาพ การกดหรือปัดเองจึงได้เวลาดูเต็มรอบ
  useEffect(() => {
    if (count < 2) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, count]);

  const endSwipe = (x: number) => {
    if (startX.current === null) return;
    const distance = startX.current - x;
    startX.current = null;
    if (Math.abs(distance) > SWIPE_PX) {
      setIndex((i) => (i + (distance > 0 ? 1 : -1) + count) % count);
    }
  };

  return (
    <div
      className="top-banner"
      onPointerDown={(e) => { startX.current = e.clientX; }}
      onPointerUp={(e) => endSwipe(e.clientX)}
      onPointerCancel={() => { startX.current = null; }}
    >
      {images.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={imageUrl(src, 1920)}
          srcSet={`${imageUrl(src, 960)} 960w, ${imageUrl(src, 1920)} 1920w`}
          sizes="100vw"
          alt=""
          className={i === index ? "active" : undefined}
          referrerPolicy="no-referrer"
          fetchPriority={i === 0 ? "high" : "low"}
          draggable={false}
        />
      ))}
      {count > 1 ? (
        <div className="banner-dots">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={i === index ? "dot active" : "dot"}
              aria-label={`${t("แบนเนอร์ที่", "Banner")} ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
