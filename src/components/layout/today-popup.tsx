"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { EventItem } from "@/components/ui/event-item";
import { bangkokToday, formatDateKey } from "@/lib/dates";
import type { ScheduleEvent } from "@/lib/sheets/types";

/** เก็บวันที่ที่ปิดป๊อปอัปไว้ วันถัดไปค่าจะไม่ตรงและป๊อปอัปขึ้นใหม่เอง */
const STORAGE_KEY = "today-popup-dismissed";
const subscribeToNothing = () => () => {};

/** บางเบราว์เซอร์ปิดการเก็บข้อมูลไว้ กรณีนั้นป๊อปอัปจะขึ้นทุกครั้งที่โหลดหน้า */
function isDismissed(date: string): boolean {
  try {
    return [localStorage, sessionStorage].some((s) => s.getItem(STORAGE_KEY) === date);
  } catch {
    return false;
  }
}

function dismiss(date: string, scope: "day" | "visit") {
  try {
    (scope === "day" ? localStorage : sessionStorage).setItem(STORAGE_KEY, date);
  } catch {
    // เก็บไม่ได้ก็ยังปิดป๊อปอัปได้ตามปกติ
  }
}

type Props = {
  title: string;
  noticeTh: string;
  noticeEn: string;
  /** งานช่วงใกล้ ๆ นี้ ป๊อปอัปเลือกเฉพาะของวันนี้ตามเวลาไทย */
  events: ScheduleEvent[];
};

export function TodayPopup({ title, noticeTh, noticeEn, events }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const today = useSyncExternalStore(subscribeToNothing, bangkokToday, () => "");
  const todayEvents = events.filter((event) => event.date === today);
  const hasEvents = todayEvents.length > 0;

  useEffect(() => {
    const el = dialog.current;
    if (hasEvents && el && !el.open && !isDismissed(today)) el.showModal();
  }, [hasEvents, today]);

  if (!hasEvents) return null;
  const close = () => dialog.current?.close();

  return (
    // กด Esc ปุ่มปิด หรือพื้นหลัง จบที่ onClose เหมือนกัน
    <dialog
      ref={dialog}
      className="today-popup"
      aria-labelledby="today-popup-title"
      onClose={() => dismiss(today, "visit")}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="today-popup-card">
        <header className="today-popup-head">
          <h2 id="today-popup-title">{title}</h2>
          <p>{formatDateKey(today)}</p>
          <button type="button" className="today-popup-x" aria-label="ปิด" onClick={close}>&#x2715;</button>
        </header>
        <div className="today-popup-body">
          {todayEvents.map((event, i) => (
            <EventItem key={`${event.title}-${i}`} event={event} hideEmpty />
          ))}
          <div className="schedule-detail-notice">
            {noticeTh}
            <span>{noticeEn}</span>
          </div>
        </div>
        <footer className="today-popup-actions">
          <button
            type="button"
            className="today-popup-hide"
            onClick={() => {
              dismiss(today, "day");
              close();
            }}
          >
            วันนี้ไม่ต้องแสดงอีก
          </button>
          <button type="button" className="today-popup-close" onClick={close}>ปิด</button>
        </footer>
      </div>
    </dialog>
  );
}
