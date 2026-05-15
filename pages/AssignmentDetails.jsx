import { CheckCircle2, ChevronLeft, Trash2 } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { assignmentStatus, toDisplayDate } from "../utils/helpers.jsx";

export default function AssignmentDetails() {
  const { assignments, deleteAssignment, toggleAssignment } = useApp();
  const { id } = useParams();
  const assignment = assignments.find((item) => item.id === id);

  if (!assignment) {
    return <Navigate to="/assignments" replace />;
  }

  const status = assignmentStatus(assignment);

  return (
    <div className="page-stack">
      <Link className="small-link inline-link" to="/assignments">
        <ChevronLeft size={16} />
        Assignments
      </Link>
      <section className={`detail-panel ${status.kind}`}>
        <span className={`status-badge ${status.kind}`}>{status.label}</span>
        <h2>{assignment.title}</h2>
        <p className="detail-lede">
          {assignment.subject} assignment due on {toDisplayDate(assignment.dueDate)}.
        </p>
        <div className="detail-grid">
          <div>
            <span>Subject</span>
            <strong>{assignment.subject}</strong>
          </div>
          <div>
            <span>Priority</span>
            <strong>{assignment.priority}</strong>
          </div>
          <div>
            <span>Status</span>
            <strong>{assignment.isCompleted ? "Completed" : "Pending"}</strong>
          </div>
        </div>
        <div className="card-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => toggleAssignment(assignment.id)}
          >
            <CheckCircle2 size={16} />
            {assignment.isCompleted ? "Mark Pending" : "Mark Completed"}
          </button>
          <button
            type="button"
            className="secondary-button danger-text"
            onClick={() => deleteAssignment(assignment.id)}
          >
            <Trash2 size={16} />
            Delete
          </button>
        </div>
      </section>
    </div>
  );
}
