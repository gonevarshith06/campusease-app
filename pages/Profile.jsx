import { Bell, BookmarkCheck, LogOut, Mail, UserRound } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import EmptyState from "../components/EmptyState.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";
import { toDisplayDate } from "../utils/helpers.jsx";

export default function Profile() {
  const {
    events,
    logout,
    notices,
    pinnedNoticeIds,
    savedEventIds,
    user,
  } = useApp();
  const navigate = useNavigate();
  const savedEvents = events.filter((event) => savedEventIds.includes(event.id));
  const pinnedNotices = notices.filter((notice) => pinnedNoticeIds.includes(notice.id));

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Student profile" title="Profile" />
      <section className="profile-hero">
        <div className="avatar">
          <UserRound size={46} />
        </div>
        <div>
          <h2>{user.name}</h2>
          <p>
            {user.course} - {user.year}
          </p>
          <p className="icon-line">
            <Mail size={16} />
            {user.email}
          </p>
        </div>
        <button className="secondary-button" type="button" onClick={handleLogout}>
          <LogOut size={16} />
          Logout
        </button>
      </section>
      <section className="content-grid two">
        <div className="panel">
          <SectionHeader eyebrow="Saved" title="Interested Events" />
          <div className="compact-list">
            {savedEvents.length ? (
              savedEvents.map((event) => (
                <Link className="compact-item link-item" to={`/events/${event.id}`} key={event.id}>
                  <BookmarkCheck size={18} />
                  <div>
                    <strong>{event.title}</strong>
                    <small>
                      {toDisplayDate(event.date)} - {event.location}
                    </small>
                  </div>
                </Link>
              ))
            ) : (
              <EmptyState title="No saved events" message="Mark events as interested to save them." />
            )}
          </div>
        </div>
        <div className="panel">
          <SectionHeader eyebrow="Pinned" title="Important Notices" />
          <div className="compact-list">
            {pinnedNotices.length ? (
              pinnedNotices.map((notice) => (
                <Link className="compact-item link-item" to={`/notices/${notice.id}`} key={notice.id}>
                  <Bell size={18} />
                  <div>
                    <strong>{notice.title}</strong>
                    <small>
                      {notice.category} - {toDisplayDate(notice.date)}
                    </small>
                  </div>
                </Link>
              ))
            ) : (
              <EmptyState title="No pinned notices" message="Pin notices to make them appear here." />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
