import "server-only";
import { cache } from "react";

const PUBLISHED_SHEET =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vS1aAyI6iVaNDvBRWbwCvd8nMnBMrRMQPoxXR6Kix-iFvb9tDCXJDugY3NalvvY5ZSjIA8uGmJdCcpm/pub";

/** ค่าเดียวกับ revalidate ใน app/layout.tsx (Next.js บังคับให้เขียนเป็นตัวเลขตรงนั้น) */
const REVALIDATE_SECONDS = 300;

async function request(gid: string): Promise<string> {
  const base = process.env.SHEETS_BASE_URL || PUBLISHED_SHEET;
  const res = await fetch(`${base}?output=csv&gid=${gid}`, {
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Google Sheets ตอบกลับ ${res.status} (gid ${gid})`);
  if (!res.headers.get("content-type")?.includes("text/csv")) {
    throw new Error(`Google Sheets ไม่ได้ส่ง CSV กลับมา (gid ${gid})`);
  }
  return res.text();
}

/** ดึงแท็บหนึ่งของชีต ลองซ้ำหนึ่งครั้ง และใช้ผลร่วมกันภายในการสร้างหน้าเดียว */
export const fetchTab = cache(async (gid: string): Promise<string> => {
  try {
    return await request(gid);
  } catch {
    return request(gid);
  }
});
