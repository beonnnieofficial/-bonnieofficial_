"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeTabs } from "@/config/navigation";
import { isExternal } from "@/lib/media";
import type { MenuItem } from "@/lib/sheets/types";
import { NavIcon } from "./nav-icon";

export function Sidebar({ items }: { items: MenuItem[] }) {
  const pathname = usePathname();

  return (
    <nav className="sidebar" aria-label="เมนูหลัก">
      {items.map((item) => {
        const content = (
          <>
            <NavIcon name={item.icon} />
            <span>{item.label}</span>
          </>
        );
        if (isExternal(item.href)) {
          return (
            <a key={`${item.label}-${item.href}`} href={item.href} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          );
        }
        const active = pathname === item.href || (item.href === "/" && homeTabs.some((tab) => tab.href === pathname));
        return (
          <Link
            key={`${item.label}-${item.href}`}
            href={item.href}
            className={active ? "active-menu" : undefined}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            {content}
          </Link>
        );
      })}
    </nav>
  );
}
