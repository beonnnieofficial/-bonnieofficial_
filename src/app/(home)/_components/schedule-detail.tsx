import { EventIcon } from "@/components/icons";
import { formatDateKey } from "@/lib/dates";
import { safeUrl } from "@/lib/media";
import type { ScheduleEvent } from "@/lib/sheets/types";

function Row({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="e-row">
      <span className="e-icon-wrap">{icon}</span>
      <span className="e-colon">:</span>
      <span className="e-value">{children}</span>
    </div>
  );
}

const icon = (name: string) => <i className={name} aria-hidden="true" />;

type Props = { date: string; events: ScheduleEvent[]; noticeTh: string; noticeEn: string };

export function ScheduleDetail({ date, events, noticeTh, noticeEn }: Props) {
  const heading = formatDateKey(date);

  return (
    <aside className="schedule-detail" aria-live="polite">
      <div className="schedule-detail-list">
        {events.length === 0 ? (
          <div className="event-empty">
            <div className="event-item-date">{heading}</div>
            ไม่มีงานในวันนี้<br />
            <span>No events scheduled for this day.</span>
          </div>
        ) : null}
        {events.map((event, i) => (
          <div key={`${event.title}-${i}`} className="event-item">
            <div className="event-item-header">
              <span className="event-item-date">{heading}</span>
              {event.time ? <span className="event-item-time">{event.time}</span> : null}
            </div>
            <Row icon={<EventIcon />}>{event.title || "-"}</Row>
            <Row icon={icon("fa-solid fa-location-dot")}>
              {event.location || "-"}{" "}
              {event.map ? (
                <a
                  href={event.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="event-map"
                  aria-label={`แผนที่ ${event.location}`}
                >
                  {icon("fa-solid fa-map-location-dot")} แผนที่ / Map
                </a>
              ) : null}
            </Row>
            <Row icon={icon("fa-regular fa-circle-user")}>{event.with || "-"}</Row>
            <Row icon={<span className="e-live-label">LIVE</span>}>
              {safeUrl(event.livestream) ? (
                <a href={event.livestream} target="_blank" rel="noopener noreferrer" className="event-link">{event.livestream}</a>
              ) : (
                event.livestream || "-"
              )}
            </Row>
            {event.note ? <Row icon={icon("fa-regular fa-note-sticky")}>{event.note}</Row> : null}
          </div>
        ))}
      </div>
      <div className="schedule-detail-notice">
        {noticeTh}
        <span>{noticeEn}</span>
      </div>
    </aside>
  );
}
