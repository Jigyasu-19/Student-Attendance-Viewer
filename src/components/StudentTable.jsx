import { getBadgeClass, getAttendanceClass, getStatus } from "../utils/attendanceUtils";

export default function StudentTable({ students, selectedStudent, onSelect }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">🔍</span>
        <p>No students match the current filters.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Username</th>
            <th>Attendance %</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => {
            const isSelected = selectedStudent?.id === student.id;
            return (
              <tr
                key={student.id}
                className={`student-row ${isSelected ? "row-selected" : ""} ${
                  student.attendance < 75 ? "row-low" : "row-good"
                }`}
                onClick={() => onSelect(student)}
              >
                <td className="row-index">{index + 1}</td>
                <td className="student-name">{student.name}</td>
                <td className="student-username">@{student.username}</td>
                <td>
                  <div className="attendance-bar-cell">
                    <span className={`attendance-pct ${getAttendanceClass(student.attendance)}`}>
                      {student.attendance}%
                    </span>
                    <div className="mini-bar">
                      <div
                        className={`mini-fill ${student.attendance >= 75 ? "fill-good" : "fill-bad"}`}
                        style={{ width: `${student.attendance}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge ${getBadgeClass(student.attendance)}`}>
                    {getStatus(student.attendance)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
