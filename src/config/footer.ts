import type { FooterContent } from "@/lib/sheets/types";

const placeholder = (labels: string[]) => labels.map((label) => ({ label, href: "#" }));

/** ข้อความตัวอย่างจากเว็บเดิม ใช้จนกว่าจะเพิ่มแท็บ Footer ในชีต (ดู README) */
export const fallbackFooter: FooterContent = {
  socials: placeholder(["X", "Instagram", "YouTube", "LinkedIn"]),
  columns: [
    { title: "Use Cases", links: placeholder(["UI design", "UX design", "Wireframing", "Diagramming", "Brainstorming", "Online whiteboard", "Team collaboration"]) },
    { title: "Explore", links: placeholder(["Design", "Prototyping", "Development features", "Design systems", "Collaboration features", "Design process", "FigJam"]) },
    { title: "Resources", links: placeholder(["Blog", "Best practices", "Colors", "Color wheel", "Support", "Developers", "Resource library"]) },
  ],
};
