import { Bookmark, BookmarkCheck, Calendar, ChevronLeft, MapPin } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import { toDisplayDate } from "../utils/helpers.jsx";

export default function EventDetails() {
  const { events, savedEventIds, toggleSavedEvent } = useApp();
  const { id } = useParams();
  const event = events.find((item) => item.id === id);

  if (!event) {
    return <Navigate to="/events" replace />;
  }

  const isSaved = savedEventIds.includes(event.id);

  return (
    <div className="page-stack">
      <Link className="small-link inline-link" to="/events">
        <ChevronLeft size={16} />
        Events
      </Link>
      <section className="event-detail">
        <img src={event.image} alt="" />
        <div>
          <span className="type-chip">{event.type}</span>
          <h2>{event.title}</h2>
          <p className="detail-lede">{event.description}</p>
          <p className="icon-line">
            <Calendar size={18} />
            {toDisplayDate(event.date)}
          </p>
          <p className="icon-line">
            <MapPin size={18} />
            {event.location}
          </p>
          <button
            className="primary-button fit-button"
            type="button"
            onClick={() => toggleSavedEvent(event.id)}
          >
            {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            {isSaved ? "Interested" : "Register Interest"}
          </button>
        </div>
      </section>
    </div>
  );
}
