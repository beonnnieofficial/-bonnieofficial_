"use client";

import { useEffect } from "react";
import { T } from "@/components/ui/t";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className="empty-state">
      <h1><T th="โหลดข้อมูลไม่สำเร็จ" en="Couldn’t load this page" /></h1>
      <p><T th="กรุณาลองใหม่อีกครั้งในอีกสักครู่" en="Please try again in a moment." /></p>
      <button type="button" className="series-filter-btn active" onClick={retry}><T th="ลองใหม่" en="Try again" /></button>
    </div>
  );
}
