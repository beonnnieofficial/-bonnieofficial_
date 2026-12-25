"use client";

import { useRef, useState } from "react";
import { T } from "@/components/ui/t";
import { XPost } from "@/components/ui/x-post";
import { formatDateKey } from "@/lib/dates";
import { useT } from "@/lib/lang";
import type { SocialPost } from "@/lib/sheets/types";

const CATEGORIES = [
  "All", "X", "Instagram Post", "Instagram Story", "IG Broadcast", "TikTok", "Weibo", "Other",
];
/** กดแสดงเพิ่มเติมหนึ่งครั้งได้อย่างน้อยเท่านี้ โดยแสดงครบทั้งวันเสมอ */
const MORE_SIZE = 12;

const inCategory = (posts: SocialPost[], category: string) =>
  category === "All"
    ? posts
    : posts.filter((post) => post.category.toLowerCase() === category.toLowerCase());

/** posts เรียงใหม่ไปเก่ามาแล้ว วันแรกจึงเป็นวันล่าสุดที่มีโพสต์ */
function groupByDate(posts: SocialPost[]): [date: string, posts: SocialPost[]][] {
  const days = new Map<string, SocialPost[]>();
  for (const post of posts) days.set(post.date, [...(days.get(post.date) ?? []), post]);
  return [...days];
}

export function PostList({ posts }: { posts: SocialPost[] }) {
  const t = useT();
  const [category, setCategory] = useState("All");
  const [shownDays, setShownDays] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const days = groupByDate(inCategory(posts, category));
  const next = days[shownDays]?.[1][0];

  function showMore() {
    let count = shownDays;
    for (let added = 0; count < days.length && added < MORE_SIZE; count++) added += days[count][1].length;
    setShownDays(count);
  }

  function choose(name: string, button: HTMLButtonElement) {
    setCategory(name);
    setShownDays(1);
    button.scrollIntoView({ block: "nearest", inline: "center" });
    // เลื่อนอ่านลงไปไกลแล้วเปลี่ยนหมวด ให้กลับมาเริ่มที่โพสต์แรก
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  }

  return (
    <div className="post-layout" ref={top}>
      <div className="post-filters" role="group" aria-label={t("หมวด", "Categories")}>
        <p className="post-filters-title"><T th="หมวด" en="Categories" /></p>
        {CATEGORIES.map((option) => (
          <button
            key={option}
            type="button"
            className={option === category ? "series-filter-btn active" : "series-filter-btn"}
            aria-pressed={option === category}
            onClick={(e) => choose(option, e.currentTarget)}
          >
            {option}
            <span className="post-count">{inCategory(posts, option).length}</span>
          </button>
        ))}
      </div>

      <div className="post-feed">
        {days.length === 0 ? <p className="empty-state"><T th="ยังไม่มีโพสต์ในหมวดนี้" en="No posts in this category yet" /></p> : null}
        {days.slice(0, shownDays).map(([date, dayPosts]) => (
          <section key={date} className="post-day">
            <h2>{date ? <time dateTime={date}>{formatDateKey(date)}</time> : <T th="ไม่ระบุวันที่" en="Date unknown" />}</h2>
            {dayPosts.map((post) => (
              <article key={`${post.id}-${post.category}`}>
                <XPost id={post.id} />
                <p className="archive-meta">
                  {post.category ? <span className="series-card-role-badge">{post.category}</span> : null}
                  <a className="post-link" href={post.url} target="_blank" rel="noopener noreferrer">
                    <T th="ดูบน X" en="View on X" /> ↗
                  </a>
                </p>
              </article>
            ))}
          </section>
        ))}
        {next ? (
          <div className="post-teaser">
            <div className="post-teaser-preview" inert>
              <XPost key={next.id} id={next.id} />
            </div>
            <button type="button" onClick={showMore}>
              <span><T th="แสดงเพิ่มเติม" en="Show more" /></span>
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
