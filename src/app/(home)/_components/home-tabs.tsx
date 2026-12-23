"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeTabs } from "@/config/navigation";

export function HomeTabs() {
  const pathname = usePathname();
  return (
    <nav className="tabs-row" aria-label="ข้อมูลบอนนี่">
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
