import type { NavIcon as NavIconName } from "@/config/navigation";

const fontAwesome: Record<Exclude<NavIconName, "food">, string> = {
  home: "fa-solid fa-house",
  youtube: "fa-brands fa-youtube",
  gallery: "fa-solid fa-image",
  contact: "fa-solid fa-envelope",
  income: "fa-solid fa-hand-holding-dollar",
};

export function NavIcon({ name }: { name: NavIconName }) {
  if (name !== "food") return <i className={fontAwesome[name]} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M18.8 3.3a.6.6 0 0 0-.6-.3h-1.2a.6.6 0 0 0-.6.6v.3h.8l1 3.1h1.1L18.8 3.3z" />
      <rect x="13.5" y="7.5" width="7.5" height="1.5" rx="0.5" />
      <path d="M14.2 9.5l.8 9.2c.1.8.8 1.3 1.5 1.3h2c.7 0 1.4-.5 1.5-1.3l.8-9.2H14.2z" />
      <path d="M1.5 13.5c0-2.5 2-4.5 4.5-4.5h2.5c2.5 0 4.5 2 4.5 4.5v.5h-11.5v-.5z" />
      <rect x="0.5" y="15" width="12.5" height="1.8" rx="0.9" />
      <path d="M1.5 18h10.5v1.5c0 1.1-.9 2-2 2h-6.5c-1.1 0-2-.9-2-2V18z" />
    </svg>
  );
}
