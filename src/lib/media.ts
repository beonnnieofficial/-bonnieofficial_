const DRIVE_ID = /(?:\/d\/|[?&]id=)([\w-]{10,})/;
const X_POST_ID = /^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/(?:i\/web|i|\w+)\/status\/(\d+)/i;
const YOUTUBE_HOST = /^https?:\/\/(?:[\w-]+\.)*(?:youtube(?:-nocookie)?\.com|youtu\.be)\//i;
const YOUTUBE_ID = /(?:[?&]v=|youtu\.be\/|\/live\/|\/shorts\/|\/embed\/)([\w-]{11})/;

/** รับเฉพาะลิงก์ http(s) กันข้อความอื่นในชีตกลายเป็นลิงก์ที่ไม่ปลอดภัย */
export function safeUrl(value: string): string {
  return /^https?:\/\//i.test(value) ? value : "";
}

export const isExternal = (href: string) => safeUrl(href) !== "";

export function driveId(url: string): string | null {
  return /^https:\/\/(?:drive|docs|lh3)\.google(?:usercontent)?\.com\//.test(url)
    ? (url.match(DRIVE_ID)?.[1] ?? null)
    : null;
}

/** URL รูปที่ย่อขนาดให้แล้ว: Google Drive ย่อได้เอง ส่วนลิงก์อื่นใช้ตามเดิม */
export function imageUrl(url: string, width: number): string {
  const id = driveId(url);
  return id ? `https://lh3.googleusercontent.com/d/${id}=w${width}-rj-l85` : url;
}

/** ใช้ได้กับลิงก์เว็บ และไฟล์ใน public/ ที่ขึ้นต้นด้วย / */
export function isImageSource(value: string): boolean {
  return safeUrl(value) !== "" || /^\/(?!\/)/.test(value);
}

export function youtubeId(url: string): string | null {
  return YOUTUBE_HOST.test(url) ? (url.match(YOUTUBE_ID)?.[1] ?? null) : null;
}

export function xPostId(url: string): string | null {
  return url.match(X_POST_ID)?.[1] ?? null;
}
