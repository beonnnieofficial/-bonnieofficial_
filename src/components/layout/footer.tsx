/** เนื้อหาตัวอย่างจากเว็บเดิม คงไว้ก่อนจนกว่าจะตกลงเนื้อหาจริง */
const socials = [
  { label: "X (Twitter)", icon: "fa-brands fa-x-twitter" },
  { label: "Instagram", icon: "fa-brands fa-instagram" },
  { label: "YouTube", icon: "fa-brands fa-youtube" },
  { label: "LinkedIn", icon: "fa-brands fa-linkedin" },
];

const columns = [
  {
    title: "Use Cases",
    links: ["UI design", "UX design", "Wireframing", "Diagramming", "Brainstorming", "Online whiteboard", "Team collaboration"],
  },
  {
    title: "Explore",
    links: ["Design", "Prototyping", "Development features", "Design systems", "Collaboration features", "Design process", "FigJam"],
  },
  {
    title: "Resources",
    links: ["Blog", "Best practices", "Colors", "Color wheel", "Support", "Developers", "Resource library"],
  },
];

export function Footer() {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        <div className="footer-socials">
          {socials.map((s) => (
            <a key={s.label} href="#" aria-label={s.label}><i className={s.icon} aria-hidden="true" /></a>
          ))}
        </div>
        {columns.map((column) => (
          <div key={column.title} className="footer-column">
            <h3>{column.title}</h3>
            <ul>
              {column.links.map((link) => <li key={link}><a href="#">{link}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
