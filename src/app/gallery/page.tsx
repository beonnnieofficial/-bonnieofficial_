import type { Metadata } from "next";
import { getGallery } from "@/lib/sheets/queries";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = { title: "Gallery", alternates: { canonical: "/gallery" } };

export default async function GalleryPage() {
  const images = await getGallery();
  return (
    <>
      <h1 className="gallery-label">GALLERY</h1>
      {images.length > 0 ? <GalleryGrid images={images} /> : <p className="empty-state">ยังไม่มีรูปในแกลเลอรี</p>}
    </>
  );
}
