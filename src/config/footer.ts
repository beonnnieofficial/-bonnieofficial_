import type { FooterContent } from "@/lib/sheets/types";

/** ใช้เมื่อแท็บ Footer ในชีตว่าง หรือยังไม่มีลิงก์จริงสักอัน */
export const fallbackFooter: FooterContent = {
  socials: [
    { label: "X", href: "https://x.com/bonnieofficial_" },
    { label: "Instagram", href: "https://instagram.com/bonnieofficialth" },
    { label: "TikTok", href: "https://tiktok.com/@bonnieofficialth_" },
    { label: "YouTube", href: "https://youtube.com/@BonnieOfficialTH" },
    { label: "LINE", href: "https://line.me/ti/g2/R-DMlUTDMJ438LTUnCQfKPWhI4jDJ-QEul5AlQ" },
  ],
  columns: [
    {
      title: "สำรวจ / Explore",
      links: [
        { label: "Profile", href: "/" },
        { label: "Series", href: "/series" },
        { label: "Awards", href: "/awards" },
        { label: "VDO Archive", href: "/archive" },
        { label: "Social Archive", href: "/social" },
      ],
    },
    {
      title: "แฟนคลับ / For Fans",
      links: [
        { label: "ตารางงาน / Schedule", href: "/#schedule" },
        { label: "Food Support", href: "/food" },
        { label: "Income-Expense", href: "https://income-expenses-mocha.vercel.app/" },
      ],
    },
    {
      title: "เกี่ยวกับ / About",
      links: [
        { label: "เกี่ยวกับเรา / About Us", href: "/about" },
        { label: "ติดต่อเรา / Contact Us", href: "/contact" },
      ],
    },
  ],
};
