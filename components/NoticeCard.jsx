import { BookOpen, Check, Pin } from "lucide-react";
import { Link } from "react-router-dom";
import { toDisplayDate } from "../utils/helpers.jsx";

export default function NoticeCard({
  notice,
  isPinned,
  isRead,
  onMarkRead,
  onTogglePin,
}) {
  return (
    <article className={`data-card notice-card ${isPinned ? "pinned" : ""}`}>
      <div className="card-title-row">
        <div>
          <span className="type-chip">{notice.category}</span>
          <h3>{notice.title}</h3>
          <p>{toDisplayDate(notice.date)}</p>
        </div>
        <span className={`status-badge ${isRead ? "done" : "pending"}`}>
          {isRead ? "Read" : "New"}
        </span>
      </div>
      <p>{notice.description.slice(0, 112)}...</p>
      <div className="card-actions">
        <button type="button" className="ghost-button" onClick={onTogglePin}>
          <Pin size={16} />
          {isPinned ? "Pinned" : "Pin"}
        </button>
        <button type="button" className="ghost-button" onClick={onMarkRead}>
          <Check size={16} />
          Read
        </button>
        <Link className="ghost-button" to={`/notices/${notice.id}`}>
          <BookOpen size={16} />
          Open
        </Link>
      </div>
    </article>
  );
}
