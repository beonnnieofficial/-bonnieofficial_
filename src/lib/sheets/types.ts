import type { Texts } from "@/config/texts";

/** แท็บเสริมที่เปิดใช้โดยใส่เลข gid ในแท็บ Config เช่น key "series_gid" */
export type OptionalTab = "archive" | "posts" | "series" | "gallery" | "profile" | "menu" | "footer";

export type SiteConfig = {
  texts: Texts;
  profileImage: string;
  popupEnabled: boolean;
  /** ไม่มีค่า = ยังไม่ได้เพิ่มแท็บนั้นในชีต */
  gids: Partial<Record<OptionalTab, string>>;
};

export type ScheduleEvent = {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  location: string;
  /** ลิงก์แผนที่ของสถานที่ ว่าง = ไม่แสดงปุ่มแผนที่ */
  map: string;
  time: string;
  livestream: string;
  with: string;
  note: string;
};

export type Social = { platform: string; image: string; link: string; followers: string };
/** id ว่างคือคลิปจากเว็บอื่นที่ไม่ใช่ YouTube, image คือปกที่ใส่เองในชีต */
export type Video = { id: string; url: string; title: string; image?: string };
/** คลิปย้อนหลัง event คือชื่องานของ Press Tour ชื่อเรื่องของ Behind The Scenes หรือหมวดย่อยของ Live และ Show, date เป็น YYYY-MM-DD หรือว่าง */
export type ArchiveVideo = Video & { category: string; event: string; date: string };
/** โพสต์บน X, category บอกว่าต้นทางมาจากช่องทางไหน */
export type SocialPost = { id: string; url: string; category: string; date: string };
/** date เป็น YYYY-MM-DD หรือว่าง, status ว่างคือยังไม่ได้ส่ง */
export type FoodItem = {
  date: string;
  time: string;
  name: string;
  account: string;
  event: string;
  amount: string;
  status: string;
};
/** items เป็น null เมื่ออ่านแท็บนั้นไม่ได้ */
export type FoodGroup = { label: string; labelEn: string; items: FoodItem[] | null };
export type Contact = { platform: string; handle: string; url: string; icon: string };
export type Award = { award: string; date: string; event: string };
/** album คือชื่องาน, albumCover คือปกที่ไม่แสดงในอัลบั้ม, albumLink คือลิงก์โฟลเดอร์รูปทั้งหมด */
export type GalleryImage = { image: string; caption: string; date: string; album: string; albumCover: string; albumLink: string };

export type Series = {
  title: string;
  year: string;
  role: string;
  image: string;
  watch: string;
  trailer: string;
  behindTheScenes?: string;
  /** ค่า CSS object-position เช่น "30% center" */
  imagePosition: string;
};

export type ProfileFact = { labelTh: string; valueTh: string; labelEn: string; valueEn: string };
export type ProfileGroup = { heading: string; items: string[] };
export type Profile = {
  info: ProfileFact[];
  colors: { labelTh: string; labelEn: string; items: { th: string; en: string; hex: string }[] };
  food: ProfileGroup[];
  hobby: ProfileGroup[];
};

export type LinkItem = { label: string; href: string };
export type MenuItem = LinkItem & { icon: string };
export type FooterContent = { socials: LinkItem[]; columns: { title: string; links: LinkItem[] }[] };
