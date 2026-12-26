"use client";

import { useRef, useState } from "react";
import { FilterBar } from "@/components/ui/filter-bar";
import { Pager } from "@/components/ui/pager";
import { Bilingual, T } from "@/components/ui/t";
import { VideoLink } from "@/components/ui/video-link";
import { formatDateKey } from "@/lib/dates";
import { useT } from "@/lib/lang";
import type { ArchiveVideo } from "@/lib/sheets/types";
import { VideoSlider } from "./video-slider";

const ALL = "All";
const OTHER = "Other";
/** แบ่งย่อยเป็นงาน ๆ ตามชื่อในคอลัมน์ event */
const PRESS_TOUR = "Press Tour";
/** หมวดที่แสดงคอลัมน์ event ใต้คลิป */
const SHOWS_EVENT = [PRESS_TOUR, "Behind The Scenes", "Fan Meeting"];
const FILTERS = [ALL, "Interview", "Live", "Show", ...SHOWS_EVENT];
/** หมวดย่อย ชื่อต้องตรงกับคอลัมน์ event ถ้าว่างหรือไม่ตรงจะอยู่ใน Other */
const SUB_FILTERS: Record<string, string[]> = {
  Live: ["GMMTV Live House", "GMMTV Live", "GMMTV Official", OTHER],
  Show: ["Conversations", "Song", "Kazz", OTHER],
};

/** คอมแถวละ 4 คลิป 3 แถว */
const PAGE_SIZE = 12;
/** Press Tour งานที่มีคลิปเกินหนึ่งแถวจะเลื่อนซ้ายขวาแทน */
const ROW_SIZE = 4;

/** ไม่สนตัวเล็กตัวใหญ่ ช่องว่าง และ s ท้ายคำ เช่น Behind The Scene, Fanmeeting */
const categoryKey = (category: string) => category.toLowerCase().replace(/\s+/g, "").replace(/s$/, "");
const isIn = (video: ArchiveVideo, category: string) =>
  categoryKey(video.category) === categoryKey(category);

const subTypeOf = (video: ArchiveVideo, types: string[]) =>
  types.find((type) => type.toLowerCase() === video.event.toLowerCase()) ?? OTHER;

const OTHERS = "อื่น ๆ / Others";

/** videos เรียงใหม่ไปเก่ามาแล้ว งานที่มีคลิปใหม่สุดจึงอยู่บนสุด คลิปที่ไม่มีชื่องานอยู่ท้าย */
function groupByEvent(videos: ArchiveVideo[]): [event: string, videos: ArchiveVideo[]][] {
  const groups = new Map<string, ArchiveVideo[]>();
  for (const video of videos) {
    groups.set(video.event, [...(groups.get(video.event) ?? []), video]);
  }
  const others = groups.get("");
  groups.delete("");
  return others ? [...groups, [OTHERS, others]] : [...groups];
}

function VideoCard({ video, showEvent = false }: { video: ArchiveVideo; showEvent?: boolean }) {
  return (
    <div className="archive-card">
      <VideoLink video={video} className="yt-card" titleClassName="yt-card-title" />
      <p className="archive-meta">
        {video.category ? <span className="series-card-role-badge">{video.category}</span> : null}
        {showEvent && video.event && SHOWS_EVENT.some((category) => isIn(video, category)) ? <span>{video.event}</span> : null}
        {video.date ? <time dateTime={video.date}>{formatDateKey(video.date)}</time> : null}
      </p>
    </div>
  );
}

function VideoGrid({ videos, showEvent }: { videos: ArchiveVideo[]; showEvent?: boolean }) {
  return (
    <div className="yt-page-grid archive-grid">
      {videos.map((video, i) => <VideoCard key={`${video.url}-${i}`} video={video} showEvent={showEvent} />)}
    </div>
  );
}

export function ArchiveList({ videos }: { videos: ArchiveVideo[] }) {
  const t = useT();
  const [filter, setFilter] = useState(ALL);
  const [subFilter, setSubFilter] = useState(ALL);
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const inFilter = filter === ALL ? videos : videos.filter((video) => isIn(video, filter));
  const subTypes = SUB_FILTERS[filter];
  const inSubType = (type: string) =>
    type === ALL || !subTypes ? inFilter : inFilter.filter((video) => subTypeOf(video, subTypes) === type);
  const shown = inSubType(subFilter);

  function choose(next: string) {
    setFilter(next);
    setSubFilter(ALL);
    setPage(1);
  }

  function chooseSubType(next: string, button: HTMLButtonElement) {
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
    content = <p className="empty-state"><T th="ยังไม่มีวิดีโอในหมวดนี้" en="No videos in this category yet" /></p>;
  } else if (filter === PRESS_TOUR) {
    content = (
      <>
        {groupByEvent(shown).map(([event, eventVideos]) => (
          <section key={event} className="archive-group">
            <h2>{event === OTHERS ? <Bilingual text={event} /> : event}</h2>
            {eventVideos.length > ROW_SIZE ? (
              <VideoSlider>
                {eventVideos.map((video, i) => <VideoCard key={`${video.url}-${i}`} video={video} />)}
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
      {subTypes ? (
        <div className="sub-filters" role="group" aria-label={t(`หมวดย่อยของ ${filter}`, `${filter} subcategories`)}>
          {[ALL, ...subTypes].map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={type === subFilter}
              onClick={(e) => chooseSubType(type, e.currentTarget)}
            >
              {type} <span>{inSubType(type).length}</span>
            </button>
          ))}
        </div>
      ) : null}
      {content}
    </div>
  );
}
