import type { MenuItem } from "@/lib/sheets/types";

export const GALLERY_PATH = "/gallery";

export const homeTabs = [
  { label: "PROFILE", href: "/" },
  { label: "SERIES", href: "/series" },
  { label: "AWARDS", href: "/awards" },
  { label: "VDO ARCHIVE", href: "/archive" },
  { label: "SOCIAL ARCHIVE", href: "/social" },
];

/** ใช้จนกว่าจะเพิ่มแท็บ Menu ในชีต (ดู README) */
export const fallbackMenu: MenuItem[] = [
  { label: "HOME", href: "/", icon: "home" },
  { label: "YOUTUBE", href: "/youtube", icon: "youtube" },
  { label: "GALLERY", href: GALLERY_PATH, icon: "gallery" },
  { label: "CONTACT US", href: "/contact", icon: "contact" },
  { label: "INCOME-EXPENSE", href: "https://income-expenses-mocha.vercel.app/", icon: "income" },
  { label: "FOOD SUPPORT", href: "https://bonnie-food-suport.vercel.app/queue", icon: "food" },
];
