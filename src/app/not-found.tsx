import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty-state">
      <h1>ไม่พบหน้านี้</h1>
      <p>ลิงก์อาจพิมพ์ผิดหรือถูกย้ายไปแล้ว</p>
      <Link href="/" className="series-filter-btn active">กลับหน้าแรก</Link>
    </div>
  );
}
