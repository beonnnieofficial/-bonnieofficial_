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

const toBangkokDate = (time: number) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Bangkok" }).format(time);

/** วันที่ตามเวลาไทย เลื่อนไปข้างหน้าหรือย้อนหลังได้ตาม offsetDays */
export const bangkokDate = (offsetDays: number) => toBangkokDate(Date.now() + offsetDays * DAY_MS);

const X_EPOCH_MS = 1288834974657;

/** เลขโพสต์ของ X มีเวลาที่โพสต์อยู่ในตัว ยกเว้นโพสต์ก่อนปลายปี 2010 ที่เลขยังสั้น */
export function xPostDate(id: string): string {
  return id.length < 15 ? "" : toBangkokDate(Number(BigInt(id) >> BigInt(22)) + X_EPOCH_MS);
}

export const bangkokToday = () => bangkokDate(0);

export const isDateKey = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value);
