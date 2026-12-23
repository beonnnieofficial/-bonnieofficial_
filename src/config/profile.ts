import type { Profile } from "@/lib/sheets/types";

/** ใช้จนกว่าจะเพิ่มแท็บ Profile ในชีต (ดู README) */
export const fallbackProfile: Profile = {
  info: [
    { labelTh: "ชื่อ - นามสกุล", valueTh: "ภัทราภัสร์ โบรัชตะสุวรรณ์", labelEn: "Name - Surname", valueEn: "Pattraphus Borattasuwan" },
    { labelTh: "ชื่อเล่น", valueTh: "บอนนี่", labelEn: "Nickname", valueEn: "Bonnie" },
    { labelTh: "วันเกิด", valueTh: "27 / มกราคม / 2547", labelEn: "Birthday", valueEn: "27 / January / 2004" },
    { labelTh: "ส่วนสูง", valueTh: "164", labelEn: "Height", valueEn: "164" },
    { labelTh: "น้ำหนัก", valueTh: "47", labelEn: "Weight", valueEn: "47" },
    { labelTh: "ไซส์เสื้อ", valueTh: "M", labelEn: "Shirt Size", valueEn: "M" },
    { labelTh: "ไซส์รองเท้า", valueTh: "37.5 - 38 [EU]", labelEn: "Shoes Size", valueEn: "37.5 - 38 [EU]" },
    { labelTh: "ไซส์กางเกง", valueTh: "เอว 24 - 25 สะโพก 35.5", labelEn: "Pant Size", valueEn: "waist 24 - 25 hip 35.5" },
  ],
  colors: {
    labelTh: "สีที่ชอบ",
    labelEn: "Favorite Color",
    items: [
      { th: "สีดำ", en: "Black", hex: "#000000" },
      { th: "สีม่วง", en: "Purple", hex: "#7a2bb5" },
      { th: "สีชมพู", en: "Pink", hex: "#ed4fc6" },
    ],
  },
  food: [
    {
      heading: "อาหารที่ชอบ / Favorite Foods",
      items: ["ผลไม้ตระกูลเบอร์รี่ / Berries", "ซีฟู้ด / Seafood", "สลัดผัก / Salmon, Japanese foods"],
    },
    { heading: "อาหารที่แพ้ / Food Allergies", items: ["เนื้อวัว / Beef", "นมวัว / Cow's Milk"] },
  ],
  hobby: [
    {
      heading: "งานอดิเรก / Hobby",
      items: ["ดูหนังและซีรีส์ / Watching movies and series", "ฟังเพลง / Listening to music", "ถ่ายรูป / Taking photos"],
    },
    { heading: "สิ่งที่สนใจ / Interests", items: ["แฟชั่น / Fashion", "การแสดง / Acting"] },
  ],
};
