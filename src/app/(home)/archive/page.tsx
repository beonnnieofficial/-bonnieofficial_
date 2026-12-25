import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { getArchive } from "@/lib/sheets/queries";
import { ArchiveList } from "../_components/archive-list";

export const metadata: Metadata = { title: "VDO Archive", alternates: { canonical: "/archive" } };

export default async function ArchivePage() {
  const videos = await getArchive();
  if (videos.length === 0) return <p className="empty-state"><T th="เร็ว ๆ นี้" en="Coming soon" /></p>;
  return <ArchiveList videos={videos} />;
}
