export const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const pad = (n: number) => String(n).padStart(2, "0");

/** month เริ่มที่ 0 เหมือน Date ของ JavaScript */
export function dateKey(year: number, month: number, day: number): string {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

export function formatDateKey(key: string): string {
  const [year, month, day] = key.split("-");
  return `${day} ${MONTHS[Number(month) - 1]} ${year}`;
}

export function localToday(): string {
  const now = new Date();
  return dateKey(now.getFullYear(), now.getMonth(), now.getDate());
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** วันที่ตามเวลาไทย เลื่อนไปข้างหน้าหรือย้อนหลังได้ตาม offsetDays */
export function bangkokDate(offsetDays: number): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(
    Date.now() + offsetDays * DAY_MS,
  );
}

export const bangkokToday = () => bangkokDate(0);
