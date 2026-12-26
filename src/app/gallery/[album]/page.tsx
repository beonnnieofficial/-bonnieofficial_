import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Bilingual, T } from "@/components/ui/t";
import { GALLERY_PATH } from "@/config/navigation";
import { groupAlbums, OTHER_ALBUM, showDate } from "@/lib/albums";
import { getGallery } from "@/lib/sheets/queries";
import { GalleryGrid } from "../gallery-grid";
import { PhotoCount } from "../photo-count";

type Props = { params: Promise<{ album: string }> };

/** สร้างหน้าของแต่ละอัลบั้มเมื่อมีคนเปิดครั้งแรก แล้วเก็บไว้ใช้ซ้ำ */
export const generateStaticParams = () => [];

async function findAlbum(params: Props["params"]) {
  const { album: param } = await params;
  const albums = groupAlbums(await getGallery());
  return albums.find(({ slug }) => slug === param || encodeURIComponent(slug) === param);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const album = await findAlbum(params);
  if (!album) return {};
  return {
    title: album.name || "Gallery",
    alternates: { canonical: `${GALLERY_PATH}/${encodeURIComponent(album.slug)}` },
  };
}

export default async function AlbumPage({ params }: Props) {
  const album = await findAlbum(params);
  if (!album) notFound();
  return (
    <>
      <Link href={GALLERY_PATH} className="album-back">&#8249; <T th="อัลบั้มทั้งหมด" en="All albums" /></Link>
      <div className="album-head">
        <div>
          <h1>{album.slug === OTHER_ALBUM ? <T th="อื่น ๆ" en="Others" /> : <Bilingual text={album.name} />}</h1>
          <p>{album.date ? `${showDate(album.date)} · ` : null}<PhotoCount count={album.images.length} /></p>
        </div>
        {album.link ? (
          <a className="album-link" href={album.link} target="_blank" rel="noopener noreferrer">
            <T th="ดูรูปทั้งหมด" en="View all photos" />
          </a>
        ) : null}
      </div>
      <GalleryGrid images={album.images} />
    </>
  );
}
