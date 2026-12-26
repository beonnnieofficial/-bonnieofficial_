"use client";

import { useRef, useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import { useT } from "@/lib/lang";
import type { GalleryImage } from "@/lib/sheets/types";

/** สัดส่วนที่ใช้จองที่ไว้จนกว่ารูปจะโหลด */
const DEFAULT_HEIGHT = 4 / 3;

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  /** ความสูงต่อความกว้างของแต่ละรูป ใช้จัดเรียงแบบ Pinterest */
  const [heights, setHeights] = useState<Record<string, number>>({});
  const current = index === null ? null : images[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (step: -1 | 1) =>
    setIndex((i) => (i === null ? null : (i + step + images.length) % images.length));

  const saveSize = (src: string, width: number, height: number) =>
    setHeights((all) => (all[src] ? all : { ...all, [src]: height / width }));

  return (
    <>
      <div className="gallery-wall">
        <div className="gallery-grid">
          {images.map((image, i) => (
            <button
              key={`${image.image}-${i}`}
              type="button"
              className="gallery-item"
              aria-label={`${t("ดูรูปขยาย", "Enlarge photo")} ${i + 1}`}
              style={{ "--height": Math.round((heights[image.image] ?? DEFAULT_HEIGHT) * 100) } as React.CSSProperties}
              onClick={() => open(i)}
            >
              <RemoteImage src={image.image} alt={image.album} width={400} onSize={(w, h) => saveSize(image.image, w, h)} />
            </button>
          ))}
        </div>
      </div>
      {/* <dialog> จัดการปุ่ม Esc และโฟกัสให้เอง คลิกพื้นหลังเพื่อปิด */}
      <dialog
        ref={dialog}
        className="gallery-dialog"
        aria-label={t("รูปขยาย", "Enlarged photo")}
        onClose={() => setIndex(null)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        {current ? (
          <figure style={{ "--height": heights[current.image] ?? DEFAULT_HEIGHT } as React.CSSProperties}>
            <RemoteImage key={current.image} src={current.image} alt={current.album} width={1000} priority />
            {images.length > 1 ? (
              <>
                <button type="button" className="yt-slider-nav gallery-prev" aria-label={t("รูปก่อนหน้า", "Previous photo")} onClick={() => move(-1)}>&#8249;</button>
                <button type="button" className="yt-slider-nav gallery-next" aria-label={t("รูปถัดไป", "Next photo")} onClick={() => move(1)}>&#8250;</button>
              </>
            ) : null}
          </figure>
        ) : null}
        <button type="button" className="gallery-close" aria-label={t("ปิด", "Close")} onClick={() => dialog.current?.close()}>&#x2715;</button>
      </dialog>
    </>
  );
}
