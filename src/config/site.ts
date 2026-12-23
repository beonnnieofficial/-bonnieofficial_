const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  /** ใช้เมื่อแท็บ Config ในชีตไม่มี site_name */
  defaultName: "Bonnie Official TH",
  description:
    "โปรไฟล์ ตารางงาน ผลงานซีรีส์ รางวัล และวิดีโอของบอนนี่ ภัทราภัสร์ โบรัชตะสุวรรณ์",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (productionHost ? `https://${productionHost}` : "http://localhost:3000"),
};
