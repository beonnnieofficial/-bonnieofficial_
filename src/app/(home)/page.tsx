import { bangkokToday } from "@/lib/dates";
import { getConfig, getOfficialVideos, getProfile, getSchedule, getSocials } from "@/lib/sheets/queries";
import { ProfileCard } from "./_components/profile-card";
import { Schedule } from "./_components/schedule";
import { SocialGrid } from "./_components/social-grid";
import { VideoSlider } from "./_components/video-slider";
import { VideoLink } from "@/components/ui/video-link";

export default async function ProfilePage() {
  const [{ texts, profileImage }, profile, events, socials, videos] = await Promise.all([
    getConfig(), getProfile(), getSchedule(), getSocials(), getOfficialVideos(),
  ]);

  return (
    <>
      <div className="profile-header-row">
        <ProfileCard name={texts.profile_name} photo={profileImage || "/images/profile.webp"} profile={profile} />
        <Schedule
          heading={texts.heading_schedule}
          noticeTh={texts.schedule_notice_th}
          noticeEn={texts.schedule_notice_en}
          events={events}
          initialToday={bangkokToday()}
        />
      </div>
      <SocialGrid heading={texts.heading_social} socials={socials} />
      <section className="yt-section">
        <h2 className="yt-label">{texts.heading_videos}</h2>
        <VideoSlider>
          {videos.map((video, i) => (
            <VideoLink key={`${video.id}-${i}`} video={video} className="yt-link" imageClassName="yt-thumb" titleClassName="yt-title" />
          ))}
        </VideoSlider>
      </section>
    </>
  );
}
