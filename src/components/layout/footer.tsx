import Link from "next/link";
import { Bilingual, T } from "@/components/ui/t";
import { siteOwner } from "@/config/site";
import { bangkokToday } from "@/lib/dates";
import { isExternal } from "@/lib/media";
import type { FooterContent, LinkItem } from "@/lib/sheets/types";

/** ชื่อในคอลัมน์ label ของแถว social ชื่ออื่นจะได้ไอคอนรูปลิงก์ */
const icons: Record<string, string> = {
  x: "fa-brands fa-x-twitter",
  instagram: "fa-brands fa-instagram",
  youtube: "fa-brands fa-youtube",
  linkedin: "fa-brands fa-linkedin",
  tiktok: "fa-brands fa-tiktok",
  facebook: "fa-brands fa-facebook",
  weibo: "fa-brands fa-weibo",
  line: "fa-brands fa-line",
};

function FooterLink({ link, children }: { link: LinkItem; children?: React.ReactNode }) {
  const content = children ?? <Bilingual text={link.label} />;
  const label = children ? link.label : undefined;
  if (!isExternal(link.href)) return <Link href={link.href} aria-label={label}>{content}</Link>;
  return <a href={link.href} aria-label={label} target="_blank" rel="noopener noreferrer">{content}</a>;
}

export function Footer({ content }: { content: FooterContent }) {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        <div className="footer-socials">
          {content.socials.map((link) => (
            <FooterLink key={link.label} link={link}>
              <i className={icons[link.label.toLowerCase()] ?? "fa-solid fa-link"} aria-hidden="true" />
            </FooterLink>
          ))}
        </div>
        {content.columns.map((column) => (
          <div key={column.title} className="footer-column">
            <h3><Bilingual text={column.title} /></h3>
            <ul>
              {column.links.map((link) => <li key={link.label}><FooterLink link={link} /></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="footer-bottom">
        © {bangkokToday().slice(0, 4)} {siteOwner} ·{" "}
        <T
          th="จัดทำโดยบ้านเบส ไม่ใช่เว็บไซต์ทางการของศิลปินหรือต้นสังกัด"
          en="Run by a fan base. Not an official website of the artist or her agency."
        />
      </p>
    </footer>
  );
}
