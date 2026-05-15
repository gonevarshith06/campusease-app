import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import EventCard from "../components/EventCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Events() {
  const { events, savedEventIds, toggleSavedEvent } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const timer = window.setTimeout(() => setStatus("success"), 350);
    return () => window.clearTimeout(timer);
  }, []);

  const visibleEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesQuery = `${event.title} ${event.location} ${event.type}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const matchesFilter = filter === "All" || event.status === filter;
      return matchesQuery && matchesFilter;
    });
  }, [events, filter, query]);

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Campus activities" title="Events" />
      <div className="toolbar">
        <label className="search-box">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search events"
          />
        </label>
        <div className="segmented-control">
          {["All", "Upcoming", "Completed"].map((item) => (
            <button
              className={filter === item ? "active" : ""}
              key={item}
              type="button"
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      {status === "loading" ? (
        <div className="loading-panel">Loading events...</div>
      ) : visibleEvents.length ? (
        <div className="event-grid">
          {visibleEvents.map((event) => (
            <EventCard
              event={event}
              isSaved={savedEventIds.includes(event.id)}
              key={event.id}
              onToggle={() => toggleSavedEvent(event.id)}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No events found" message="Try a different search or status." />
      )}
    </div>
  );
}
