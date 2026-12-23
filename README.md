# Bonnie Official TH

เว็บแฟนไซต์ของบอนนี่ ภัทราภัสร์ สร้างด้วย Next.js ข้อมูลมาจาก Google Sheets และรูปเก็บใน Google Drive

## เปิดเว็บในเครื่อง

ต้องมี Node.js 22 ขึ้นไป

```bash
npm install
```

```bash
npm run dev
```

แล้วเปิด <http://localhost:3000>

คำสั่งตรวจงานก่อนส่ง: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`

โฟลเดอร์ `node_modules` สร้างใหม่ได้จาก `npm install` เสมอ ห้าม commit เข้า git (กันไว้ใน `.gitignore` แล้ว)

## แก้ข้อมูลในเว็บ

แก้ใน Google Sheets ได้เลย ไม่ต้องแตะโค้ด เว็บจะอัปเดตเองภายในประมาณ 5-10 นาที ถ้าชีตมีปัญหา เว็บจะแสดงข้อมูลล่าสุดที่โหลดสำเร็จ

- ใช้ `,` ในช่องได้ตามปกติ
- วันที่ในแท็บ Schedule ต้องเป็น `YYYY-MM-DD` เช่น `2026-12-25` แถวที่ผิดรูปแบบจะไม่แสดง
- ใส่ `-` แทนช่องที่ไม่มีข้อมูล
- อย่าเปลี่ยนชื่อหัวคอลัมน์
- รูปใน Google Drive ต้องแชร์เป็น "ทุกคนที่มีลิงก์"

### เปิดใช้แท็บ Series และ Gallery

1. เพิ่มแท็บใหม่ โดยแถวแรกเป็นหัวคอลัมน์ตามนี้
   - Series: `title, year, role, image_url, watch, trailer, image_position`
     (`role` ใช้ `Main Role` หรือ `Support Role`, ถ้ายังไม่ฉายใส่ `year` เป็น `Upcoming`, `image_position` เว้นว่างได้)
   - Gallery: `image_url, caption, date`
2. เปิดแท็บนั้น แล้วดูเลขหลัง `gid=` ใน URL ของ Google Sheets
3. ในแท็บ Config เพิ่มแถว `series_gid` หรือ `gallery_gid` แล้วใส่เลขนั้นในคอลัมน์ `value`

ก่อนมีแท็บ Series เว็บจะใช้ข้อมูลใน `src/config/series.ts` ส่วนเมนู GALLERY จะขึ้นเองเมื่อมีรูปอย่างน้อยหนึ่งรูป

## โครงสร้าง

```text
src/
├─ app/          หน้าเว็บ: หนึ่งโฟลเดอร์คือหนึ่ง URL
│  └─ (home)/    /, /series, /awards ที่ใช้แถบแท็บร่วมกัน
├─ components/   ชิ้นส่วนที่ใช้หลายหน้า
├─ config/       เมนู ข้อมูลโปรไฟล์ และข้อมูลซีรีส์สำรอง
├─ fonts/
└─ lib/sheets/   อ่านและแปลงข้อมูลจาก Google Sheets
```

เพิ่มหน้าใหม่: สร้าง `src/app/<ชื่อ>/page.tsx` แล้วเพิ่มเมนูใน `src/config/navigation.ts`

## ค่าตั้งต้น (ไม่บังคับ)

ดู `.env.example`
