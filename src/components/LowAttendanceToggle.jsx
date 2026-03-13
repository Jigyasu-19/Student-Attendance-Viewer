export default function LowAttendanceToggle({ checked, onChange }) {
  return (
    <div className="toggle-row">
      <span className="toggle-label">
        <span className="warning-icon">⚠️</span>
        Show students below 75% attendance
      </span>
      <label className="toggle-switch" htmlFor="lowAttendanceToggle">
        <input
          id="lowAttendanceToggle"
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className="slider"></span>
      </label>
    </div>
  );
}
