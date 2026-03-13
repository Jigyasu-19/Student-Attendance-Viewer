const FILTERS = ["All", "Present", "Absent"];

export default function FilterBar({ activeFilter, onFilterChange, sortAsc, onSortToggle }) {
  return (
    <div className="filter-bar">
      <div className="filter-pills">
        {FILTERS.map((f) => (
          <button
            key={f}
            className={`pill ${activeFilter === f ? "pill-active" : ""} pill-${f.toLowerCase()}`}
            onClick={() => onFilterChange(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <button className="sort-btn" onClick={onSortToggle} title="Sort by attendance">
        <span className="sort-icon">{sortAsc ? "↑" : "↓"}</span>
        Sort by Attendance
      </button>
    </div>
  );
}
