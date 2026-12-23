export const profileName = "Bonnie - Pattraphus Borattasuwan";

type Facts = { heading: string; colorLabel: string; rows: [label: string, value: string][] };

export const aboutColumns: Facts[] = [
  {
    heading: "ข้อมูลส่วนตัว / About Her",
    colorLabel: "สีที่ชอบ",
    rows: [
      ["ชื่อ - นามสกุล", "ภัทราภัสร์ โบรัชตะสุวรรณ์"],
      ["ชื่อเล่น", "บอนนี่"],
      ["วันเกิด", "27 / มกราคม / 2547"],
      ["ส่วนสูง", "164"],
      ["น้ำหนัก", "47"],
      ["ไซส์เสื้อ", "M"],
      ["ไซส์รองเท้า", "37.5 - 38 [EU]"],
      ["ไซส์กางเกง", "เอว 24 - 25 สะโพก 35.5"],
    ],
  },
  {
    heading: "Profile",
    colorLabel: "Favorite Color",
    rows: [
      ["Name - Surname", "Pattraphus Borattasuwan"],
      ["Nickname", "Bonnie"],
      ["Birthday", "27 / January / 2004"],
      ["Height", "164"],
      ["Weight", "47"],
      ["Shirt Size", "M"],
      ["Shoes Size", "37.5 - 38 [EU]"],
      ["Pant Size", "waist 24 - 25 hip 35.5"],
    ],
  },
];

export const favoriteColors = [
  { className: "black", th: "สีดำ", en: "Black" },
  { className: "purple", th: "สีม่วง", en: "Purple" },
  { className: "pink", th: "สีชมพู", en: "Pink" },
];

type Detail = { heading: string; items: string[] };

export const foodDetails: Detail[] = [
  {
    heading: "อาหารที่ชอบ / Favorite Foods",
    items: ["ผลไม้ตระกูลเบอร์รี่ / Berries", "ซีฟู้ด / Seafood", "สลัดผัก / Salmon, Japanese foods"],
  },
  { heading: "อาหารที่แพ้ / Food Allergies", items: ["เนื้อวัว / Beef", "นมวัว / Cow's Milk"] },
];

export const hobbyDetails: Detail[] = [
  {
    heading: "งานอดิเรก / Hobby",
    items: ["ดูหนังและซีรีส์ / Watching movies and series", "ฟังเพลง / Listening to music", "ถ่ายรูป / Taking photos"],
  },
  { heading: "สิ่งที่สนใจ / Interests", items: ["แฟชั่น / Fashion", "การแสดง / Acting"] },
];
