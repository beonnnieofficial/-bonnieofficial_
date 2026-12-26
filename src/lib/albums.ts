import { formatDateKey, isDateKey } from "./dates";
import type { GalleryImage } from "./sheets/types";

export type Album = { slug: string; name: string; date: string; cover: string; link: string; images: GalleryImage[] };

/** อัลบั้มของรูปที่ไม่ได้ใส่ชื่องาน */
export const OTHER_ALBUM = "others";

/** ชื่องานในที่อยู่เว็บ เก็บภาษาไทยไว้ ตัดเครื่องหมายที่ใช้ในลิงก์ไม่ได้ */
const toSlug = (name: string) =>
  name.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || OTHER_ALBUM;

export const showDate = (date: string) => (isDateKey(date) ? formatDateKey(date) : date);

/** ถ้าไม่ได้ใส่ปก cover จะว่าง ให้ใช้รูปแรกแทน งานล่าสุดอยู่บนสุด รูปในอัลบั้มเรียงตามชีต และรูปที่ไม่มีชื่องานอยู่ท้ายสุด */
export function groupAlbums(images: GalleryImage[]): Album[] {
  const albums = new Map<string, Album>();
  for (const image of images) {
    const slug = toSlug(image.album);
    const album = albums.get(slug) ?? { slug, name: image.album, date: "", cover: "", link: "", images: [] };
    album.date ||= image.date;
    album.cover ||= image.albumCover;
    album.link ||= image.albumLink;
    album.images.push(image);
    albums.set(slug, album);
  }
  const sortKey = ({ slug, date }: Album) => (slug === OTHER_ALBUM ? "" : isDateKey(date) ? date : "0");
  return [...albums.values()].sort((a, b) => sortKey(b).localeCompare(sortKey(a)));
}
