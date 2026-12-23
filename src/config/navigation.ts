export type NavIcon = "home" | "youtube" | "gallery" | "contact" | "income" | "food";

export type NavItem = {
  label: string;
  href: string;
  icon: NavIcon;
  /** path อื่นที่ให้ถือว่าอยู่ในเมนูนี้ด้วย */
  alsoActiveOn?: string[];
  external?: boolean;
};

export const GALLERY_PATH = "/gallery";

export const mainNav: NavItem[] = [
  { label: "HOME", href: "/", icon: "home", alsoActiveOn: ["/series", "/awards"] },
  { label: "YOUTUBE", href: "/youtube", icon: "youtube" },
  { label: "GALLERY", href: GALLERY_PATH, icon: "gallery" },
  { label: "CONTACT US", href: "/contact", icon: "contact" },
  {
    label: "INCOME-EXPENSE",
    href: "https://income-expenses-mocha.vercel.app/",
    icon: "income",
    external: true,
  },
  {
    label: "FOOD SUPPORT",
    href: "https://bonnie-food-suport.vercel.app/queue",
    icon: "food",
    external: true,
  },
];

export const homeTabs = [
  { label: "PROFILE", href: "/" },
  { label: "SERIES", href: "/series" },
  { label: "AWARDS", href: "/awards" },
];
