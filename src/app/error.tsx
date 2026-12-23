"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className="empty-state">
      <h1>โหลดข้อมูลไม่สำเร็จ</h1>
      <p>กรุณาลองใหม่อีกครั้งในอีกสักครู่</p>
      <button type="button" className="series-filter-btn active" onClick={retry}>ลองใหม่</button>
    </div>
  );
}
