"use client";

import { useState } from "react";
import { FilterBar } from "@/components/ui/filter-bar";
import { VideoLink } from "@/components/ui/video-link";
import { formatDateKey } from "@/lib/dates";
import type { ArchiveVideo } from "@/lib/sheets/types";

const FILTERS = ["All", "Interview", "Live", "Show"];

export function ArchiveList({ videos }: { videos: ArchiveVideo[] }) {
  const [filter, setFilter] = useState("All");
  const shown =
    filter === "All" ? videos : videos.filter((v) => v.category.toLowerCase() === filter.toLowerCase());

  return (
    <>
      <FilterBar options={FILTERS} value={filter} onChange={setFilter} />
      {shown.length > 0 ? (
        <div className="yt-page-grid">
          {shown.map((video, i) => (
            <div key={`${video.id}-${i}`}>
              <VideoLink video={video} className="yt-card" titleClassName="yt-card-title" />
              <p className="archive-meta">
                {video.category ? <span className="series-card-role-badge">{video.category}</span> : null}
                {video.date ? <time dateTime={video.date}>{formatDateKey(video.date)}</time> : null}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-state">ยังไม่มีวิดีโอในหมวดนี้</p>
      )}
    </>
  );
}
