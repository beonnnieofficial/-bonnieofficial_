import { bangkokToday } from "@/lib/dates";
import { getConfig, getOfficialVideos, getSchedule, getSocials } from "@/lib/sheets/queries";
import { ProfileCard } from "./_components/profile-card";
import { Schedule } from "./_components/schedule";
import { SocialGrid } from "./_components/social-grid";
import { VideoSlider } from "./_components/video-slider";
import { VideoLink } from "@/components/ui/video-link";

export default async function ProfilePage() {
  const [config, events, socials, videos] = await Promise.all([
    getConfig(), getSchedule(), getSocials(), getOfficialVideos(),
  ]);

  return (
    <>
      <div className="profile-header-row">
        <ProfileCard photo={config.profileImage || "/images/profile.webp"} />
        <Schedule events={events} initialToday={bangkokToday()} />
      </div>
      <SocialGrid socials={socials} />
      <section className="yt-section">
        <h2 className="yt-label">OFFICIAL VIDEO</h2>
        <VideoSlider>
          {videos.map((video, i) => (
            <VideoLink key={`${video.id}-${i}`} video={video} className="yt-link" imageClassName="yt-thumb" titleClassName="yt-title" />
          ))}
        </VideoSlider>
      </section>
    </>
  );
}
