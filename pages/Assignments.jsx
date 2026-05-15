import { useMemo, useState } from "react";
import AssignmentCard from "../components/AssignmentCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";

const emptyForm = {
  title: "",
  subject: "",
  dueDate: "2026-05-20",
  priority: "High",
};

export default function Assignments() {
  const { addAssignment, assignments, deleteAssignment, toggleAssignment } = useApp();
  const [filter, setFilter] = useState("pending");
  const [form, setForm] = useState(emptyForm);

  const visibleAssignments = useMemo(() => {
    if (filter === "completed") {
      return assignments.filter((item) => item.isCompleted);
    }
    if (filter === "pending") {
      return assignments.filter((item) => !item.isCompleted);
    }
    return assignments;
  }, [assignments, filter]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.title.trim() || !form.subject.trim() || !form.dueDate) return;
    addAssignment(form);
    setForm(emptyForm);
  }

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Deadlines" title="Assignment Tracker" />
      <section className="split-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <h2>Add Assignment</h2>
          <label>
            Assignment Title
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="React Router Assignment"
            />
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
            Due Date
            <input
              type="date"
              value={form.dueDate}
              onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
            />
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
            Add Assignment
          </button>
        </form>

        <div className="panel wide-panel">
          <div className="segmented-control" role="tablist" aria-label="Assignment filter">
            {["pending", "completed", "all"].map((item) => (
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
            {visibleAssignments.length ? (
              visibleAssignments.map((assignment) => (
                <AssignmentCard
                  assignment={assignment}
                  key={assignment.id}
                  onDelete={() => deleteAssignment(assignment.id)}
                  onToggle={() => toggleAssignment(assignment.id)}
                />
              ))
            ) : (
              <EmptyState title="No assignments" message="This filter is empty." />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
