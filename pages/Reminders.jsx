import { CheckCircle2, Circle, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";
import { reminderCategories, toDisplayDate, toDisplayTime } from "../utils/helpers.jsx";

const emptyForm = {
  title: "",
  date: "2026-05-16",
  time: "09:00",
  category: "Assignment",
  priority: "High",
};

export default function Reminders() {
  const { addReminder, deleteReminder, reminders, toggleReminder } = useApp();
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState("active");

  const visibleReminders = useMemo(() => {
    if (filter === "completed") {
      return reminders.filter((item) => item.isCompleted);
    }
    if (filter === "active") {
      return reminders.filter((item) => !item.isCompleted);
    }
    return reminders;
  }, [filter, reminders]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.date || !form.time) return;
    addReminder(form);
    setForm(emptyForm);
  }

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Personal tasks" title="Reminders" />
      <section className="split-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <h2>Add Reminder</h2>
          <label>
            Title
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="Submit Chemistry Record"
            />
          </label>
          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(event) => setForm({ ...form, date: event.target.value })}
            />
          </label>
          <label>
            Time
            <input
              type="time"
              value={form.time}
              onChange={(event) => setForm({ ...form, time: event.target.value })}
            />
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(event) => setForm({ ...form, category: event.target.value })}
            >
              {reminderCategories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Priority
            <select
              value={form.priority}
              onChange={(event) => setForm({ ...form, priority: event.target.value })}
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </label>
          <button className="primary-button" type="submit">
            Add Reminder
          </button>
        </form>

        <div className="panel wide-panel">
          <div className="segmented-control">
            {["active", "completed", "all"].map((item) => (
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
          <div className="card-grid slim">
            {visibleReminders.length ? (
              visibleReminders.map((reminder) => (
                <article
                  className={`data-card reminder-card ${reminder.priority.toLowerCase()}`}
                  key={reminder.id}
                >
                  <div className="card-title-row">
                    <div>
                      <span className="type-chip">{reminder.category}</span>
                      <h3>{reminder.title}</h3>
                      <p>
                        {toDisplayDate(reminder.date)} - {toDisplayTime(reminder.time)}
                      </p>
                    </div>
                    <span className={`priority-badge ${reminder.priority.toLowerCase()}`}>
                      {reminder.priority}
                    </span>
                  </div>
                  <div className="card-actions">
                    <button
                      className="ghost-button"
                      type="button"
                      onClick={() => toggleReminder(reminder.id)}
                    >
                      {reminder.isCompleted ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        <Circle size={16} />
                      )}
                      {reminder.isCompleted ? "Completed" : "Mark done"}
                    </button>
                    <button
                      className="icon-button danger-button"
                      type="button"
                      aria-label={`Delete ${reminder.title}`}
                      title="Delete reminder"
                      onClick={() => deleteReminder(reminder.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </article>
              ))
            ) : (
              <EmptyState title="No reminders" message="This reminder filter is empty." />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
