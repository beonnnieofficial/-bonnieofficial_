import Papa from "papaparse";
import { isImageSource, safeUrl, youtubeId } from "@/lib/media";
import type {
  Award, Contact, GalleryImage, ScheduleEvent, Series, SiteConfig, Social, Video,
} from "./types";

type Row = Record<string, string>;

/**
 * อ่าน CSV ตามมาตรฐาน ข้อความที่มี , หรือขึ้นบรรทัดใหม่จึงไม่ทำให้คอลัมน์เลื่อน
 * ถ้าหัวคอลัมน์ที่จำเป็นหายไปจะ throw เพื่อให้เว็บคงหน้าล่าสุดที่ใช้ได้ไว้
 */
export function parseRows(csv: string, requiredColumns: string[]): Row[] {
  const { data, meta } = Papa.parse<Row>(csv.trim(), {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: (h) => h.replace(/^\uFEFF/, "").trim().toLowerCase(),
    transform: (v) => v.trim(),
  });
  const missing = requiredColumns.filter((c) => !meta.fields?.includes(c));
  if (missing.length > 0) {
    throw new Error(`ไม่พบคอลัมน์ ${missing.join(", ")} ในชีต`);
  }
  return data;
}

/** ในชีตใช้ "-" แทนช่องว่าง */
const text = (value: string | undefined) => (!value || value === "-" ? "" : value);

export function parseConfig(csv: string): SiteConfig {
  const values = new Map<string, string>();
  for (const row of parseRows(csv, ["key", "value"])) {
    if (row.key && row.value && !values.has(row.key)) values.set(row.key, row.value);
  }
  const get = (key: string) => values.get(key) ?? "";
  const gid = (key: string) => (/^\d+$/.test(get(key)) ? get(key) : "");
  return {
    siteName: get("site_name"),
    profileImage: safeUrl(get("profile_img_1")),
    seriesGid: gid("series_gid"),
    galleryGid: gid("gallery_gid"),
  };
}

export function parseBanners(csv: string): string[] {
  return parseRows(csv, ["image_url"]).map((r) => r.image_url).filter(isImageSource);
}

export function parseSchedule(csv: string): ScheduleEvent[] {
  return parseRows(csv, ["date", "title"]).flatMap((r) => {
    if (!r.date) return [];
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) {
      console.warn(`[sheets] ข้ามงาน "${r.title}" เพราะวันที่ "${r.date}" ไม่ใช่รูปแบบ YYYY-MM-DD`);
      return [];
    }
    return [{
      date: r.date,
      title: text(r.title),
      location: text(r.location),
      time: text(r.time).replace(/\s*\(th\)/i, ""),
      livestream: text(r.livestream),
      with: text(r.with),
      note: text(r.note),
    }];
  });
}

export function parseSocials(csv: string): Social[] {
  return parseRows(csv, ["platform", "image_url", "link"])
    .filter((r) => r.platform)
    .map((r) => ({
      platform: r.platform,
      image: isImageSource(r.image_url) ? r.image_url : "",
      link: safeUrl(r.link),
      followers: text(r.followers),
    }));
}

export function parseVideos(csv: string): Video[] {
  return parseRows(csv, ["youtube_link", "title"]).flatMap((r) => {
    const id = youtubeId(r.youtube_link);
    return id && safeUrl(r.youtube_link) ? [{ id, url: r.youtube_link, title: r.title ?? "" }] : [];
  });
}

export function parseContacts(csv: string): Contact[] {
  return parseRows(csv, ["platform", "handle", "url"])
    .filter((r) => r.platform)
    .map((r) => ({
      platform: r.platform,
      handle: r.handle,
      url: safeUrl(r.url),
      icon: r.icon || r.platform.slice(0, 2).toUpperCase(),
    }));
}

export function parseAwards(csv: string): Award[] {
  return parseRows(csv, ["award", "date"])
    .filter((r) => r.award)
    .map((r) => ({ award: r.award, date: text(r.date), event: text(r.event) }));
}

export function parseSeries(csv: string): Series[] {
  return parseRows(csv, ["title", "year", "role", "image_url"])
    .filter((r) => r.title)
    .map((r) => ({
      title: r.title,
      year: r.year,
      role: r.role,
      image: isImageSource(r.image_url) ? r.image_url : "",
      watch: safeUrl(r.watch ?? ""),
      trailer: safeUrl(r.trailer ?? ""),
      imagePosition: text(r.image_position),
    }));
}

export function parseGallery(csv: string): GalleryImage[] {
  return parseRows(csv, ["image_url"])
    .filter((r) => isImageSource(r.image_url))
    .map((r) => ({ image: r.image_url, caption: text(r.caption), date: text(r.date) }));
}
