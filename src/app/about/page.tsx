import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/ui/t";
import { siteOwner } from "@/config/site";

export const metadata: Metadata = { title: "About Us", alternates: { canonical: "/about" } };

const sections = [
  { icon: "fa-regular fa-calendar", th: "ตารางงาน", en: "Schedule", href: "/#schedule" },
  { icon: "fa-solid fa-film", th: "ผลงานซีรีส์", en: "Series", href: "/series" },
  { icon: "fa-solid fa-circle-play", th: "คลิปย้อนหลัง", en: "VDO Archive", href: "/archive" },
  { icon: "fa-solid fa-hashtag", th: "โพสต์จากโซเชียล", en: "Social Archive", href: "/social" },
  { icon: "fa-solid fa-utensils", th: "คิว Food Support", en: "Food Support", href: "/food" },
];

const notes = [
  {
    th: "เว็บนี้จัดทำโดยบ้านเบส ไม่ใช่เว็บไซต์ทางการของศิลปินหรือต้นสังกัด",
    en: "This site is run by a fan base and is not an official website of Bonnie or the agency.",
  },
  { th: "ลิขสิทธิ์ภาพและวิดีโอเป็นของเจ้าของผลงาน", en: "Photos and videos belong to their respective owners." },
  {
    th: "ตารางงานอาจเปลี่ยนแปลงได้ โปรดตรวจสอบกับผู้จัดงานอีกครั้ง",
    en: "Schedules may change, so please check with the event organizer.",
  },
  {
    th: "หน้า Food Support แสดงชื่อและบัญชีโซเชียลของผู้ส่ง",
    en: "The Food Support page shows senders’ names and social accounts.",
  },
];

export default function AboutPage() {
  return (
    <>
      <h1 className="contact-label"><T th="เกี่ยวกับเรา" en="About Us" /></h1>
      <div className="about-page">
        <section className="about-lead">
          <h2>{siteOwner}</h2>
          <p className="about-tag"><T th="บ้านเบสของบอนนี่ ภัทราภัสร์" en="Bonnie Pattraphus Fan Base" /></p>
          <p className="about-text">
            <T
              th="BONNIE OFFICIAL TH คือบ้านเบส (Fan Base) ของบอนนี่ ภัทราภัสร์ โบรัชตะสุวรรณ์ เรารวบรวมตารางงาน ผลงาน รางวัล วิดีโอ และโพสต์ต่าง ๆ ไว้ในที่เดียว เพื่อให้เอนี่sติดตามและสนับสนุนบอนนี่ได้ง่ายขึ้น"
              en="BONNIE OFFICIAL TH is a fan base for Bonnie Pattraphus Borattasuwan. We bring Bonnie’s schedule, work, awards, videos and posts together in one place, so ANYs can follow and support Bonnie more easily."
            />
          </p>
        </section>
        <section>
          <h2 className="about-heading"><T th="ในเว็บมีอะไรบ้าง" en="What you’ll find here" /></h2>
          <div className="about-links">
            {sections.map(({ icon, th, en, href }) => (
              <Link key={href} href={href}>
                <i className={icon} aria-hidden="true" />
                <T th={th} en={en} />
              </Link>
            ))}
          </div>
        </section>
        <section>
          <h2 className="about-heading"><T th="หมายเหตุ" en="Please note" /></h2>
          <ul className="about-notes">
            {notes.map(({ th, en }) => <li key={en}><T th={th} en={en} /></li>)}
          </ul>
        </section>
        <p className="about-contact">
          <T th="พบข้อมูลผิดหรืออยากแนะนำเพิ่มเติม" en="Spotted a mistake or have a suggestion?" />
          <Link href="/contact" className="food-form-link"><T th="ทักบ้านเบส" en="Contact us" /></Link>
        </p>
      </div>
    </>
  );
}
