interface SportFilterProps {
  sports: string[];
  value: string;
  onChange: (value: string) => void;
}

export function SportFilter({ sports, value, onChange }: SportFilterProps) {
  return (
    <label className="sport-filter">
      <span className="filter-label">Sport</span>
      <select
        className="filter-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="All Sports">All Sports</option>
        {sports.map((sport) => (
          <option key={sport} value={sport}>
            {sport}
          </option>
        ))}
      </select>
    </label>
  );
}
