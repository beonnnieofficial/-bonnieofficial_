import type { Metadata } from "next";
import { getConfig, getContacts } from "@/lib/sheets/queries";

export const metadata: Metadata = { title: "Contact Us", alternates: { canonical: "/contact" } };

export default async function ContactPage() {
  const [{ texts }, contacts] = await Promise.all([getConfig(), getContacts()]);
  return (
    <>
      <h1 className="contact-label">{texts.heading_contact}</h1>
      <div className="contact-list">
        {contacts.map((c) => (
          <a key={c.platform} href={c.url || undefined} target="_blank" rel="noopener noreferrer" className="contact-item">
            <div className="contact-icon">{c.icon}</div>
            <div>
              <div className="contact-platform">{c.platform}</div>
              <div className="contact-handle">{c.handle}</div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
