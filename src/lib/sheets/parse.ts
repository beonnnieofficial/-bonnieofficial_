import Papa from "papaparse";
import { defaultTexts, type Texts } from "@/config/texts";
import { isDateKey, dateKey, MONTHS, xPostDate } from "@/lib/dates";
import { isExternal, isImageSource, safeUrl, xPostId, youtubeId } from "@/lib/media";
import type {
  ArchiveVideo, Award, Contact, FoodItem, FooterContent, GalleryImage, LinkItem, MenuItem, OptionalTab, Profile,
  ProfileGroup, ScheduleEvent, Series, SiteConfig, Social, SocialPost, Video,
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

const OPTIONAL_TABS: OptionalTab[] = ["archive", "posts", "series", "gallery", "profile", "menu", "footer"];

export function parseConfig(csv: string): SiteConfig {
  const values = new Map<string, string>();
  for (const row of parseRows(csv, ["key", "value"])) {
    if (row.key && row.value && !values.has(row.key)) values.set(row.key, row.value);
  }
  const texts = { ...defaultTexts };
  for (const key of Object.keys(defaultTexts) as (keyof Texts)[]) {
    texts[key] = text(values.get(key)) || defaultTexts[key];
  }
  const gids: SiteConfig["gids"] = {};
  for (const tab of OPTIONAL_TABS) {
    const gid = values.get(`${tab}_gid`);
    if (gid && /^\d+$/.test(gid)) gids[tab] = gid;
  }
  return {
    texts,
    profileImage: safeUrl(values.get("profile_img_1") ?? ""),
    popupEnabled: !/^(no|off|false|0)$/i.test(values.get("popup_enabled") ?? ""),
    gids,
  };
}

export function parseBanners(csv: string): string[] {
  return parseRows(csv, ["image_url"]).map((r) => r.image_url).filter(isImageSource);
}


export function parseSchedule(csv: string): ScheduleEvent[] {
  return parseRows(csv, ["date", "title"]).flatMap((r) => {
    if (!r.date) return [];
    if (!isDateKey(r.date)) {
      console.warn(`[sheets] ข้ามงาน "${r.title}" เพราะวันที่ "${r.date}" ไม่ใช่รูปแบบ YYYY-MM-DD`);
      return [];
    }
    return [{
      date: r.date,
      title: text(r.title),
      location: text(r.location),
      map: safeUrl(r.map ?? ""),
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

function toVideo(r: Row): Video | null {
  const id = youtubeId(r.youtube_link);
  return id && safeUrl(r.youtube_link) ? { id, url: r.youtube_link, title: r.title ?? "" } : null;
}

export function parseVideos(csv: string): Video[] {
  return parseRows(csv, ["youtube_link", "title"]).flatMap((r) => toVideo(r) ?? []);
}

/** รับคลิปจากเว็บอื่นด้วย เรียงใหม่ไปเก่า คลิปที่ไม่มีวันที่อยู่ท้ายสุด */
export function parseArchive(csv: string): ArchiveVideo[] {
  return parseRows(csv, ["youtube_link", "title", "category", "date"])
    .flatMap((r) => {
      const url = safeUrl(r.youtube_link);
      if (!URL.canParse(url)) return [];
      return [{
        id: youtubeId(url) ?? "",
        url,
        title: r.title ?? "",
        image: isImageSource(r.image_url ?? "") ? r.image_url : "",
        category: text(r.category),
        event: text(r.event),
        date: isDateKey(r.date) ? r.date : "",
      }];
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** ถ้าไม่ใส่วันที่จะใช้วันที่โพสต์ลง X เรียงใหม่ไปเก่า และตัดแถวที่ใส่ซ้ำ */
export function parsePosts(csv: string): SocialPost[] {
  const posts = new Map<string, SocialPost>();
  for (const r of parseRows(csv, ["x_link", "category"])) {
    const id = xPostId(r.x_link);
    if (!id) continue;
    const category = text(r.category);
    const key = `${id}-${category}`;
    const date = isDateKey(r.date ?? "") ? r.date : xPostDate(id);
    if (!posts.has(key)) posts.set(key, { id, url: r.x_link, category, date });
  }
  return [...posts.values()].sort((a, b) => b.date.localeCompare(a.date));
}

const FOOD_COLUMNS = {
  name: "ชื่อ / name",
  account: "x account / ig account",
  amount: "จำนวนของอาหาร / amount of food",
  status: "สถานะ / status",
  event: "งาน / events",
  remark: "หมายเหตุ / remark",
};

/** คำตอบจาก Google Form วันเวลาที่ส่งอยู่ในช่อง REMARK เช่น "25 Dec 2026 17:30 น." */
export function parseFood(csv: string): FoodItem[] {
  return parseRows(csv, Object.values(FOOD_COLUMNS))
    .filter((r) => r[FOOD_COLUMNS.name])
    .map((r) => {
      const [, day, monthName = "", year, time = ""] =
        r[FOOD_COLUMNS.remark].match(/(\d{1,2})\s+([a-z]{3})[a-z]*\.?\s+(\d{4})(?:\s+(\d{1,2}:\d{2}))?/i) ?? [];
      const month = MONTHS.findIndex((m) => m.toLowerCase() === monthName.toLowerCase());
      const date = month < 0 ? "" : dateKey(Number(year), month, Number(day));
      return {
        date,
        time: date ? time : "",
        name: r[FOOD_COLUMNS.name],
        account: text(r[FOOD_COLUMNS.account]),
        event: text(r[FOOD_COLUMNS.event]),
        amount: text(r[FOOD_COLUMNS.amount]),
        status: text(r[FOOD_COLUMNS.status]),
      };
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
      behindTheScenes: safeUrl(r.behind_the_scenes ?? ""),
      imagePosition: text(r.image_position),
    }));
}

export function parseGallery(csv: string): GalleryImage[] {
  return parseRows(csv, ["image_url"])
    .filter((r) => isImageSource(r.image_url))
    .map((r) => ({
      image: r.image_url,
      caption: text(r.caption),
      date: text(r.date),
      album: text(r.album),
      albumCover: isImageSource(r.album_cover ?? "") ? r.album_cover : "",
      albumLink: safeUrl(r.album_link ?? ""),
    }));
}

/** รับเฉพาะลิงก์เว็บ หน้าในเว็บนี้ (/...) และ # ที่ยังไม่มีปลายทาง */
const isHref = (value: string) => isExternal(value) || value === "#" || /^\/(?!\/)/.test(value);

export function parseMenu(csv: string): MenuItem[] {
  return parseRows(csv, ["label", "link", "icon"])
    .filter((r) => r.label && isHref(r.link))
    .map((r) => ({ label: r.label, href: r.link, icon: r.icon.toLowerCase() }));
}

/** section เป็น "social" คือแถวไอคอน นอกนั้นคือชื่อหัวข้อของแต่ละคอลัมน์ */
export function parseFooter(csv: string): FooterContent {
  const socials: LinkItem[] = [];
  const columns = new Map<string, LinkItem[]>();
  for (const r of parseRows(csv, ["section", "label", "link"])) {
    if (!r.section || !r.label) continue;
    const item = { label: r.label, href: isHref(r.link) ? r.link : "#" };
    if (r.section.toLowerCase() === "social") socials.push(item);
    else columns.set(r.section, [...(columns.get(r.section) ?? []), item]);
  }
  return { socials, columns: [...columns].map(([title, links]) => ({ title, links })) };
}

const both = (th: string, en: string) => [th, en].filter(Boolean).join(" / ");

/** section: info = ข้อมูลส่วนตัว, color = สีที่ชอบ, food / hobby = รายการที่จัดกลุ่มตาม label */
export function parseProfile(csv: string): Profile {
  const profile: Profile = { info: [], colors: { labelTh: "", labelEn: "", items: [] }, food: [], hobby: [] };
  const add = (groups: ProfileGroup[], heading: string, item: string) => {
    const group = groups.find((g) => g.heading === heading);
    if (group) group.items.push(item);
    else groups.push({ heading, items: [item] });
  };

  for (const r of parseRows(csv, ["section", "label_th", "value_th", "label_en", "value_en"])) {
    const fact = {
      labelTh: text(r.label_th), valueTh: text(r.value_th),
      labelEn: text(r.label_en), valueEn: text(r.value_en),
    };
    const section = r.section.toLowerCase();
    if (section === "info") {
      profile.info.push(fact);
    } else if (section === "color") {
      profile.colors.labelTh ||= fact.labelTh;
      profile.colors.labelEn ||= fact.labelEn;
      const hex = /^#[0-9a-f]{6}$/i.test(r.color ?? "") ? r.color : "#cccccc";
      profile.colors.items.push({ th: fact.valueTh, en: fact.valueEn, hex });
    } else if (section === "food" || section === "hobby") {
      add(profile[section], both(fact.labelTh, fact.labelEn), both(fact.valueTh, fact.valueEn));
    } else {
      console.warn(`[sheets] ไม่รู้จัก section "${r.section}" ในแท็บ Profile`);
    }
  }
  return profile;
}
