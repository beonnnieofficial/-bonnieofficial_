type Props = { page: number; pageCount: number; onChange: (page: number) => void };

export function Pager({ page, pageCount, onChange }: Props) {
  if (pageCount <= 1) return null;
  return (
    <nav className="pager" aria-label="เลือกหน้า">
      <button type="button" aria-label="หน้าก่อนหน้า" disabled={page === 1} onClick={() => onChange(page - 1)}>
        &#8249;
      </button>
      {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          aria-label={`หน้า ${n}`}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
      <button type="button" aria-label="หน้าถัดไป" disabled={page === pageCount} onClick={() => onChange(page + 1)}>
        &#8250;
      </button>
    </nav>
  );
}
