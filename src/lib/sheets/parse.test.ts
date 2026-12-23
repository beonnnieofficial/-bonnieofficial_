import { describe, expect, it, vi } from "vitest";
import { parseAwards, parseConfig, parseGallery, parseRows, parseSchedule, parseSeries, parseVideos } from "./parse";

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
      time: "5:00 PM",
      livestream: "",
      with: "Emi",
      note: "",
    });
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
    expect(config).toMatchObject({ siteName: "A", seriesGid: "123", galleryGid: "" });
  });

  it("ตัดวิดีโอที่ไม่ใช่ลิงก์ YouTube ออก", () => {
    const videos = parseVideos("youtube_link,title\nhttps://www.youtube.com/live/35siYrrXUXY?si=x,Live\nไม่ใช่ลิงก์,X");
    expect(videos).toEqual([{ id: "35siYrrXUXY", url: "https://www.youtube.com/live/35siYrrXUXY?si=x", title: "Live" }]);
  });

  it("ไม่รับลิงก์ javascript: จากชีต", () => {
    const [series] = parseSeries("title,year,role,image_url,watch\nA,2026,Main Role,/images/a.jpg,javascript:alert(1)");
    expect(series).toMatchObject({ image: "/images/a.jpg", watch: "" });
  });

  it("Awards ใช้ได้แม้ไม่มีคอลัมน์ event", () => {
    expect(parseAwards("award,date\nA,2026")).toEqual([{ award: "A", date: "2026", event: "" }]);
  });
});
