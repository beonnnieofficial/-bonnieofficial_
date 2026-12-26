"use client";

import { useRef, useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import { showDate } from "@/lib/albums";
import { useT } from "@/lib/lang";
import type { GalleryImage } from "@/lib/sheets/types";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : images[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (step: -1 | 1) =>
    setIndex((i) => (i === null ? null : (i + step + images.length) % images.length));

  return (
    <>
      <div className="gallery-grid">
        {images.map((image, i) => (
          <button
            key={`${image.image}-${i}`}
            type="button"
            className="gallery-item"
            aria-label={`${t("ดูรูปขยาย", "Enlarge photo")} ${image.caption || i + 1}`}
            onClick={() => open(i)}
          >
            <RemoteImage src={image.image} alt={image.caption} width={400} />
          </button>
        ))}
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
          <figure>
            <RemoteImage key={current.image} src={current.image} alt={current.caption} width={1000} priority />
            <figcaption>{[current.caption, showDate(current.date)].filter(Boolean).join(" · ")}</figcaption>
          </figure>
        ) : null}
        <button type="button" className="gallery-close" aria-label={t("ปิด", "Close")} onClick={() => dialog.current?.close()}>&#x2715;</button>
        {images.length > 1 ? (
          <>
            <button type="button" className="yt-slider-nav gallery-prev" aria-label={t("รูปก่อนหน้า", "Previous photo")} onClick={() => move(-1)}>&#8249;</button>
            <button type="button" className="yt-slider-nav gallery-next" aria-label={t("รูปถัดไป", "Next photo")} onClick={() => move(1)}>&#8250;</button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
