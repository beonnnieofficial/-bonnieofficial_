"use client";

import { useEffect, useState } from "react";
import { RemoteImage } from "@/components/ui/remote-image";
import type { Series } from "@/lib/sheets/types";

const FILTERS = ["All", "Main Role", "Support Role"];

export function SeriesList({ series }: { series: Series[] }) {
  const [filter, setFilter] = useState("All");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  const shown = filter === "All" ? series : series.filter((s) => s.role === filter);

  return (
    <>
      <div className="series-filter-bar">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            className={name === filter ? "series-filter-btn active" : "series-filter-btn"}
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="series-grid">
        {shown.map((s) => (
          <article key={s.title} className="series-card">
            <div className="series-card-photo">
              {s.image ? (
                <RemoteImage src={s.image} alt={s.title} width={300} style={s.imagePosition ? { objectPosition: s.imagePosition } : undefined} />
              ) : null}
            </div>
            <div className="series-card-details">
              <h2 className="series-card-title">{s.title}</h2>
              <div className="series-card-meta">
                <span className="series-card-year">{s.year}</span>
                <span className="series-card-dot">•</span>
                <span className="series-card-role-badge">{s.role}</span>
              </div>
              <div className="series-card-buttons">
                {s.watch ? (
                  <a className="btn-watch" href={s.watch} target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-play" aria-hidden="true" /> Watch</a>
                ) : (
                  <button className="btn-watch" type="button" onClick={() => setToast("ผลงานนี้ยังไม่เปิดให้รับชม / Streaming link coming soon")}><i className="fa-solid fa-play" aria-hidden="true" /> Watch</button>
                )}
                {s.trailer ? (
                  <a className="btn-trailer" href={s.trailer} target="_blank" rel="noopener noreferrer">Trailer</a>
                ) : (
                  <button className="btn-trailer" type="button" onClick={() => setToast("ทีเซอร์ยังไม่เปิดเผย / Teaser not yet available")}>Trailer</button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className={toast ? "toast is-visible" : "toast"} role="status">{toast}</div>
    </>
  );
}
