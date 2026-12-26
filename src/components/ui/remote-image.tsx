"use client";

import { driveId, imageUrl } from "@/lib/media";

type Props = {
  src: string;
  alt: string;
  /** ความกว้างที่แสดงจริงโดยประมาณ (px) */
  width: number;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  onError?: () => void;
  /** เรียกเมื่อรู้ขนาดจริงของรูป */
  onSize?: (width: number, height: number) => void;
};

/**
 * รูปจาก Google Drive หรือไฟล์ใน public/
 * ใช้ <img> เพราะ Drive ย่อขนาดให้แล้ว และต้องไม่ส่ง referrer ไม่งั้น Google ปฏิเสธคำขอจาก localhost
 */
export function RemoteImage({ src, alt, width, className, style, priority = false, onError, onSize }: Props) {
  const large = width * 2;
  const report = (img: HTMLImageElement | null) => {
    if (!img?.complete) return;
    if (img.naturalWidth > 0) onSize?.(img.naturalWidth, img.naturalHeight);
    else onError?.();
  };
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      // รูปที่โหลดเสร็จหรือพลาดก่อนหน้าเว็บพร้อมทำงานจะไม่เรียก onLoad และ onError
      ref={onError || onSize ? report : undefined}
      onLoad={onSize && ((e) => report(e.currentTarget))}
      onError={onError}
      src={imageUrl(src, large)}
      srcSet={driveId(src) ? `${imageUrl(src, width)} 1x, ${imageUrl(src, large)} 2x` : undefined}
      alt={alt}
      className={className}
      style={style}
      referrerPolicy="no-referrer"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
}
