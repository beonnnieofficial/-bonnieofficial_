import { describe, expect, it, vi } from "vitest";
import { parseArchive, parseAwards, parseConfig, parseFood, parseFooter, parseGallery, parseMenu, parsePosts, parseProfile, parseRows, parseSchedule, parseSeries, parseVideos } from "./parse";

const HEADER = "date,title,location,time,livestream,with,note,note_color";

describe("parseSchedule", () => {
  it("ข้อความที่มี , ไม่ทำให้คอลัมน์เลื่อน", () => {
    const [event] = parseSchedule(
      `${HEADER}\r\n2026-09-05,"Sheep - Wear Your Bow, Own Your Crown","Central World, 1st Floor",5:00 PM (TH),-,Emi,,`,
    );
    expect(event).toEqual({
      date: "2026-09-05",
      title: "Sheep - Wear Your Bow, Own Your Crown",
      location: "Central World, 1st Floor",
      map: "",
      time: "5:00 PM",
      livestream: "",
      with: "Emi",
      note: "",
    });
  });

  it("รับลิงก์แผนที่จากคอลัมน์ map เฉพาะลิงก์เว็บ", () => {
    const maps = parseSchedule(
      "date,title,location,map\n2026-01-01,A,X,https://maps.app.goo.gl/abc\n2026-01-02,B,Y,-\n2026-01-03,C,Z,javascript:alert(1)",
    ).map((e) => e.map);
    expect(maps).toEqual(["https://maps.app.goo.gl/abc", "", ""]);
  });

  it("เก็บ _ ไว้ตามเดิม", () => {
    expect(parseSchedule(`${HEADER}\n2026-01-01,A,Union Mall_Union Hall,,,,,`)[0].location).toBe("Union Mall_Union Hall");
  });

  it("ข้ามแถวที่วันที่ผิดรูปแบบ แต่แถวอื่นยังอยู่", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const events = parseSchedule(`${HEADER}\n5/9/2026,ผิด,,,,,,\n2026-09-05,ถูก,,,,,,`);
    expect(events.map((e) => e.title)).toEqual(["ถูก"]);
    expect(warn).toHaveBeenCalledOnce();
  });
});

describe("parseRows", () => {
  it("throw เมื่อหัวคอลัมน์ที่จำเป็นหายไป", () => {
    expect(() => parseRows("<html>error</html>", ["date"])).toThrow("date");
  });

  it("แท็บที่มีแต่หัวคอลัมน์ได้รายการว่าง", () => {
    expect(parseGallery("image_url,caption,date")).toEqual([]);
  });
});

describe("แท็บอื่น", () => {
  it("Config ใช้ค่าแรกเมื่อ key ซ้ำ และรับ gid เฉพาะตัวเลข", () => {
    const config = parseConfig("key,value\nsite_name,A\nsite_name,B\nseries_gid,123\ngallery_gid,abc");
    expect(config.texts.site_name).toBe("A");
    expect(config.texts.heading_schedule).toBe("SCHEDULE");
    expect(config.gids).toEqual({ series: "123" });
  });

  it.each([["", true], ["yes", true], ["no", false], ["FALSE", false], ["Off", false]])(
    "popup_enabled = \"%s\" ได้ %s",
    (value, expected) => {
      expect(parseConfig(`key,value\npopup_enabled,${value}`).popupEnabled).toBe(expected);
    },
  );

  it("ตัดวิดีโอที่ไม่ใช่ลิงก์ YouTube ออก", () => {
    const videos = parseVideos("youtube_link,title\nhttps://www.youtube.com/live/35siYrrXUXY?si=x,Live\nไม่ใช่ลิงก์,X");
    expect(videos).toEqual([{ id: "35siYrrXUXY", url: "https://www.youtube.com/live/35siYrrXUXY?si=x", title: "Live" }]);
  });

  it("Archive เรียงใหม่ไปเก่า และคลิปไม่มีวันที่อยู่ท้าย", () => {
    const videos = parseArchive(
      [
        "youtube_link,title,category,event,date",
        "https://youtu.be/aaaaaaaaaaa,A,Live,,-",
        "https://youtu.be/bbbbbbbbbbb,B,Press Tour,MoonShadow,2025-01-02",
        "https://youtu.be/ccccccccccc,C,Interview,-,2026-01-02",
      ].join("\n"),
    );
    expect(videos.map((v) => [v.title, v.category, v.event, v.date])).toEqual([
      ["C", "Interview", "", "2026-01-02"], ["B", "Press Tour", "MoonShadow", "2025-01-02"], ["A", "Live", "", ""],
    ]);
  });

  it("Archive ใช้ได้แม้ยังไม่มีคอลัมน์ event", () => {
    const csv = "youtube_link,title,category,date\nhttps://youtu.be/aaaaaaaaaaa,A,Live,2026-01-01";
    expect(parseArchive(csv)[0].event).toBe("");
  });

  it("Archive รับลิงก์เว็บอื่นพร้อมปก และไม่เข้าใจผิดว่าเป็น YouTube", () => {
    const videos = parseArchive(
      [
        "youtube_link,title,category,date,image_url",
        "https://www.facebook.com/watch/?v=12345678901,A,Show,2026-01-05,https://example.com/a.jpg",
        "https://www.tiktok.com/@a/video/123,B,Show,2026-01-04,-",
        "https://youtu.be/bbbbbbbbbbb?si=x,C,Show,2026-01-03,",
        "https://www.youtube.com/watch?app=desktop&v=ccccccccccc,D,Show,2026-01-02,",
        "https://m.youtube.com/shorts/ddddddddddd,E,Show,2026-01-01,",
        "javascript:alert(1),F,Show,2026-01-01,",
        "https://,G,Show,2026-01-01,",
      ].join("\n"),
    );
    expect(videos.map((v) => [v.title, v.id, v.image])).toEqual([
      ["A", "", "https://example.com/a.jpg"], ["B", "", ""], ["C", "bbbbbbbbbbb", ""], ["D", "ccccccccccc", ""], ["E", "ddddddddddd", ""],
    ]);
  });

  it("Posts ใช้วันที่จากเลขโพสต์เมื่อไม่ได้ใส่ ตัดแถวซ้ำ และข้ามลิงก์ที่ไม่ใช่โพสต์ X", () => {
    const posts = parsePosts(
      [
        "x_link,category,date",
        "https://x.com/a/status/1629307668568633344,X,",
        "https://x.com/a/status/1629307668568633344,X,",
        "https://x.com/a/status/1683920951807971329,TikTok,2020-01-01",
        "https://www.instagram.com/p/abc/,Instagram Post,2026-01-01",
      ].join("\n"),
    );
    expect(posts.map((p) => [p.category, p.date])).toEqual([["X", "2023-02-25"], ["TikTok", "2020-01-01"]]);
  });

  it("ไม่รับลิงก์ javascript: จากชีต", () => {
    const [series] = parseSeries("title,year,role,image_url,watch\nA,2026,Main Role,/images/a.jpg,javascript:alert(1)");
    expect(series).toMatchObject({ image: "/images/a.jpg", watch: "" });
  });

  it("Series ใช้ได้ทั้งมีและไม่มีคอลัมน์ behind_the_scenes", () => {
    const link = "https://www.youtube.com/playlist?list=abc";
    expect(parseSeries("title,year,role,image_url\nA,2026,Main Role,")[0].behindTheScenes).toBe("");
    expect(parseSeries(`title,year,role,image_url,behind_the_scenes\nA,2026,Main Role,,${link}`)[0].behindTheScenes).toBe(link);
  });

  it("Awards ใช้ได้แม้ไม่มีคอลัมน์ event", () => {
    expect(parseAwards("award,date\nA,2026")).toEqual([{ award: "A", date: "2026", event: "" }]);
  });
});

