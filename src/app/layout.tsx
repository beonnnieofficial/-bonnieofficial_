import type { Metadata, Viewport } from "next";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { Banner } from "@/components/layout/banner";
import { Footer } from "@/components/layout/footer";
import { Sidebar } from "@/components/layout/sidebar";
import { GALLERY_PATH, mainNav } from "@/config/navigation";
import { site } from "@/config/site";
import { lineSeed } from "@/lib/fonts";
import { imageUrl } from "@/lib/media";
import { getBanners, getConfig, getGallery } from "@/lib/sheets/queries";

/** ทุกหน้าดึงข้อมูลจากชีตใหม่ทุก 5 นาที */
export const revalidate = 300;

export const viewport: Viewport = { themeColor: "#c084fc" };

export async function generateMetadata(): Promise<Metadata> {
  const config = await getConfig();
  const name = config.siteName || site.defaultName;
  const image = config.profileImage ? imageUrl(config.profileImage, 1200) : "/images/profile.webp";
  return {
    metadataBase: new URL(site.url),
    title: { default: name, template: `%s | ${name}` },
    description: site.description,
    openGraph: { type: "website", locale: "th_TH", siteName: name, images: [image] },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [config, banners, gallery] = await Promise.all([getConfig(), getBanners(), getGallery()]);
  const nav = gallery.length > 0 ? mainNav : mainNav.filter((item) => item.href !== GALLERY_PATH);

  return (
    <html lang="th" className={lineSeed.variable}>
      <body>
        <Banner images={banners} />
        <header className="navbar">
          <span className="nav-logo">{config.siteName || site.defaultName}</span>
        </header>
        <div className="main">
          <Sidebar items={nav} />
          <main className="content">{children}</main>
        </div>
        <Footer />
      </body>
    </html>
  );
}
