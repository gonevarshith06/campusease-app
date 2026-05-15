import { Edit3, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";
import { daysOfWeek, getTodayName, toDisplayTime } from "../utils/helpers.jsx";

const emptyForm = {
  day: "Monday",
  subject: "",
  faculty: "",
  time: "09:00",
  room: "",
};

export default function Timetable() {
  const {
    addTimetableClass,
    deleteTimetableClass,
    timetable,
    updateTimetableClass,
  } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [todayOnly, setTodayOnly] = useState(false);
  const today = getTodayName();

  const groupedClasses = useMemo(() => {
    const visible = todayOnly
      ? timetable.filter((item) => item.day === today)
      : timetable;
    return daysOfWeek.map((day) => ({
      day,
      classes: visible
        .filter((item) => item.day === day)
        .sort((a, b) => a.time.localeCompare(b.time)),
    })).filter((group) => !todayOnly || group.classes.length);
  }, [timetable, today, todayOnly]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.subject.trim() || !form.faculty.trim() || !form.room.trim()) return;

    if (editingId) {
      updateTimetableClass(editingId, form);
    } else {
      addTimetableClass(form);
    }
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleEdit(item) {
    setForm({
      day: item.day,
      subject: item.subject,
      faculty: item.faculty,
      time: item.time,
      room: item.room,
    });
    setEditingId(item.id);
  }

  return (
    <div className="page-stack">
      <SectionHeader
        eyebrow="Weekly planner"
        title="Timetable Management"
        action={
          <button
            className="secondary-button"
            type="button"
            onClick={() => setTodayOnly((value) => !value)}
          >
            {todayOnly ? "Show Week" : "Today View"}
          </button>
        }
      />
      <section className="split-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit Class" : "Add Class"}</h2>
          <label>
            Day
            <select
              value={form.day}
              onChange={(event) => setForm({ ...form, day: event.target.value })}
            >
              {daysOfWeek.map((day) => (
                <option key={day}>{day}</option>
              ))}
            </select>
          </label>
          <label>
            Subject
            <input
              value={form.subject}
              onChange={(event) => setForm({ ...form, subject: event.target.value })}
              placeholder="ReactJS"
            />
          </label>
          <label>
            Faculty
            <input
              value={form.faculty}
              onChange={(event) => setForm({ ...form, faculty: event.target.value })}
              placeholder="Ravi Sir"
            />
          </label>
          <label>
            Class Time
            <input
              type="time"
              value={form.time}
              onChange={(event) => setForm({ ...form, time: event.target.value })}
            />
          </label>
          <label>
            Room
            <input
              value={form.room}
              onChange={(event) => setForm({ ...form, room: event.target.value })}
              placeholder="Lab 1"
            />
          </label>
          <button className="primary-button" type="submit">
            {editingId ? "Save Changes" : "Add Class"}
          </button>
        </form>

        <div className="panel wide-panel">
          <div className="timetable-grid">
            {groupedClasses.map((group) => (
              <article
                className={`day-column ${group.day === today ? "current-day" : ""}`}
                key={group.day}
              >
                <h3>{group.day}</h3>
                {group.classes.length ? (
                  group.classes.map((item) => (
                    <div className="class-row" key={item.id}>
                      <span>{toDisplayTime(item.time)}</span>
                      <div>
                        <strong>{item.subject}</strong>
                        <small>
                          {item.room} - {item.faculty}
                        </small>
                      </div>
                      <button
                        className="icon-button"
                        type="button"
                        aria-label={`Edit ${item.subject}`}
                        title="Edit class"
                        onClick={() => handleEdit(item)}
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        className="icon-button danger-button"
                        type="button"
                        aria-label={`Delete ${item.subject}`}
                        title="Delete class"
                        onClick={() => deleteTimetableClass(item.id)}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))
                ) : (
                  <EmptyState title="No classes" message="Add one using the form." />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
