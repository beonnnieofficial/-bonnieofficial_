export type SiteConfig = {
  siteName: string;
  profileImage: string;
  /** ว่าง = ยังไม่ได้เพิ่มแท็บนี้ในชีต */
  seriesGid: string;
  galleryGid: string;
};

export type ScheduleEvent = {
  /** YYYY-MM-DD */
  date: string;
  title: string;
  location: string;
  time: string;
  livestream: string;
  with: string;
  note: string;
};

export type Social = { platform: string; image: string; link: string; followers: string };
export type Video = { id: string; url: string; title: string };
export type Contact = { platform: string; handle: string; url: string; icon: string };
export type Award = { award: string; date: string; event: string };
export type GalleryImage = { image: string; caption: string; date: string };

export type Series = {
  title: string;
  year: string;
  role: string;
  image: string;
  watch: string;
  trailer: string;
  /** ค่า CSS object-position เช่น "30% center" */
  imagePosition: string;
};
