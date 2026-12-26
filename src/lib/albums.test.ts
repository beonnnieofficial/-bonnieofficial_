import { describe, expect, it } from "vitest";
import { groupAlbums, showDate } from "./albums";
import { parseGallery } from "./sheets/parse";

describe("groupAlbums", () => {
  it("รวมรูปตามชื่องาน งานล่าสุดก่อน และรูปไม่มีชื่องานอยู่ท้าย", () => {
    const albums = groupAlbums(parseGallery([
      "image_url,album,date,album_link",
      "/x.jpg,,2027-01-01,",
      "/a1.jpg,งาน A / Taipei,2026-01-01,",
      "/b1.jpg,B,2026-05-01,",
      "/c1.jpg,C,,",
      "/a2.jpg,งาน a / Taipei ,,https://drive.google.com/x",
    ].join("\n")));
    expect(albums.map(({ slug, date, link, images }) => [slug, date, link, images.map((i) => i.image)])).toEqual([
      ["b", "2026-05-01", "", ["/b1.jpg"]],
      ["งาน-a-taipei", "2026-01-01", "https://drive.google.com/x", ["/a1.jpg", "/a2.jpg"]],
      ["c", "", "", ["/c1.jpg"]],
      ["others", "2027-01-01", "", ["/x.jpg"]],
    ]);
  });

  it("ปกที่ใส่แยกไม่รวมอยู่ในรูปของอัลบั้ม", () => {
    const [album] = groupAlbums(parseGallery("image_url,album,album_cover\n/1.jpg,A,\n/2.jpg,A,/cover.jpg"));
    expect([album.cover, album.images.map((i) => i.image)]).toEqual(["/cover.jpg", ["/1.jpg", "/2.jpg"]]);
  });

  it("แสดงวันที่แบบอื่นตามที่พิมพ์ในชีต", () => {
    expect([showDate("2026-05-01"), showDate("May 2026"), showDate("")]).toEqual(["01 May 2026", "May 2026", ""]);
  });
});
