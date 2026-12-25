/**
 * ข้อความที่แก้ได้จากแท็บ Config ในชีต (คอลัมน์ key ใช้ชื่อเดียวกับด้านล่าง)
 * ค่าในไฟล์นี้ใช้เมื่อในชีตไม่มี key นั้น หรือเว้นว่างไว้
 */
export const defaultTexts = {
  site_name: "Bonnie Official TH",
  site_description:
    "โปรไฟล์ ตารางงาน ผลงานซีรีส์ รางวัล และวิดีโอของบอนนี่ ภัทราภัสร์ โบรัชตะสุวรรณ์",
  profile_name: "Bonnie - Pattraphus Borattasuwan",
  heading_schedule: "SCHEDULE",
  heading_social: "SOCIAL MEDIA",
  heading_videos: "OFFICIAL VIDEO",
  heading_youtube: "YOUTUBE",
  heading_gallery: "GALLERY",
  heading_contact: "CONTACT US",
  heading_food: "FOOD SUPPORT",
  food_form_url:
    "https://docs.google.com/forms/d/e/1FAIpQLScbqO9w1j6OMF-joV_8w8wZuYVy5ShfoU8AyKqxpmr6dBRs6g/viewform",
  popup_title: "งานวันนี้ / Today's Schedule",
  series_title: "Bonnie’s Series",
  series_description: "ผลงานการแสดงซีรี่ย์ของบอนนี่ ภัทราภัสร์ ทั้งบทบาทนักแสดงนำและนักแสดงสมทบ",
  series_description_en: "Bonnie Pattraphus's series, in both main and support roles.",
  schedule_notice_th:
    "งดติดตามศิลปินนอกเวลางาน ห้ามดักรอศิลปินบริเวณห้องพักหรือลานจอดรถ และตึกสังกัด",
  schedule_notice_en:
    "Please refrain from following the artists outside of work hours. Please do not wait near their residences, parking lots and company building.",
};

export type Texts = typeof defaultTexts;
