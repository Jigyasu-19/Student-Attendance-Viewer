import { useState, useMemo } from "react";
import { useStudents } from "./hooks/useStudents";
import { applyFilters, sortByAttendance } from "./utils/attendanceUtils";
import FilterBar from "./components/FilterBar";
import LowAttendanceToggle from "./components/LowAttendanceToggle";
import StudentTable from "./components/StudentTable";
import StudentCard from "./components/StudentCard";

export default function App() {
  const { students, loading, error } = useStudents();
  const [filter, setFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showLowAttendance, setShowLowAttendance] = useState(false);
  const [sortAsc, setSortAsc] = useState(false);

  const displayedStudents = useMemo(() => {
    const filtered = applyFilters(students, filter, showLowAttendance);
    return sortByAttendance(filtered, sortAsc);
  }, [students, filter, showLowAttendance, sortAsc]);

  function handleFilterChange(newFilter) {
    setFilter(newFilter);
    setSelectedStudent(null);
  }

  function handleSelectStudent(student) {
    setSelectedStudent((prev) => (prev?.id === student.id ? null : student));
  }

  function handleCloseCard() {
    setSelectedStudent(null);
  }

  const stats = {
    total: students.length,
    present: students.filter((s) => s.attendance >= 75).length,
    absent: students.filter((s) => s.attendance < 75).length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="header-brand">
            <span className="brand-icon">🎓</span>
            <div>
              <h1 className="brand-title">Student Attendance Viewer</h1>
              <p className="brand-subtitle">Track & monitor student attendance records</p>
            </div>
          </div>

          {!loading && !error && (
            <div className="stats-row">
              <div className="stat-pill stat-total">
                <span className="stat-num">{stats.total}</span>
                <span className="stat-lbl">Total</span>
              </div>
              <div className="stat-pill stat-present">
                <span className="stat-num">{stats.present}</span>
                <span className="stat-lbl">Present</span>
              </div>
              <div className="stat-pill stat-absent">
                <span className="stat-num">{stats.absent}</span>
                <span className="stat-lbl">Absent</span>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        {loading && (
          <div className="loading-state">
            <div className="spinner" />
            <p>Fetching student data…</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <span className="error-icon">❌</span>
            <p>Failed to load students: {error}</p>
            <p className="error-hint">Check your internet connection and try refreshing.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="content-grid">
            <div className="left-col">
              <FilterBar
                activeFilter={filter}
                onFilterChange={handleFilterChange}
                sortAsc={sortAsc}
                onSortToggle={() => setSortAsc((prev) => !prev)}
              />

              <LowAttendanceToggle
                checked={showLowAttendance}
                onChange={(val) => {
                  setShowLowAttendance(val);
                  setSelectedStudent(null);
                }}
              />

              <p className="result-count">
                Showing <strong>{displayedStudents.length}</strong> of{" "}
                <strong>{students.length}</strong> students
              </p>

              <StudentTable
                students={displayedStudents}
                selectedStudent={selectedStudent}
                onSelect={handleSelectStudent}
              />
            </div>

            <div className={`right-col ${selectedStudent ? "right-col-visible" : ""}`}>
              {selectedStudent ? (
                <StudentCard student={selectedStudent} onClose={handleCloseCard} />
              ) : (
                <div className="select-prompt">
                  <span className="prompt-icon">👆</span>
                  <p>Click any student row to view their details here.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}