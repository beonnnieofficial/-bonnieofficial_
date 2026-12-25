"use client";

import { useState } from "react";
import { FilterBar } from "@/components/ui/filter-bar";
import { T } from "@/components/ui/t";
import { formatDateKey } from "@/lib/dates";
import type { FoodGroup, FoodItem } from "@/lib/sheets/types";

/** คำที่ใช้ในช่อง STATUS ของชีต */
const DELIVERED = "ส่งแล้ว";

type Props = { groups: FoodGroup[]; today: string; formUrl: string };

const slot = (item: FoodItem) => `${item.date} ${item.time}`;

export function FoodList({ groups, today, formUrl }: Props) {
  const [label, setLabel] = useState(groups[0].label);
  const labelsEn = new Map(groups.map((group) => [group.label, group.labelEn]));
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
        <FilterBar
          options={groups.map((group) => group.label)}
          value={label}
          onChange={setLabel}
          renderOption={(option) => <T th={option} en={labelsEn.get(option)} />}
        />
        {formUrl ? (
          <a className="food-form-link" href={formUrl} target="_blank" rel="noopener noreferrer">
            <T th="ส่ง Food Support" en="Send Food Support" />
          </a>
        ) : null}
      </div>
      {upcoming && past ? (
        <>
          <FoodSection
            title={<T th="กำลังจะถึง" en="Upcoming" />}
            items={upcoming}
            emptyText={<T th="ยังไม่มีรายการที่กำลังจะถึง" en="Nothing upcoming yet" />}
          />
          {past.length > 0 ? <FoodSection title={<T th="ที่ผ่านมาแล้ว" en="Past" />} items={past} isPast /> : null}
        </>
      ) : (
        <p className="food-empty">
          <T th="ตอนนี้โหลดรายการไม่ได้ กรุณาลองใหม่อีกครั้งภายหลัง" en="Couldn’t load the list. Please try again later." />
        </p>
      )}
    </>
  );
}

type SectionProps = {
  title: React.ReactNode;
  items: FoodItem[];
  emptyText?: React.ReactNode;
  isPast?: boolean;
};

function FoodSection({ title, items, emptyText, isPast }: SectionProps) {
  return (
    <section className={isPast ? "food-group is-past" : "food-group"}>
      <h2>
        {title} <span>{items.length}</span>
      </h2>
      {items.length === 0 ? <p className="food-empty">{emptyText}</p> : null}
      <ul>
        {items.map((item, i) => {
          let status: React.ReactNode = item.status;
          if (item.status === DELIVERED) status = <T th={DELIVERED} en="Delivered" />;
          else if (!item.status && !isPast) status = <T th="รอส่ง" en="Pending" />;
          return (
            <li key={i} className="food-row">
              <div className="food-when">
                {item.date ? <b>{formatDateKey(item.date)}</b> : <b className="is-unknown"><T th="ยังไม่ระบุวัน" en="Date TBA" /></b>}
                {item.time ? <span>{item.time}<T th=" น." en="" /></span> : null}
              </div>
              <div className="food-info">
                <b>{item.name}</b> <span>{item.account}</span>
                <p>{item.event || <T th="ยังไม่ระบุงาน" en="Event TBA" />}</p>
              </div>
              <div className="food-amount">
                <span><T th="จำนวน" en="Amount" /></span> {item.amount || "-"}
              </div>
              {status ? <span className={item.status ? "food-status is-done" : "food-status"}>{status}</span> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
