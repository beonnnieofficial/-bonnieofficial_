import type { Metadata } from "next";
import { T } from "@/components/ui/t";
import { getAwards } from "@/lib/sheets/queries";

export const metadata: Metadata = { title: "Awards", alternates: { canonical: "/awards" } };

export default async function AwardsPage() {
  const awards = await getAwards();
  if (awards.length === 0) return <p className="empty-state"><T th="ยังไม่มีข้อมูล" en="No awards listed yet" /></p>;
  const hasEvent = awards.some((a) => a.event);

  return (
    <table className="rewards-table">
      <thead>
        <tr><th>Award</th>{hasEvent ? <th>Event</th> : null}<th>Date</th></tr>
      </thead>
      <tbody>
        {awards.map((a, i) => (
          <tr key={`${a.award}-${i}`}>
            <td>{a.award}</td>
            {hasEvent ? <td>{a.event}</td> : null}
            <td className="nowrap">{a.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
