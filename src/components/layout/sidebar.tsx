"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/config/navigation";
import { NavIcon } from "./nav-icon";

export function Sidebar({ items }: { items: NavItem[] }) {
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
        if (item.external) {
          return (
            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
              {content}
            </a>
          );
        }
        const active = pathname === item.href || (item.alsoActiveOn?.includes(pathname) ?? false);
        return (
          <Link
            key={item.href}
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
