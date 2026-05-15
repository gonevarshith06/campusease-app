import { CheckCircle2, Circle, ExternalLink, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { assignmentStatus, toDisplayDate } from "../utils/helpers.jsx";

export default function AssignmentCard({ assignment, onDelete, onToggle }) {
  const status = assignmentStatus(assignment);

  return (
    <article className={`data-card assignment-card ${status.kind}`}>
      <div className="card-title-row">
        <div>
          <h3>{assignment.title}</h3>
          <p>
            {assignment.subject} - Due {toDisplayDate(assignment.dueDate)}
          </p>
        </div>
        <span className={`priority-badge ${assignment.priority.toLowerCase()}`}>
          {assignment.priority}
        </span>
      </div>
      <span className={`status-badge ${status.kind}`}>{status.label}</span>
      <div className="card-actions">
        <button type="button" className="ghost-button" onClick={onToggle}>
          {assignment.isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          {assignment.isCompleted ? "Completed" : "Mark done"}
        </button>
        <Link className="ghost-button" to={`/assignments/${assignment.id}`}>
          <ExternalLink size={16} />
          Details
        </Link>
        <button
          type="button"
          className="icon-button danger-button"
          aria-label={`Delete ${assignment.title}`}
          title="Delete assignment"
          onClick={onDelete}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
