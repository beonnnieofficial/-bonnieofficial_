"use client";

import { useRef, useState } from "react";
import { XPost } from "@/components/ui/x-post";
import { formatDateKey } from "@/lib/dates";
import type { SocialPost } from "@/lib/sheets/types";

const CATEGORIES = [
  "All", "X", "Instagram Post", "Instagram Story", "IG Broadcast", "TikTok", "Weibo", "Other",
];
const PAGE_SIZE = 12;

const inCategory = (posts: SocialPost[], category: string) =>
  category === "All"
    ? posts
    : posts.filter((post) => post.category.toLowerCase() === category.toLowerCase());

export function PostList({ posts }: { posts: SocialPost[] }) {
  const [category, setCategory] = useState("All");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const top = useRef<HTMLDivElement>(null);
  const matching = inCategory(posts, category);

  function choose(next: string, button: HTMLButtonElement) {
    setCategory(next);
    setLimit(PAGE_SIZE);
    button.scrollIntoView({ block: "nearest", inline: "center" });
    // เลื่อนอ่านลงไปไกลแล้วเปลี่ยนหมวด ให้กลับมาเริ่มที่โพสต์แรก
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView();
  }

  return (
    <div className="post-layout" ref={top}>
      <div className="post-filters" role="group" aria-label="หมวด">
        <p className="post-filters-title">หมวด</p>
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
        {matching.length === 0 ? <p className="empty-state">ยังไม่มีโพสต์ในหมวดนี้</p> : null}
        {matching.slice(0, limit).map((post) => (
          <article key={`${post.id}-${post.category}`}>
            <XPost id={post.id} />
            <p className="archive-meta">
              {post.category ? <span className="series-card-role-badge">{post.category}</span> : null}
              {post.date ? <time dateTime={post.date}>{formatDateKey(post.date)}</time> : null}
              <a className="post-link" href={post.url} target="_blank" rel="noopener noreferrer">
                ดูบน X ↗
              </a>
            </p>
          </article>
        ))}
        {matching.length > limit ? (
          <button type="button" className="post-more" onClick={() => setLimit(limit + PAGE_SIZE)}>
            ดูเพิ่มเติม
          </button>
        ) : null}
      </div>
    </div>
  );
}
