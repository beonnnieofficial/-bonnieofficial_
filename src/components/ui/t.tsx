/**
 * ข้อความสองภาษา ใส่ไว้ทั้งคู่แล้วให้ CSS ซ่อนภาษาที่ไม่ได้เลือก (.only-th, .only-en)
 * จึงใช้ในหน้าที่สร้างไว้ล่วงหน้าได้ ใช้ <bdi> เพื่อไม่ให้โดนสไตล์ span ของกล่องที่ครอบอยู่
 */
export function T({ th, en }: { th: React.ReactNode; en: React.ReactNode }) {
  return (
    <>
      <bdi className="only-th" lang="th">{th}</bdi>
      <bdi className="only-en" lang="en">{en}</bdi>
    </>
  );
}

const THAI = /[\u0E00-\u0E7F]/;

/** แยกข้อความแบบ "ไทย / English" จากชีต ถ้าไม่ใช่รูปแบบนี้จะแสดงเหมือนกันทั้งสองภาษา */
export function Bilingual({ text }: { text: string }) {
  const at = text.indexOf(" / ");
  const [th, en] = [text.slice(0, at), text.slice(at + 3)];
  return at > 0 && THAI.test(th) && !THAI.test(en) ? <T th={th} en={en} /> : text;
}
