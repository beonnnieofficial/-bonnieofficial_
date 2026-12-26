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

- ลิงก์ Preview ของ Vercel อ่านชีตใหม่ทุกครั้งที่รีเฟรช ไม่ต้องรอ
- ใช้ `,` ในช่องได้ตามปกติ
- วันที่ในแท็บ Schedule ต้องเป็น `YYYY-MM-DD` เช่น `2026-12-25` แถวที่ผิดรูปแบบจะไม่แสดง
- ช่อง `map` ในแท็บ Schedule ใส่ลิงก์ Google Maps เว้นว่างได้ ถ้าว่างจะไม่มีปุ่มแผนที่
- ใส่ `-` แทนช่องที่ไม่มีข้อมูล
- อย่าเปลี่ยนชื่อหัวคอลัมน์
- รูปใน Google Drive ต้องแชร์เป็น "ทุกคนที่มีลิงก์"

### แท็บและคอลัมน์

ลำดับคอลัมน์สลับได้ แต่ชื่อหัวคอลัมน์ต้องตรง

| แท็บ | หัวคอลัมน์ | แสดงที่ไหน |
|---|---|---|
| Config | `key, value` | ข้อความทั่วไป รูปโปรไฟล์ และเลข gid |
| Slider | `image_url` | แบนเนอร์ |
| Schedule | `date, title, location, map, time, livestream, with, note` | ตารางงาน |
| Socials | `platform, image_url, link, followers` | SOCIAL MEDIA |
| Videos, Youtube | `youtube_link, title` | OFFICIAL VIDEO, หน้า YouTube |
| Awards | `award, date, event` | รางวัล |
| Archive | `youtube_link, image_url, title, category, event, date` | แท็บ VDO ARCHIVE |
| Posts | `x_link, category, date` | แท็บ SOCIAL ARCHIVE |
| Contact | `platform, handle, url, icon` | หน้า Contact |
| Series | `title, year, role, image_url, watch, trailer, behind_the_scenes, image_position` | หน้า Series |
| Gallery | `image_url, album, date, caption, album_cover, album_link` | หน้า Gallery |
| Profile | `section, label_th, value_th, label_en, value_en, color` | การ์ดโปรไฟล์ |
| Menu | `label, link, icon` | เมนู |
| Footer | `section, label, link` | ท้ายเว็บ |

