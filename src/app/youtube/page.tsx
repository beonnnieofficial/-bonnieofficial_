import type { Metadata } from "next";
import { VideoLink } from "@/components/ui/video-link";
import { getChannelVideos, getConfig } from "@/lib/sheets/queries";

export const metadata: Metadata = { title: "YouTube", alternates: { canonical: "/youtube" } };

export default async function YoutubePage() {
  const [{ texts }, videos] = await Promise.all([getConfig(), getChannelVideos()]);
  return (
    <>
      <h1 className="yt-label">{texts.heading_youtube}</h1>
      <div className="yt-page-grid">
        {videos.map((video, i) => (
          <VideoLink key={`${video.id}-${i}`} video={video} className="yt-card" titleClassName="yt-card-title" />
        ))}
      </div>
    </>
  );
}
