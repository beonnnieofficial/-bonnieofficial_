type Props = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  /** ข้อความบนปุ่ม ถ้าไม่ใส่จะใช้ชื่อตัวเลือก */
  renderOption?: (option: string) => React.ReactNode;
};

export function FilterBar({ options, value, onChange, renderOption }: Props) {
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
          {renderOption ? renderOption(option) : option}
        </button>
      ))}
    </div>
  );
}
