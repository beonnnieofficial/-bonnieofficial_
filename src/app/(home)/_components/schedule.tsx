"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { MONTHS, dateKey, formatDateKey, localToday } from "@/lib/dates";
import { useT } from "@/lib/lang";
import type { ScheduleEvent } from "@/lib/sheets/types";
import { ScheduleDetail } from "./schedule-detail";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const subscribeToNothing = () => () => {};

type Props = {
  heading: string;
  noticeTh: string;
  noticeEn: string;
  events: ScheduleEvent[];
  /** วันที่ตอนสร้างหน้า ใช้ก่อนที่เบราว์เซอร์จะบอกวันที่จริงของเครื่องผู้ชม */
  initialToday: string;
};

export function Schedule({ heading, noticeTh, noticeEn, events, initialToday }: Props) {
  const today = useSyncExternalStore(subscribeToNothing, localToday, () => initialToday);
  const [picked, setPicked] = useState<string | null>(null);
  const [viewed, setViewed] = useState<{ year: number; month: number } | null>(null);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>();
    for (const event of events) {
      const sameDay = map.get(event.date);
      if (sameDay) sameDay.push(event);
      else map.set(event.date, [event]);
    }
    return map;
  }, [events]);

  const todayYear = Number(today.slice(0, 4));
  const { year, month } = viewed ?? { year: todayYear, month: Number(today.slice(5, 7)) - 1 };
  const selected = picked ?? today;

  // ปีให้เลือก: ตั้งแต่งานแรกในชีต ถึงปีหน้าหรือปีของงานสุดท้าย
  const eventYears = events.map((e) => Number(e.date.slice(0, 4)));
  const firstYear = Math.min(todayYear, ...eventYears);
  const lastYear = Math.max(todayYear + 1, ...eventYears);
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);

  const t = useT();
  const atStart = year === firstYear && month === 0;
  const atEnd = year === lastYear && month === 11;
  const moveMonth = (step: -1 | 1) => {
    const next = new Date(year, month + step, 1);
    setViewed({ year: next.getFullYear(), month: next.getMonth() });
  };

  const leading = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const trailing = (7 - ((leading + daysInMonth) % 7)) % 7;

  return (
    <section id="schedule" className="calendar-section">
      <div className="calendar-board">
        <div className="calendar-wrap">
          <h2 className="cal-label">{heading}</h2>
          <div className="calendar">
            <div className="cal-header">
              <button type="button" className="cal-nav" aria-label={t("เดือนก่อนหน้า", "Previous month")} disabled={atStart} onClick={() => moveMonth(-1)}>&#8249;</button>
              <select aria-label={t("เดือน", "Month")} value={month} onChange={(e) => setViewed({ year, month: Number(e.target.value) })}>
                {MONTHS.map((name, i) => <option key={name} value={i}>{name}</option>)}
              </select>
              <select aria-label={t("ปี", "Year")} value={year} onChange={(e) => setViewed({ year: Number(e.target.value), month })}>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
              <button type="button" className="cal-nav" aria-label={t("เดือนถัดไป", "Next month")} disabled={atEnd} onClick={() => moveMonth(1)}>&#8250;</button>
            </div>
            <div className="cal-grid">
              {WEEKDAYS.map((name) => <div key={name} className="day-label">{name}</div>)}
              {Array.from({ length: leading }, (_, i) => <div key={`before-${i}`} className="day muted" />)}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1;
                const key = dateKey(year, month, day);
                const count = eventsByDate.get(key)?.length ?? 0;
                const classes = ["day"];
                if (key === today) classes.push("today");
                else if (count > 0) classes.push("highlight");
                if (key === selected) classes.push("selected");
                return (
                  <button
                    key={key}
                    type="button"
                    className={classes.join(" ")}
                    aria-label={`${formatDateKey(key)}${count > 0 ? t(` มี ${count} งาน`, `, events: ${count}`) : ""}`}
                    aria-pressed={key === selected}
                    onClick={() => setPicked(key)}
                  >
                    {day}
                    {count > 0 ? <span className="event-dot" /> : null}
                  </button>
                );
              })}
              {Array.from({ length: trailing }, (_, i) => <div key={`after-${i}`} className="day muted">{i + 1}</div>)}
            </div>
          </div>
        </div>
        <ScheduleDetail
          date={selected}
          events={eventsByDate.get(selected) ?? []}
          noticeTh={noticeTh}
          noticeEn={noticeEn}
        />
      </div>
    </section>
  );
}
