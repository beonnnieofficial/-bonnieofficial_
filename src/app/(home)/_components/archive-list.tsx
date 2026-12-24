"use client";

import { useRef, useState } from "react";
import { FilterBar } from "@/components/ui/filter-bar";
import { Pager } from "@/components/ui/pager";
import { VideoLink } from "@/components/ui/video-link";
import { formatDateKey } from "@/lib/dates";
import type { ArchiveVideo } from "@/lib/sheets/types";
import { VideoSlider } from "./video-slider";

/** แบ่งย่อยเป็นงาน ๆ ตามชื่อในคอลัมน์ event */
const PRESS_TOUR = "Press Tour";
const ALL = "All";
const LIVE = "Live";
const OTHER = "Other";
/** หมวดย่อยของ Live ชื่อต้องตรงกับคอลัมน์ event ถ้าว่างหรือไม่ตรงจะอยู่ใน Other */
const LIVE_TYPES = ["GMMTV Live House", "GMMTV Live", "GMMTV Official", OTHER];
const FILTERS = [ALL, "Interview", LIVE, "Show", PRESS_TOUR];

/** คอมแถวละ 4 คลิป 3 แถว */
const PAGE_SIZE = 12;
/** Press Tour งานที่มีคลิปเกินหนึ่งแถวจะเลื่อนซ้ายขวาแทน */
const ROW_SIZE = 4;

const isIn = (video: ArchiveVideo, category: string) =>
  video.category.toLowerCase() === category.toLowerCase();

const liveType = (video: ArchiveVideo) =>
  LIVE_TYPES.find((type) => type.toLowerCase() === video.event.toLowerCase()) ?? OTHER;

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

function VideoCard({ video, showEvent = false }: { video: ArchiveVideo; showEvent?: boolean }) {
  return (
    <div className="archive-card">
      <VideoLink video={video} className="yt-card" titleClassName="yt-card-title" />
      <p className="archive-meta">
        {video.category ? <span className="series-card-role-badge">{video.category}</span> : null}
        {showEvent && video.event && isIn(video, PRESS_TOUR) ? <span>{video.event}</span> : null}
        {video.date ? <time dateTime={video.date}>{formatDateKey(video.date)}</time> : null}
      </p>
    </div>
  );
}

function VideoGrid({ videos, showEvent }: { videos: ArchiveVideo[]; showEvent?: boolean }) {
  return (
    <div className="yt-page-grid archive-grid">
      {videos.map((video, i) => <VideoCard key={`${video.id}-${i}`} video={video} showEvent={showEvent} />)}
    </div>
  );
}

export function ArchiveList({ videos }: { videos: ArchiveVideo[] }) {
  const [filter, setFilter] = useState(ALL);
  const [subFilter, setSubFilter] = useState(ALL);
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const inFilter = filter === ALL ? videos : videos.filter((video) => isIn(video, filter));
  const inLiveType = (type: string) =>
    type === ALL ? inFilter : inFilter.filter((video) => liveType(video) === type);
  const shown = filter === LIVE ? inLiveType(subFilter) : inFilter;

  function choose(next: string) {
    setFilter(next);
    setSubFilter(ALL);
    setPage(1);
  }

  function chooseLiveType(next: string, button: HTMLButtonElement) {
    setSubFilter(next);
    setPage(1);
    button.scrollIntoView({ block: "nearest", inline: "center" });
  }

  function goTo(next: number) {
    setPage(next);
    top.current?.scrollIntoView();
  }

  let content = (
    <>
      <VideoGrid videos={shown.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)} showEvent />
      <Pager page={page} pageCount={Math.ceil(shown.length / PAGE_SIZE)} onChange={goTo} />
    </>
  );
  if (shown.length === 0) {
    content = <p className="empty-state">ยังไม่มีวิดีโอในหมวดนี้</p>;
  } else if (filter === PRESS_TOUR) {
    content = (
      <>
        {groupByEvent(shown).map(([event, eventVideos]) => (
          <section key={event} className="archive-group">
            <h2>{event}</h2>
            {eventVideos.length > ROW_SIZE ? (
              <VideoSlider>
                {eventVideos.map((video, i) => <VideoCard key={`${video.id}-${i}`} video={video} />)}
              </VideoSlider>
            ) : (
              <VideoGrid videos={eventVideos} />
            )}
          </section>
        ))}
      </>
    );
  }

  return (
    <div className="archive-list" ref={top}>
      <FilterBar options={FILTERS} value={filter} onChange={choose} />
      {filter === LIVE ? (
        <div className="sub-filters" role="group" aria-label="หมวดย่อยของ Live">
          {[ALL, ...LIVE_TYPES].map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={type === subFilter}
              onClick={(e) => chooseLiveType(type, e.currentTarget)}
            >
              {type} <span>{inLiveType(type).length}</span>
            </button>
          ))}
        </div>
      ) : null}
      {content}
    </div>
  );
}
