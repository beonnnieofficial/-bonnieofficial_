import "server-only";
import { connection } from "next/server";
import { cache } from "react";

const PUBLISHED_SHEET =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vS1aAyI6iVaNDvBRWbwCvd8nMnBMrRMQPoxXR6Kix-iFvb9tDCXJDugY3NalvvY5ZSjIA8uGmJdCcpm/pub";

/** ค่าเดียวกับ revalidate ใน app/layout.tsx (Next.js บังคับให้เขียนเป็นตัวเลขตรงนั้น) */
const REVALIDATE_SECONDS = 300;

/** ลิงก์ Preview ของ Vercel อ่านชีตใหม่ทุกครั้ง จะได้เห็นสิ่งที่เพิ่งแก้ทันที เว็บจริงยังใช้แคช */
const alwaysFresh = process.env.VERCEL_ENV === "preview";

async function request(url: string): Promise<string> {
  const res = await fetch(url, {
    ...(alwaysFresh ? { cache: "no-store" } : { next: { revalidate: REVALIDATE_SECONDS } }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Google Sheets ตอบกลับ ${res.status} (${url})`);
  if (!res.headers.get("content-type")?.includes("text/csv")) {
    throw new Error(`Google Sheets ไม่ได้ส่ง CSV กลับมา (${url})`);
  }
  return res.text();
}

/** ลองซ้ำหนึ่งครั้ง และใช้ผลร่วมกันภายในการสร้างหน้าเดียว */
const fetchCsv = cache(async (url: string): Promise<string> => {
  if (alwaysFresh) await connection();
  try {
    return await request(url);
  } catch {
    return request(url);
  }
});

/** ดึงแท็บหนึ่งของชีตหลัก */
export const fetchTab = (gid: string) =>
  fetchCsv(`${process.env.SHEETS_BASE_URL || PUBLISHED_SHEET}?output=csv&gid=${gid}`);

/** ดึงแท็บหนึ่งของชีตอื่นที่แชร์เป็น "ทุกคนที่มีลิงก์" */
export const fetchSharedTab = (sheetId: string, gid: string) =>
  fetchCsv(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&headers=0&gid=${gid}`);
