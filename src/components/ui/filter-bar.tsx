type Props = { options: string[]; value: string; onChange: (value: string) => void };

export function FilterBar({ options, value, onChange }: Props) {
  return (
    <div className="series-filter-bar">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className={option === value ? "series-filter-btn active" : "series-filter-btn"}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