describe("แท็บ Profile, Menu และ Footer", () => {
  it("จัด Profile ตาม section และกลุ่มตาม label", () => {
    const profile = parseProfile(
      [
        "section,label_th,value_th,label_en,value_en,color",
        "info,ชื่อเล่น,บอนนี่,Nickname,Bonnie,",
        "color,สีที่ชอบ,สีม่วง,Favorite Color,Purple,#7a2bb5",
        "food,ที่ชอบ,ซีฟู้ด,Likes,Seafood,",
        'food,ที่ชอบ,สลัด,Likes,"Salmon, Sushi",',
        "food,ที่แพ้,เนื้อวัว,Allergies,Beef,",
      ].join("\n"),
    );
    expect(profile.info).toHaveLength(1);
    expect(profile.colors).toEqual({
      labelTh: "สีที่ชอบ", labelEn: "Favorite Color", items: [{ th: "สีม่วง", en: "Purple", hex: "#7a2bb5" }],
    });
    expect(profile.food).toEqual([
      { heading: "ที่ชอบ / Likes", items: ["ซีฟู้ด / Seafood", "สลัด / Salmon, Sushi"] },
      { heading: "ที่แพ้ / Allergies", items: ["เนื้อวัว / Beef"] },
    ]);
    expect(profile.hobby).toEqual([]);
  });

  it("Menu ตัดลิงก์ที่ไม่ปลอดภัยออก", () => {
    const menu = parseMenu("label,link,icon\nHOME,/,Home\nX,javascript:alert(1),home\nY,//evil.example,home");
    expect(menu).toEqual([{ label: "HOME", href: "/", icon: "home" }]);
  });

  it("Footer แยกแถวไอคอนออกจากคอลัมน์", () => {
    expect(parseFooter("section,label,link\nsocial,X,https://x.com/a\nExplore,Blog,\nExplore,Shop,/shop")).toEqual({
      socials: [{ label: "X", href: "https://x.com/a" }],
      columns: [{ title: "Explore", links: [{ label: "Blog", href: "#" }, { label: "Shop", href: "/shop" }] }],
    });
  });
});

describe("parseFood", () => {
  const header = '"","ชื่อ / Name","X Account / IG Account ","จำนวนของอาหาร / Amount of food","สถานะ / STATUS","งาน / EVENTS","หมายเหตุ / REMARK"';

  it("อ่านวันเวลาที่ส่งจากช่อง REMARK", () => {
    const items = parseFood(
      [header, '"x","A","@a","5","ส่งแล้ว","งาน","5 Dec 2026\t17:30 น. (5:30 PM)"', '"x","B","@b","6 Boxes","","",""'].join("\n"),
    );
    expect(items).toEqual([
      { date: "2026-12-05", time: "17:30", name: "A", account: "@a", event: "งาน", amount: "5", status: "ส่งแล้ว" },
      { date: "", time: "", name: "B", account: "@b", event: "", amount: "6 Boxes", status: "" },
    ]);
  });

  it("ข้อความที่ไม่ใช่วันที่ไม่ทำให้พัง", () => {
    const [item] = parseFood([header, '"x","A","@a","5","","งาน","12 กล่อง 2026"'].join("\n"));
    expect(item.date).toBe("");
  });
});
