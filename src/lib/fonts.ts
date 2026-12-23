import localFont from "next/font/local";

export const lineSeed = localFont({
  variable: "--font-line-seed",
  display: "swap",
  src: [
    { path: "../fonts/LINESeedSansTH_Th.otf", weight: "100" },
    { path: "../fonts/LINESeedSansTH_Rg.otf", weight: "400" },
    { path: "../fonts/LINESeedSansTH_Bd.otf", weight: "700" },
    { path: "../fonts/LINESeedSansTH_He.otf", weight: "800" },
    { path: "../fonts/LINESeedSansTH_XBd.otf", weight: "900" },
  ],
});
