import { CheckCircle2, Trash2 } from "lucide-react";
import { toDisplayDate } from "../utils/helpers.jsx";

export default function LostFoundCard({ item, onDelete, onStatusChange }) {
  return (
    <article className={`data-card lost-card ${item.status.toLowerCase()}`}>
      <div className="card-title-row">
        <div>
          <span className={`type-chip ${item.type.toLowerCase()}`}>{item.type}</span>
          <h3>{item.itemName}</h3>
          <p>
            {item.location} - {toDisplayDate(item.date)}
          </p>
        </div>
        <span className={`status-badge ${item.status.toLowerCase()}`}>
          {item.status}
        </span>
      </div>
      <p>{item.description}</p>
      <p className="muted-text">Contact: {item.contact}</p>
      <div className="card-actions">
        <select
          aria-label={`Update ${item.itemName} status`}
          value={item.status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option>Pending</option>
          <option>Lost</option>
          <option>Found</option>
          <option>Returned</option>
        </select>
        {item.status === "Returned" ? (
          <span className="success-inline">
            <CheckCircle2 size={16} />
            Returned
          </span>
        ) : null}
        <button
          type="button"
          className="icon-button danger-button"
          aria-label={`Delete ${item.itemName}`}
          title="Delete item"
          onClick={onDelete}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </article>
  );
}
