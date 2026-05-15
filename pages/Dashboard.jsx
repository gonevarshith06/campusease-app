import {
  AlertTriangle,
  Bell,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  MapPin,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import DashboardCard from "../components/DashboardCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";
import { assignmentStatus, toDisplayDate, toDisplayTime } from "../utils/helpers.jsx";

export default function Dashboard() {
  const { dashboard, user } = useApp();

  return (
    <div className="page-stack">
      <section className="dashboard-hero">
        <div>
          <p className="eyebrow">Today is {dashboard.today}</p>
          <h2>Welcome back, {user.name}!</h2>
          <p>
            You have {dashboard.todayClasses.length} classes today,{" "}
            {dashboard.pendingAssignments.length} pending assignments, and an
            attendance average of {dashboard.averageAttendance}%.
          </p>
        </div>
        <div className="hero-art">
          <span>CE</span>
        </div>
      </section>

      <section className="metrics-grid">
        <DashboardCard
          icon={CalendarDays}
          label="Today's Classes"
          value={dashboard.todayClasses.length}
        />
        <DashboardCard
          icon={ClipboardList}
          label="Pending Assignments"
          value={dashboard.pendingAssignments.length}
          tone={dashboard.pendingAssignments.length ? "warning" : "success"}
        />
        <DashboardCard
          icon={CalendarCheck}
          label="Attendance"
          value={`${dashboard.averageAttendance}%`}
          tone={dashboard.averageAttendance >= 75 ? "success" : "danger"}
        />
        <DashboardCard
          icon={Bell}
          label="Pinned Notices"
          value={dashboard.pinnedNotices.length}
        />
      </section>

      <section className="content-grid two">
        <div className="panel">
          <SectionHeader
            eyebrow="Schedule"
            title="Today's Classes"
            action={
              <Link className="small-link" to="/timetable">
                View timetable
              </Link>
            }
          />
          <div className="compact-list">
            {dashboard.todayClasses.length ? (
              dashboard.todayClasses.map((item) => (
                <article className="compact-item" key={item.id}>
                  <span>{toDisplayTime(item.time)}</span>
                  <div>
                    <strong>{item.subject}</strong>
                    <small>
                      {item.room} - {item.faculty}
                    </small>
                  </div>
                </article>
              ))
            ) : (
              <EmptyState title="No classes today" message="Enjoy a lighter day." />
            )}
          </div>
        </div>

        <div className="panel">
          <SectionHeader
            eyebrow="Deadlines"
            title="Assignment Alerts"
            action={
              <Link className="small-link" to="/assignments">
                Open tracker
              </Link>
            }
          />
          <div className="compact-list">
            {dashboard.urgentAssignments.length ? (
              dashboard.urgentAssignments.map((assignment) => {
                const status = assignmentStatus(assignment);
                return (
                  <article className={`compact-item ${status.kind}`} key={assignment.id}>
                    <AlertTriangle size={18} />
                    <div>
                      <strong>{assignment.title}</strong>
                      <small>
                        {assignment.subject} - {status.label} -{" "}
                        {toDisplayDate(assignment.dueDate)}
                      </small>
                    </div>
                  </article>
                );
              })
            ) : (
              <EmptyState title="No urgent deadlines" message="Pending work is under control." />
            )}
          </div>
        </div>
      </section>

      <section className="content-grid three">
        <div className="panel">
          <SectionHeader eyebrow="Attendance" title="Danger Alerts" />
          <div className="compact-list">
            {dashboard.lowAttendance.length ? (
              dashboard.lowAttendance.map((subject) => (
                <article className="compact-item danger" key={subject.id}>
                  <AlertTriangle size={18} />
                  <div>
                    <strong>{subject.subject}</strong>
                    <small>
                      {subject.attendedClasses}/{subject.totalClasses} classes attended
                    </small>
                  </div>
                </article>
              ))
            ) : (
              <EmptyState title="All subjects safe" message="Every subject is above 75%." />
            )}
          </div>
        </div>

        <div className="panel">
          <SectionHeader eyebrow="Events" title="Upcoming" />
          <div className="compact-list">
            {dashboard.upcomingEvents.map((event) => (
              <Link className="compact-item link-item" to={`/events/${event.id}`} key={event.id}>
                <MapPin size={18} />
                <div>
                  <strong>{event.title}</strong>
                  <small>
                    {toDisplayDate(event.date)} - {event.location}
                  </small>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="panel">
          <SectionHeader eyebrow="Notices" title="Pinned" />
          <div className="compact-list">
            {dashboard.pinnedNotices.length ? (
              dashboard.pinnedNotices.map((notice) => (
                <Link className="compact-item link-item" to={`/notices/${notice.id}`} key={notice.id}>
                  <Bell size={18} />
                  <div>
                    <strong>{notice.title}</strong>
                    <small>{notice.category}</small>
                  </div>
                </Link>
              ))
            ) : (
              <EmptyState title="No pinned notices" message="Pin important notices to see them here." />
            )}
          </div>
        </div>
      </section>

      <section className="quick-actions">
        <Link to="/timetable">
          <Plus size={18} />
          Add Class
        </Link>
        <Link to="/assignments">
          <Plus size={18} />
          Add Assignment
        </Link>
        <Link to="/lost-found">
          <Plus size={18} />
          Report Item
        </Link>
        <Link to="/reminders">
          <Plus size={18} />
          Add Reminder
        </Link>
      </section>
    </div>
  );
}
