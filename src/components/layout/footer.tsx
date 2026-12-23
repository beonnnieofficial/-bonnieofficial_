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
  const newTab = isExternal(link.href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a href={link.href} aria-label={children ? link.label : undefined} {...newTab}>
      {children ?? link.label}
    </a>
  );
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
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => <li key={link.label}><FooterLink link={link} /></li>)}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
