import { EventItem } from "@/components/ui/event-item";
import { T } from "@/components/ui/t";
import { formatDateKey } from "@/lib/dates";
import type { ScheduleEvent } from "@/lib/sheets/types";

type Props = { date: string; events: ScheduleEvent[]; noticeTh: string; noticeEn: string };

export function ScheduleDetail({ date, events, noticeTh, noticeEn }: Props) {
  const heading = formatDateKey(date);

  return (
    <aside className="schedule-detail" aria-live="polite">
      <div className="schedule-detail-list">
        {events.length === 0 ? (
          <div className="event-empty">
            <div className="event-item-date">{heading}</div>
            <T th="ไม่มีงานในวันนี้" en="No events scheduled for this day." />
          </div>
        ) : null}
        {events.map((event, i) => (
          <EventItem key={`${event.title}-${i}`} event={event} heading={heading} />
        ))}
      </div>
      <div className="schedule-detail-notice">
        {noticeTh}
        <span>{noticeEn}</span>
      </div>
    </aside>
  );
}
