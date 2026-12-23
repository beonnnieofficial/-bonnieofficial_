import "server-only";
import { cache } from "react";
import { fallbackSeries } from "@/config/series";
import { fetchTab } from "./client";
import {
  parseAwards, parseBanners, parseConfig, parseContacts, parseGallery,
  parseSchedule, parseSeries, parseSocials, parseVideos,
} from "./parse";
import type { GalleryImage, Series } from "./types";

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
export const getSocials = async () => parseSocials(await fetchTab(GID.socials));
export const getOfficialVideos = async () => parseVideos(await fetchTab(GID.videos));
export const getChannelVideos = async () => parseVideos(await fetchTab(GID.youtube));
export const getContacts = async () => parseContacts(await fetchTab(GID.contact));
export const getAwards = async () => parseAwards(await fetchTab(GID.awards));

/*
 * Series และ Gallery เป็นแท็บเสริม เปิดใช้โดยใส่ series_gid / gallery_gid ในแท็บ Config
 * ถ้าใส่เลขผิด หน้าอื่นของเว็บต้องยังทำงานได้ จึงบันทึก error แล้วใช้ค่าสำรองแทน
 */
export async function getSeries(): Promise<Series[]> {
  const { seriesGid } = await getConfig();
  if (!seriesGid) return fallbackSeries;
  try {
    const series = parseSeries(await fetchTab(seriesGid));
    return series.length > 0 ? series : fallbackSeries;
  } catch (error) {
    console.error("[sheets] อ่านแท็บ Series ไม่ได้", error);
    return fallbackSeries;
  }
}

export const getGallery = cache(async (): Promise<GalleryImage[]> => {
  const { galleryGid } = await getConfig();
  if (!galleryGid) return [];
  try {
    return parseGallery(await fetchTab(galleryGid));
  } catch (error) {
    console.error("[sheets] อ่านแท็บ Gallery ไม่ได้", error);
    return [];
  }
});
