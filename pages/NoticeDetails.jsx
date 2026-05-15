import { Check, ChevronLeft, Pin } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { toDisplayDate } from "../utils/helpers.jsx";

export default function NoticeDetails() {
  const {
    markNoticeRead,
    notices,
    pinnedNoticeIds,
    readNoticeIds,
    togglePinnedNotice,
  } = useApp();
  const { id } = useParams();
  const notice = notices.find((item) => item.id === id);

  if (!notice) {
    return <Navigate to="/notices" replace />;
  }

  const isPinned = pinnedNoticeIds.includes(notice.id);
  const isRead = readNoticeIds.includes(notice.id);

  return (
    <div className="page-stack">
      <Link className="small-link inline-link" to="/notices">
        <ChevronLeft size={16} />
        Notices
      </Link>
      <section className="detail-panel">
        <span className="type-chip">{notice.category}</span>
        <h2>{notice.title}</h2>
        <p className="muted-text">{toDisplayDate(notice.date)}</p>
        <p className="detail-lede">{notice.description}</p>
        <div className="card-actions">
          <button
            className="secondary-button"
            type="button"
            onClick={() => togglePinnedNotice(notice.id)}
          >
            <Pin size={16} />
            {isPinned ? "Pinned" : "Pin Notice"}
          </button>
          <button
            className="secondary-button"
            type="button"
            onClick={() => markNoticeRead(notice.id)}
          >
            <Check size={16} />
            {isRead ? "Read" : "Mark Read"}
          </button>
        </div>
      </section>
    </div>
  );
}
