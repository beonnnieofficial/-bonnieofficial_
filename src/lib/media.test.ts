import { expect, it } from "vitest";
import { imageUrl, xPostId, youtubeId } from "./media";

it.each([
  "https://drive.google.com/file/d/1wDxvVicdj9cdcXzxXG3m3XqFjQ3_xFst/view?usp=sharing",
  "https://drive.google.com/open?id=1wDxvVicdj9cdcXzxXG3m3XqFjQ3_xFst",
])("แปลงลิงก์ Google Drive: %s", (url) => {
  expect(imageUrl(url, 800)).toBe("https://lh3.googleusercontent.com/d/1wDxvVicdj9cdcXzxXG3m3XqFjQ3_xFst=w800-rj-l85");
});

it("ลิงก์รูปอื่นใช้ตามเดิม", () => {
  expect(imageUrl("/images/series/Key.jpeg", 800)).toBe("/images/series/Key.jpeg");
});

it.each([
  ["https://youtu.be/1EauB0mRMGo?si=x", "1EauB0mRMGo"],
  ["https://www.youtube.com/watch?app=desktop&v=1EauB0mRMGo", "1EauB0mRMGo"],
  ["https://example.com", null],
])("หา id ของ YouTube: %s", (url, id) => {
  expect(youtubeId(url)).toBe(id);
});

it.each([
  ["https://x.com/beonnnie/status/1629307668568633344?s=20", "1629307668568633344"],
  ["https://twitter.com/i/web/status/1629307668568633344", "1629307668568633344"],
  ["https://x.com/beonnnie", null],
  ["https://fakex.com/a/status/123", null],
])("หา id ของโพสต์ X: %s", (url, id) => {
  expect(xPostId(url)).toBe(id);
});
