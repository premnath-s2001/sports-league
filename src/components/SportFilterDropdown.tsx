interface SportFilterDropdownProps {
  sports: string[];
  value: string;
  onChange: (value: string) => void;
}

export function SportFilterDropdown({
  sports,
  value,
  onChange,
}: SportFilterDropdownProps) {
  return (
    <label className="sport-filter">
      <span className="sport-filter__label">Sport</span>
      <select
        className="sport-filter__select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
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
