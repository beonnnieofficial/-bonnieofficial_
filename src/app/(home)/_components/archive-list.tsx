"use client";

import { useState } from "react";
import { FilterBar } from "@/components/ui/filter-bar";
import { VideoLink } from "@/components/ui/video-link";
import { formatDateKey } from "@/lib/dates";
import type { ArchiveVideo } from "@/lib/sheets/types";

/** หมวดเดียวที่แบ่งย่อยเป็นงาน ๆ จากคอลัมน์ event */
const PRESS_TOUR = "Press Tour";
const FILTERS = ["All", "Interview", "Live", "Show", PRESS_TOUR];

const isIn = (video: ArchiveVideo, category: string) =>
  video.category.toLowerCase() === category.toLowerCase();

/** videos เรียงใหม่ไปเก่ามาแล้ว งานที่มีคลิปใหม่สุดจึงอยู่บนสุด คลิปที่ไม่มีชื่องานอยู่ท้าย */
function groupByEvent(videos: ArchiveVideo[]): [event: string, videos: ArchiveVideo[]][] {
  const groups = new Map<string, ArchiveVideo[]>();
  for (const video of videos) {
    groups.set(video.event, [...(groups.get(video.event) ?? []), video]);
  }
  const others = groups.get("");
  groups.delete("");
  return others ? [...groups, ["อื่น ๆ / Others", others]] : [...groups];
}

function VideoGrid({ videos, showEvent = false }: { videos: ArchiveVideo[]; showEvent?: boolean }) {
  return (
    <div className="yt-page-grid archive-grid">
      {videos.map((video, i) => (
        <div key={`${video.id}-${i}`}>
          <VideoLink video={video} className="yt-card" titleClassName="yt-card-title" />
          <p className="archive-meta">
            {video.category ? <span className="series-card-role-badge">{video.category}</span> : null}
            {showEvent && video.event && isIn(video, PRESS_TOUR) ? <span>{video.event}</span> : null}
            {video.date ? <time dateTime={video.date}>{formatDateKey(video.date)}</time> : null}
          </p>
        </div>
      ))}
    </div>
  );
}

export function ArchiveList({ videos }: { videos: ArchiveVideo[] }) {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? videos : videos.filter((video) => isIn(video, filter));

  let content = <VideoGrid videos={shown} showEvent />;
  if (shown.length === 0) {
    content = <p className="empty-state">ยังไม่มีวิดีโอในหมวดนี้</p>;
  } else if (filter === PRESS_TOUR) {
    content = (
      <>
        {groupByEvent(shown).map(([event, eventVideos]) => (
          <section key={event} className="archive-group">
            <h2>{event}</h2>
            <VideoGrid videos={eventVideos} />
          </section>
        ))}
      </>
    );
  }

  return (
    <>
      <FilterBar options={FILTERS} value={filter} onChange={setFilter} />
      {content}
    </>
  );
}
