import { getBadgeClass, getStatus } from "../utils/attendanceUtils";

export default function StudentCard({ student, onClose }) {
  if (!student) return null;

  const isPresent = student.attendance >= 75;

  return (
    <div className={`student-card ${isPresent ? "card-present" : "card-absent"}`}>
      <div className="card-header">
        <div className="card-avatar">
          {student.name.charAt(0).toUpperCase()}
        </div>
        <div className="card-title">
          <h2 className="card-name">{student.name}</h2>
          <span className="card-username">@{student.username}</span>
        </div>
        <button className="card-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      <div className="card-badge-row">
        <span className={`badge badge-lg ${getBadgeClass(student.attendance)}`}>
          {getStatus(student.attendance)}
        </span>
        <span className="card-pct">{student.attendance}% attendance</span>
      </div>

      <div className="card-progress-wrapper">
        <div className="card-progress-bg">
          <div
            className={`card-progress-fill ${isPresent ? "fill-good" : "fill-bad"}`}
            style={{ width: `${student.attendance}%` }}
          />
        </div>
        <div className="card-progress-labels">
          <span>0%</span>
          <span className="threshold-label">75%</span>
          <span>100%</span>
        </div>
      </div>

      <div className="card-details">
        <div className="detail-item">
          <span className="detail-icon">📧</span>
          <div>
            <p className="detail-label">Email</p>
            <p className="detail-value">{student.email}</p>
          </div>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🏙️</span>
          <div>
            <p className="detail-label">City</p>
            <p className="detail-value">{student.city}</p>
          </div>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🏢</span>
          <div>
            <p className="detail-label">Company</p>
            <p className="detail-value">{student.company}</p>
          </div>
        </div>
        <div className="detail-item">
          <span className="detail-icon">📞</span>
          <div>
            <p className="detail-label">Phone</p>
            <p className="detail-value">{student.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
