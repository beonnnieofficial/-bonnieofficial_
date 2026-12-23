import { EventIcon } from "@/components/icons";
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

type Props = {
  event: ScheduleEvent;
  /** วันที่เหนือรายละเอียดงาน */
  heading?: string;
  /** ซ่อนบรรทัดที่ไม่มีข้อมูล แทนการแสดง "-" */
  hideEmpty?: boolean;
};

export function EventItem({ event, heading, hideEmpty = false }: Props) {
  const show = (value: string) => value !== "" || !hideEmpty;

  return (
    <div className="event-item">
      {heading || event.time ? (
        <div className="event-item-header">
          {heading ? <span className="event-item-date">{heading}</span> : null}
          {event.time ? <span className="event-item-time">{event.time}</span> : null}
        </div>
      ) : null}
      {show(event.title) ? <Row icon={<EventIcon />}>{event.title || "-"}</Row> : null}
      {show(event.location || event.map) ? (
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
      ) : null}
      {show(event.with) ? <Row icon={icon("fa-regular fa-circle-user")}>{event.with || "-"}</Row> : null}
      {show(event.livestream) ? (
        <Row icon={<span className="e-live-label">LIVE</span>}>
          {safeUrl(event.livestream) ? (
            <a href={event.livestream} target="_blank" rel="noopener noreferrer" className="event-link">{event.livestream}</a>
          ) : (
            event.livestream || "-"
          )}
        </Row>
      ) : null}
      {event.note ? <Row icon={icon("fa-regular fa-note-sticky")}>{event.note}</Row> : null}
    </div>
  );
}
