import type { Metadata } from "next";
import { WorksIcon } from "@/components/icons";
import { T } from "@/components/ui/t";
import { getConfig, getSeries } from "@/lib/sheets/queries";
import { SeriesList } from "../_components/series-list";

export const metadata: Metadata = { title: "Series", alternates: { canonical: "/series" } };

export default async function SeriesPage() {
  const [{ texts }, series] = await Promise.all([getConfig(), getSeries()]);
  const count = (test: (s: (typeof series)[number]) => boolean) => series.filter(test).length;
  const stats = [
    { icon: <WorksIcon />, value: series.length, label: "Works" },
    { icon: <i className="fa-regular fa-star" aria-hidden="true" />, value: count((s) => s.role === "Main Role"), label: "Main Roles" },
    { icon: <i className="fa-regular fa-heart" aria-hidden="true" />, value: count((s) => s.role === "Support Role"), label: "Supporting Role" },
    {
      icon: (
        <div className="calendar-question-icon">
          <i className="fa-regular fa-calendar" aria-hidden="true" />
          <span className="question-mark" aria-hidden="true">?</span>
        </div>
      ),
      value: count((s) => s.year === "Upcoming"),
      label: "Upcoming",
    },
  ];

  return (
    <div className="series-panel">
      <div className="series-header">
        <div className="series-title-area">
          <h1 className="series-main-title">{texts.series_title}</h1>
          <p className="series-subtitle"><T th={texts.series_description} en={texts.series_description_en} /></p>
        </div>
        <div className="series-stats-board">
          {stats.map((stat) => (
            <div key={stat.label} className="series-stat-col">
              <div className="series-stat-icon">{stat.icon}</div>
              <div className="series-stat-num">{stat.value}</div>
              <div className="series-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      <SeriesList series={series} />
    </div>
  );
}
