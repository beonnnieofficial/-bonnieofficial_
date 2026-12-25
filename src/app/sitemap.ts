import type { MetadataRoute } from "next";
import { GALLERY_PATH } from "@/config/navigation";
import { siteUrl } from "@/config/site";
import { getGallery } from "@/lib/sheets/queries";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["", "/series", "/awards", "/archive", "/social", "/youtube", "/contact", "/food", "/about"];
  if ((await getGallery()).length > 0) paths.push(GALLERY_PATH);
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
