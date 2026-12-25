"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { homeTabs } from "@/config/navigation";
import { useT } from "@/lib/lang";

export function HomeTabs() {
  const t = useT();
  const pathname = usePathname();
  const row = useRef<HTMLElement>(null);

  // บนมือถือแถบแท็บยาวเกินจอ เลื่อนให้เห็นแท็บที่เปิดอยู่
  useEffect(() => {
    const active = row.current?.querySelector<HTMLElement>(".tab.active");
    if (!row.current || !active) return;
    const offset = active.getBoundingClientRect().left - row.current.getBoundingClientRect().left;
    row.current.scrollLeft += offset - (row.current.clientWidth - active.offsetWidth) / 2;
  }, [pathname]);

  return (
    <nav className="tabs-row" aria-label={t("ข้อมูลบอนนี่", "About Bonnie")} ref={row}>
      {homeTabs.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          scroll={false}
          className={pathname === href ? "tab active" : "tab"}
          aria-current={pathname === href ? "page" : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
