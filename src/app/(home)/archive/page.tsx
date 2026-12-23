import type { Metadata } from "next";
import { getArchive } from "@/lib/sheets/queries";
import { ArchiveList } from "../_components/archive-list";

export const metadata: Metadata = { title: "VDO Archive", alternates: { canonical: "/archive" } };

export default async function ArchivePage() {
  const videos = await getArchive();
  if (videos.length === 0) return <p className="empty-state">เร็ว ๆ นี้ / Coming soon</p>;
  return <ArchiveList videos={videos} />;
}
