import type { Metadata } from "next";
import Link from "next/link";
import { RemoteImage } from "@/components/ui/remote-image";
import { Bilingual, T } from "@/components/ui/t";
import { GALLERY_PATH } from "@/config/navigation";
import { groupAlbums, OTHER_ALBUM, showDate } from "@/lib/albums";
import { getConfig, getGallery } from "@/lib/sheets/queries";
import { GalleryGrid } from "./gallery-grid";
import { PhotoCount } from "./photo-count";

export const metadata: Metadata = { title: "Gallery", alternates: { canonical: GALLERY_PATH } };

export default async function GalleryPage() {
  const [{ texts }, images] = await Promise.all([getConfig(), getGallery()]);
  const albums = groupAlbums(images);

  let content = (
    <div className="yt-page-grid">
      {albums.map(({ slug, name, date, cover, images: photos }) => (
        <Link key={slug} href={`${GALLERY_PATH}/${encodeURIComponent(slug)}`} className="album-card">
          <div className="album-cover">
            <RemoteImage src={cover || photos[0].image} alt="" width={420} />
            <span className="album-count"><PhotoCount count={photos.length} /></span>
          </div>
          <h2>{slug === OTHER_ALBUM ? <T th="อื่น ๆ" en="Others" /> : <Bilingual text={name} />}</h2>
          {date ? <p>{showDate(date)}</p> : null}
        </Link>
      ))}
    </div>
  );
  if (images.length === 0) {
    content = <p className="empty-state"><T th="ยังไม่มีรูปในแกลเลอรี" en="No photos in the gallery yet" /></p>;
  } else if (albums.every(({ slug }) => slug === OTHER_ALBUM)) {
    content = <GalleryGrid images={images} />;
  }

  return (
    <>
      <h1 className="gallery-label">{texts.heading_gallery}</h1>
      {content}
    </>
  );
}
