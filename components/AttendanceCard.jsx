import { AlertTriangle, Minus, Plus, Trash2 } from "lucide-react";
import { attendanceStatus } from "../utils/helpers.jsx";

export default function AttendanceCard({
  subject,
  onDelete,
  onMarkAttended,
  onMarkMissed,
}) {
  const status = attendanceStatus(subject);

  return (
    <article className={`data-card attendance-card ${status.tone}`}>
      <div className="card-title-row">
        <div>
          <h3>{subject.subject}</h3>
          <p>
            {subject.attendedClasses} of {subject.totalClasses} classes attended
          </p>
        </div>
        <span className={`status-badge ${status.tone}`}>{status.label}</span>
      </div>
      <div className="progress-shell" aria-label={`${subject.subject} attendance`}>
        <span style={{ width: `${Math.min(status.percentage, 100)}%` }} />
      </div>
      <div className="attendance-value">{status.percentage}%</div>
      {status.percentage < 75 ? (
        <p className="warning-line">
          <AlertTriangle size={16} />
          Your attendance is low in {subject.subject}. Attend the next few classes
          to reach safe zone.
        </p>
      ) : null}
      <div className="card-actions">
        <button type="button" className="ghost-button" onClick={onMarkAttended}>
          <Plus size={16} />
          Attended
        </button>
        <button type="button" className="ghost-button" onClick={onMarkMissed}>
          <Minus size={16} />
          Missed
        </button>
        <button
          type="button"
          className="icon-button danger-button"
          aria-label={`Delete ${subject.subject}`}
          title="Delete subject"
          onClick={onDelete}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
