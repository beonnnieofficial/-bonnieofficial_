"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { EventItem } from "@/components/ui/event-item";
import { Bilingual, T } from "@/components/ui/t";
import { bangkokToday, formatDateKey } from "@/lib/dates";
import { useT } from "@/lib/lang";
import type { ScheduleEvent } from "@/lib/sheets/types";

/** เก็บวันที่ที่กด "วันนี้ไม่ต้องแสดงอีก" วันถัดไปค่าจะไม่ตรงและป๊อปอัปขึ้นใหม่เอง */
const STORAGE_KEY = "today-popup-hidden";
const subscribeToNothing = () => () => {};

/** บางเบราว์เซอร์ปิดการเก็บข้อมูลไว้ กรณีนั้นป๊อปอัปจะขึ้นทุกครั้งที่โหลดหน้า */
function isHidden(date: string): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === date;
  } catch {
    return false;
  }
}

function hideForDay(date: string) {
  try {
    localStorage.setItem(STORAGE_KEY, date);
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
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const today = useSyncExternalStore(subscribeToNothing, bangkokToday, () => "");
  const todayEvents = events.filter((event) => event.date === today);
  const hasEvents = todayEvents.length > 0;

  useEffect(() => {
    const el = dialog.current;
    if (hasEvents && el && !el.open && !isHidden(today)) el.showModal();
  }, [hasEvents, today]);

  if (!hasEvents) return null;
  const close = () => dialog.current?.close();

  return (
    // อยู่ใน layout จึงไม่ขึ้นซ้ำตอนเปลี่ยนหน้า ถ้าแค่ปิดจะขึ้นใหม่เมื่อโหลดเว็บอีกครั้ง
    <dialog
      ref={dialog}
      className="today-popup"
      aria-labelledby="today-popup-title"
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="today-popup-card">
        <header className="today-popup-head">
          <h2 id="today-popup-title"><Bilingual text={title} /></h2>
          <p>{formatDateKey(today)}</p>
          <button type="button" className="today-popup-x" aria-label={t("ปิด", "Close")} onClick={close}>&#x2715;</button>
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
              hideForDay(today);
              close();
            }}
          >
            <T th="วันนี้ไม่ต้องแสดงอีก" en="Don’t show again today" />
          </button>
          <button type="button" className="today-popup-close" onClick={close}><T th="ปิด" en="Close" /></button>
        </footer>
      </div>
    </dialog>
  );
}
