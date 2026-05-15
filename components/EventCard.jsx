import { Bookmark, BookmarkCheck, Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { toDisplayDate } from "../utils/helpers.jsx";

export default function EventCard({ event, isSaved, onToggle }) {
  return (
    <article className="event-card">
      <img src={event.image} alt="" />
      <div className="event-card-body">
        <div className="card-title-row">
          <div>
            <span className="type-chip">{event.type}</span>
            <h3>{event.title}</h3>
          </div>
          <span className={`status-badge ${event.status.toLowerCase()}`}>
            {event.status}
          </span>
        </div>
        <p className="icon-line">
          <Calendar size={16} />
          {toDisplayDate(event.date)}
        </p>
        <p className="icon-line">
          <MapPin size={16} />
          {event.location}
        </p>
        <div className="card-actions">
          <button type="button" className="ghost-button" onClick={onToggle}>
            {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
            {isSaved ? "Interested" : "Interest"}
          </button>
          <Link className="ghost-button" to={`/events/${event.id}`}>
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
