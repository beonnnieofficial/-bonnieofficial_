import type { Metadata } from "next";
import { VideoLink } from "@/components/ui/video-link";
import { getChannelVideos } from "@/lib/sheets/queries";

export const metadata: Metadata = { title: "YouTube", alternates: { canonical: "/youtube" } };

export default async function YoutubePage() {
  const videos = await getChannelVideos();
  return (
    <>
      <h1 className="yt-label">YOUTUBE</h1>
      <div className="yt-page-grid">
        {videos.map((video, i) => (
          <VideoLink key={`${video.id}-${i}`} video={video} className="yt-card" titleClassName="yt-card-title" />
        ))}
      </div>
    </>
  );
}
