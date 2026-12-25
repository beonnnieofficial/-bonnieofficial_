import Link from "next/link";
import { T } from "@/components/ui/t";

export default function NotFound() {
  return (
    <div className="empty-state">
      <h1><T th="ไม่พบหน้านี้" en="Page not found" /></h1>
      <p><T th="ลิงก์อาจพิมพ์ผิดหรือถูกย้ายไปแล้ว" en="The link may be mistyped or the page may have moved." /></p>
      <Link href="/" className="series-filter-btn active"><T th="กลับหน้าแรก" en="Back to home" /></Link>
    </div>
  );
}
