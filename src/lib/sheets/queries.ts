import "server-only";
import { cache } from "react";
import { FOOD_SHEET_ID, foodTabs } from "@/config/food";
import { fallbackFooter } from "@/config/footer";
import { fallbackMenu } from "@/config/navigation";
import { fallbackProfile } from "@/config/profile";
import { fallbackSeries } from "@/config/series";
import { bangkokDate } from "@/lib/dates";
import { fetchSharedTab, fetchTab } from "./client";
import {
  parseArchive, parseAwards, parseBanners, parseConfig, parseContacts, parseFood, parseFooter,
  parseGallery, parseMenu, parsePosts, parseProfile, parseSchedule, parseSeries, parseSocials, parseVideos,
} from "./parse";
import type { FoodGroup, FooterContent, OptionalTab } from "./types";

/** เลข gid ของแต่ละแท็บ ดูได้จากท้าย URL ตอนเปิดแท็บนั้นใน Google Sheets */
const GID = {
  config: "0",
  slider: "214809573",
  socials: "1571914792",
  videos: "1639743877",
  schedule: "1512851118",
  youtube: "1689560596",
  contact: "1062772734",
  awards: "1847071245",
};

export const getConfig = cache(async () => parseConfig(await fetchTab(GID.config)));
export const getBanners = async () => parseBanners(await fetchTab(GID.slider));
export const getSchedule = async () => parseSchedule(await fetchTab(GID.schedule));

/**
 * งานสำหรับป๊อปอัป ส่งเผื่อล่วงหน้าหนึ่งสัปดาห์
 * เพราะหน้าที่สร้างไว้อาจถูกเปิดในวันถัดไปก่อนที่เว็บจะดึงชีตรอบใหม่
 */
export async function getPopupEvents() {
  const [from, to] = [bangkokDate(-1), bangkokDate(7)];
  return (await getSchedule()).filter((event) => event.date >= from && event.date <= to);
}

export const getSocials = async () => parseSocials(await fetchTab(GID.socials));
export const getOfficialVideos = async () => parseVideos(await fetchTab(GID.videos));
export const getChannelVideos = async () => parseVideos(await fetchTab(GID.youtube));
export const getContacts = async () => parseContacts(await fetchTab(GID.contact));
export const getAwards = async () => parseAwards(await fetchTab(GID.awards));

/** ถ้าอ่านแท็บไหนไม่ได้ อีกสามแท็บยังแสดงตามปกติ */
export const getFoodSupport = () =>
  Promise.all(
    foodTabs.map(async ({ label, labelEn, gid }): Promise<FoodGroup> => {
      try {
        return { label, labelEn, items: parseFood(await fetchSharedTab(FOOD_SHEET_ID, gid)) };
      } catch (error) {
        console.error(`[sheets] อ่านแท็บ Food Support ${label} ไม่ได้`, error);
        return { label, labelEn, items: null };
      }
    }),
  );

/**
 * แท็บเสริม เปิดใช้โดยใส่ <ชื่อ>_gid ในแท็บ Config
 * ถ้ายังไม่มีแท็บ แท็บว่าง หรือใส่เลขผิด จะใช้ค่าสำรอง หน้าอื่นของเว็บจึงไม่พังตาม
 */
async function optionalTab<T>(
  tab: OptionalTab,
  parse: (csv: string) => T,
  isEmpty: (data: T) => boolean,
  fallback: T,
): Promise<T> {
  const gid = (await getConfig()).gids[tab];
  if (!gid) return fallback;
  try {
    const data = parse(await fetchTab(gid));
    return isEmpty(data) ? fallback : data;
  } catch (error) {
    console.error(`[sheets] อ่านแท็บ ${tab} ไม่ได้`, error);
    return fallback;
  }
}

const noRows = (rows: unknown[]) => rows.length === 0;

export const getArchive = () => optionalTab("archive", parseArchive, noRows, []);
export const getPosts = () => optionalTab("posts", parsePosts, noRows, []);
export const getSeries = () => optionalTab("series", parseSeries, noRows, fallbackSeries);
export const getGallery = () => optionalTab("gallery", parseGallery, noRows, []);
export const getMenu = () => optionalTab("menu", parseMenu, noRows, fallbackMenu);
export const getProfile = () => optionalTab("profile", parseProfile, (p) => noRows(p.info), fallbackProfile);
/** ลิงก์ที่เป็น "#" ทั้งหมดคือข้อความตัวอย่าง ให้ใช้ค่าสำรองแทน */
const hasNoRealLink = ({ socials, columns }: FooterContent) =>
  [...socials, ...columns.flatMap((column) => column.links)].every((link) => link.href === "#");

export const getFooter = () => optionalTab("footer", parseFooter, hasNoRealLink, fallbackFooter);
