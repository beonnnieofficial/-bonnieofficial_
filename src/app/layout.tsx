import type { Metadata, Viewport } from "next";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { BackToTop } from "@/components/layout/back-to-top";
import { Banner } from "@/components/layout/banner";
import { Footer } from "@/components/layout/footer";
import { LangSwitch } from "@/components/layout/lang-switch";
import { Sidebar } from "@/components/layout/sidebar";
import { TodayPopup } from "@/components/layout/today-popup";
import { GALLERY_PATH } from "@/config/navigation";
import { siteUrl } from "@/config/site";
import { lineSeed } from "@/lib/fonts";
import { imageUrl } from "@/lib/media";
import { getBanners, getConfig, getFooter, getGallery, getMenu, getPopupEvents } from "@/lib/sheets/queries";

/** ทุกหน้าดึงข้อมูลจากชีตใหม่ทุก 5 นาที */
export const revalidate = 300;

/** รันก่อนวาดหน้า คนที่เลือกอังกฤษไว้จึงไม่เห็นภาษาไทยแวบขึ้นมาก่อน (ดู lib/lang.ts) */
const LANG_SCRIPT = `try{if(localStorage.getItem("lang")==="en")document.documentElement.lang="en"}catch{}`;

export const viewport: Viewport = { themeColor: "#c084fc" };

export async function generateMetadata(): Promise<Metadata> {
  const config = await getConfig();
  const name = config.texts.site_name;
  const image = config.profileImage ? imageUrl(config.profileImage, 1200) : "/images/profile.webp";
  return {
    metadataBase: new URL(siteUrl),
    title: { default: name, template: `%s | ${name}` },
    description: config.texts.site_description,
    openGraph: { type: "website", locale: "th_TH", siteName: name, images: [image] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [config, banners, gallery, menu, footer, popupEvents] = await Promise.all([
    getConfig(), getBanners(), getGallery(), getMenu(), getFooter(), getPopupEvents(),
  ]);
  const nav = gallery.length > 0 ? menu : menu.filter((item) => item.href !== GALLERY_PATH);

  return (
    <html lang="th" className={lineSeed.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        <Banner images={banners} />
        <header className="navbar">
          <span className="nav-logo">{config.texts.site_name}</span>
          <LangSwitch />
        </header>
        <div className="main">
          <Sidebar items={nav} />
          <main className="content">{children}</main>
        </div>
        <Footer content={footer} />
        <BackToTop />
        {config.popupEnabled ? (
          <TodayPopup
            title={config.texts.popup_title}
            noticeTh={config.texts.schedule_notice_th}
            noticeEn={config.texts.schedule_notice_en}
            events={popupEvents}
          />
        ) : null}
      </body>
    </html>
  );
}
