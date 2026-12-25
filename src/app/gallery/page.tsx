import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { getConfig, getGallery } from "@/lib/sheets/queries";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = { title: "Gallery", alternates: { canonical: "/gallery" } };

export default async function GalleryPage() {
  const [{ texts }, images] = await Promise.all([getConfig(), getGallery()]);
  return (
    <>
      <h1 className="gallery-label">{texts.heading_gallery}</h1>
      {images.length > 0 ? <GalleryGrid images={images} /> : <p className="empty-state"><T th="ยังไม่มีรูปในแกลเลอรี" en="No photos in the gallery yet" /></p>}
    </>
  );
}
