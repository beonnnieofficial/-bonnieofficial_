import type { Metadata } from "next";
import { bangkokToday } from "@/lib/dates";
import { safeUrl } from "@/lib/media";
import { getConfig, getFoodSupport } from "@/lib/sheets/queries";
import { FoodList } from "./_components/food-list";

export const metadata: Metadata = { title: "Food Support", alternates: { canonical: "/food" } };

export default async function FoodPage() {
  const [{ texts }, groups] = await Promise.all([getConfig(), getFoodSupport()]);
  return (
    <>
      <h1 className="contact-label">{texts.heading_food}</h1>
      <FoodList groups={groups} today={bangkokToday()} formUrl={safeUrl(texts.food_form_url)} />
    </>
  );
}
