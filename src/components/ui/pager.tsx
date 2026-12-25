import { useT } from "@/lib/lang";

type Props = { page: number; pageCount: number; onChange: (page: number) => void };

export function Pager({ page, pageCount, onChange }: Props) {
  const t = useT();
  if (pageCount <= 1) return null;
  return (
    <nav className="pager" aria-label={t("เลือกหน้า", "Pages")}>
      <button type="button" aria-label={t("หน้าก่อนหน้า", "Previous page")} disabled={page === 1} onClick={() => onChange(page - 1)}>
        &#8249;
      </button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`${t("หน้า", "Page")} ${n}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button type="button" aria-label={t("หน้าถัดไป", "Next page")} disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        &#8250;
      </button>
    </nav>
  );
}