- Config: key ของข้อความทั้งหมดอยู่ใน `src/config/texts.ts` รูปโปรไฟล์ใช้ key `profile_img_1`
- ภาษา: ปุ่ม TH | EN มุมขวาบน แปลเฉพาะปุ่มและข้อความของเว็บ ข้อมูลในชีตแสดงตามเดิม ยกเว้นช่องที่เขียนแบบ `ไทย / English` (เช่น `popup_title`) และแท็บ Profile ที่จะแสดงทีละภาษา ในโค้ดใช้ `<T th="" en="" />` คำบรรยายหน้า Series ภาษาอังกฤษแก้ได้ที่ `series_description_en` ในแท็บ Config
- Config: `popup_enabled` ใส่ `no` เพื่อปิดป๊อปอัปงานวันนี้ เว้นว่างหรือไม่มีแถวนี้คือเปิด หัวข้อป๊อปอัปแก้ที่ `popup_title`
- Posts: ลิงก์โพสต์ X, `category` ใช้ `X`, `Instagram Post`, `Instagram Story`, `IG Broadcast`, `TikTok`, `Weibo` หรือ `Other` ช่อง `date` เว้นว่างได้ เว็บจะใช้วันที่โพสต์ลง X เปิดมาเห็นเฉพาะโพสต์ของวันล่าสุดในแต่ละหมวด ที่เหลือกดแสดงเพิ่มเติม
- Archive: `youtube_link` ใส่ลิงก์เว็บอื่นได้ด้วย โดยใส่รูปปกแนวนอนใน `image_url` คลิป YouTube เว้นว่างได้ ปกขึ้นเอง
- Gallery: แถวละ 1 รูป `album` ใส่ชื่องาน (ชื่อเหมือนกันอยู่อัลบั้มเดียวกัน) `album_cover` ใส่ลิงก์รูปปกแถวเดียวพอ ปกจะไม่แสดงในอัลบั้ม ถ้าเว้นว่างใช้รูปแถวแรกเป็นปก `album_link` ใส่ลิงก์โฟลเดอร์รูปทั้งหมดแถวเดียวพอ `caption`, `album_cover` และ `album_link` เว้นว่างได้ ถ้าไม่ใส่ `album` เลยจะแสดงรูปรวมหน้าเดียว
- Archive: `category` ใช้ `Interview`, `Live`, `Show`, `Press Tour`, `Behind The Scenes` หรือ `Fan Meeting` ช่อง `event` ของ Press Tour ใส่ชื่องาน (ชื่อเหมือนกันอยู่กลุ่มเดียวกัน) ของ Behind The Scenes และ Fan Meeting ใส่ชื่อเรื่องหรือชื่องาน แสดงใต้คลิป (เว้นว่างได้) ของ Live ใส่หมวดย่อย `GMMTV Live House`, `GMMTV Live`, `GMMTV Official` หรือ `Other` ของ Show ใส่ `Conversations`, `Song`, `Kazz` หรือ `Other` (เว้นว่าง = Other) เรียงจาก `date` ใหม่ไปเก่าให้เอง แสดงหน้าละ 12 คลิป ยกเว้น Press Tour ที่แสดงครบทุกงาน (งานที่มีเกิน 4 คลิปเลื่อนซ้ายขวา)
- Series: `behind_the_scenes` ใส่ลิงก์ของปุ่ม BTS/Special เว้นว่างได้ ถ้าว่างจะไม่มีปุ่ม
- Series: `role` ใช้ `Main Role` หรือ `Support Role` ถ้ายังไม่ฉายใส่ `year` เป็น `Upcoming`
- Profile: `section` ใช้ `info`, `color`, `food` หรือ `hobby` ช่อง `color` ใส่รหัสสี เช่น `#7a2bb5`
- Menu: `icon` ใช้ `home`, `youtube`, `gallery`, `contact`, `income` หรือ `food` ชื่ออื่นจะเป็นรูปลิงก์ เมนู GALLERY ซ่อนเองจนกว่าจะมีรูป
- Food Support: หน้า `/food` อ่านจากชีตคำตอบของ Google Form (คนละไฟล์) เฉพาะ 4 แท็บของ Bonnie ตั้งไว้ใน `src/config/food.ts` ชีตนั้นต้องแชร์เป็น "ทุกคนที่มีลิงก์" และห้ามเปลี่ยนหัวคอลัมน์ วันเวลาที่ส่งอ่านจากช่อง REMARK แบบ `25 Dec 2026 17:30 น.` ถ้า STATUS ว่างจะขึ้น "รอส่ง" จนกว่าจะเลยวัน เปลี่ยนลิงก์ฟอร์มได้ที่ `food_form_url` ในแท็บ Config
- Footer: `section` เป็น `social` คือแถวไอคอน นอกนั้นคือชื่อหัวข้อคอลัมน์ เขียนแบบ `ไทย / English` เพื่อให้สลับภาษาได้ ถ้าทุกลิงก์เป็น `#` เว็บจะใช้ท้ายเว็บใน `src/config/footer.ts`
- หน้าเกี่ยวกับเรา (`/about`) แก้ข้อความใน `src/app/about/page.tsx`

### เปิดใช้แท็บ Archive, Posts, Series, Gallery, Profile, Menu และ Footer

แท็บเหล่านี้ต้องบอกเลขให้เว็บรู้จักหนึ่งครั้ง

1. เปิดแท็บนั้น แล้วดูเลขหลัง `gid=` ใน URL ของ Google Sheets
2. ใส่เลขในแท็บ Config ที่ key `archive_gid`, `posts_gid`, `series_gid`, `gallery_gid`, `profile_gid`, `menu_gid` หรือ `footer_gid`

ถ้ายังไม่ใส่เลข แท็บว่าง หรือเลขผิด เว็บจะใช้ค่าสำรองใน `src/config/`

แท็บเดิม (Config, Schedule และอื่น ๆ) ห้ามลบแล้วสร้างใหม่ เพราะเลข gid จะเปลี่ยน ให้แก้ข้อมูลข้างในแทน

## โครงสร้าง

```text
src/
├─ app/          หน้าเว็บ: หนึ่งโฟลเดอร์คือหนึ่ง URL
│  └─ (home)/    /, /series, /awards, /archive, /social ที่ใช้แถบแท็บร่วมกัน
├─ components/   ชิ้นส่วนที่ใช้หลายหน้า
├─ config/       ค่าสำรองเมื่อไม่มีข้อมูลในชีต
├─ fonts/
└─ lib/sheets/   อ่านและแปลงข้อมูลจาก Google Sheets
```

เพิ่มหน้าใหม่: สร้าง `src/app/<ชื่อ>/page.tsx` แล้วเพิ่มเมนูในแท็บ Menu

## ค่าตั้งต้น (ไม่บังคับ)

ดู `.env.example`
