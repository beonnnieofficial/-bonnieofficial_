"use client";

import { useEffect, useRef, useState } from "react";
import { T } from "./t";

type Widgets = {
  createTweet(id: string, parent: HTMLElement, options: object): Promise<HTMLElement | undefined>;
};

declare global {
  interface Window {
    twttr?: { widgets?: Widgets };
  }
}

const SCRIPT_URL = "https://platform.twitter.com/widgets.js";
const TIMEOUT_MS = 15_000;

let widgets: Promise<Widgets> | undefined;

/** โหลดสคริปต์ของ X ครั้งเดียว และโหลดเฉพาะเมื่อมีโพสต์ใกล้จะเลื่อนมาถึง */
function loadWidgets(): Promise<Widgets> {
  widgets ??= new Promise<Widgets>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.twttr?.widgets ? resolve(window.twttr.widgets) : reject(new Error("X widgets missing"));
    script.onerror = () => reject(new Error("X widgets blocked"));
    document.head.append(script);
  }).catch((error) => {
    widgets = undefined;
    throw error;
  });
  return widgets;
}

/** การ์ดโพสต์ของ X ถ้าโพสต์ถูกลบหรือโหลดไม่ได้จะบอกให้ไปดูที่ลิงก์ใต้การ์ดแทน */
export function XPost({ id }: { id: string }) {
  const container = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    const parent = container.current;
    if (!parent) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const slot = document.createElement("div");
    parent.append(slot);

    const finish = (next: "ready" | "failed") => {
      clearTimeout(timer);
      if (!cancelled) setStatus(next);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => finish("failed"), TIMEOUT_MS);
        loadWidgets()
          .then((api) => (cancelled ? undefined : api.createTweet(id, slot, { dnt: true, align: "center" })))
          .then((card) => finish(card ? "ready" : "failed"))
          .catch(() => finish("failed"));
      },
      { rootMargin: "600px" },
    );
    observer.observe(parent);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer.disconnect();
      slot.remove();
    };
  }, [id]);

  return (
    <div className={`x-post ${status}`}>
      <div ref={container} />
      {status === "loading" ? <p className="x-post-note"><T th="กำลังโหลดโพสต์…" en="Loading post…" /></p> : null}
      {status === "failed" ? (
        <p className="x-post-note">
          <T
            th="แสดงโพสต์นี้ในหน้าเว็บไม่ได้ กด “ดูบน X” ด้านล่างได้เลย"
            en="This post can’t be shown here. Use “View on X” below."
          />
        </p>
      ) : null}
    </div>
  );
}
