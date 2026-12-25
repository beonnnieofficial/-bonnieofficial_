"use client";

import { useState } from "react";
import { FilterBar } from "@/components/ui/filter-bar";
import { formatDateKey } from "@/lib/dates";
import type { FoodGroup, FoodItem } from "@/lib/sheets/types";

type Props = { groups: FoodGroup[]; today: string; formUrl: string };

const slot = (item: FoodItem) => `${item.date} ${item.time}`;

export function FoodList({ groups, today, formUrl }: Props) {
  const [label, setLabel] = useState(groups[0].label);
  const items = groups.find((group) => group.label === label)?.items;

  const isPast = (item: FoodItem) => item.status !== "" || (item.date !== "" && item.date < today);
  // รายการที่ยังไม่ระบุวันอยู่ท้ายกลุ่ม
  const upcoming = items
    ?.filter((item) => !isPast(item))
    .sort((a, b) => Number(!a.date) - Number(!b.date) || slot(a).localeCompare(slot(b)));
  const past = items?.filter(isPast).sort((a, b) => slot(b).localeCompare(slot(a)));

  return (
    <>
      <div className="food-toolbar">
        <FilterBar options={groups.map((group) => group.label)} value={label} onChange={setLabel} />
        {formUrl ? (
          <a className="food-form-link" href={formUrl} target="_blank" rel="noopener noreferrer">
            ส่ง Food Support
          </a>
        ) : null}
      </div>
      {upcoming && past ? (
        <>
          <FoodSection title="กำลังจะถึง" items={upcoming} emptyText="ยังไม่มีรายการที่กำลังจะถึง" pendingLabel="รอส่ง" />
          {past.length > 0 ? <FoodSection title="ที่ผ่านมาแล้ว" items={past} isPast /> : null}
        </>
      ) : (
        <p className="food-empty">ตอนนี้โหลดรายการไม่ได้ กรุณาลองใหม่อีกครั้งภายหลัง</p>
      )}
    </>
  );
}

type SectionProps = {
  title: string;
  items: FoodItem[];
  emptyText?: string;
  pendingLabel?: string;
  isPast?: boolean;
};

function FoodSection({ title, items, emptyText, pendingLabel, isPast }: SectionProps) {
  return (
    <section className={isPast ? "food-group is-past" : "food-group"}>
      <h2>
        {title} <span>{items.length}</span>
      </h2>
      {items.length === 0 ? <p className="food-empty">{emptyText}</p> : null}
      <ul>
        {items.map((item, i) => {
          const status = item.status || pendingLabel;
          return (
            <li key={i} className="food-row">
              <div className="food-when">
                {item.date ? <b>{formatDateKey(item.date)}</b> : <b className="is-unknown">ยังไม่ระบุวัน</b>}
                {item.time ? <span>{item.time} น.</span> : null}
              </div>
              <div className="food-info">
                <b>{item.name}</b> <span>{item.account}</span>
                <p>{item.event || "ยังไม่ระบุงาน"}</p>
              </div>
              <div className="food-amount">
                <span>จำนวน</span> {item.amount || "-"}
              </div>
              {status ? <span className={item.status ? "food-status is-done" : "food-status"}>{status}</span> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
