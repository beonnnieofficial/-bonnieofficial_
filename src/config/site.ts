const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (productionHost ? `https://${productionHost}` : "http://localhost:3000");

/** ชื่อบ้านเบส ใช้ในหน้าเกี่ยวกับเราและท้ายเว็บ */
export const siteOwner = "BONNIE OFFICIAL TH";
