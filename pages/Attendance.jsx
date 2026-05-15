import { AlertTriangle } from "lucide-react";
import { useState } from "react";
import AttendanceCard from "../components/AttendanceCard.jsx";
import EmptyState from "../components/EmptyState.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import { useApp } from "../context/AppContext.jsx";
import { attendanceStatus } from "../utils/helpers.jsx";

const emptyForm = {
  subject: "",
  totalClasses: 0,
  attendedClasses: 0,
};

export default function Attendance() {
  const {
    addAttendanceSubject,
    attendance,
    deleteAttendanceSubject,
    updateAttendanceSubject,
  } = useApp();
  const [form, setForm] = useState(emptyForm);

  const dangerSubjects = attendance.filter(
    (subject) => attendanceStatus(subject).percentage < 75
  );

  function handleSubmit(event) {
    event.preventDefault();
    const totalClasses = Math.max(0, Number(form.totalClasses));
    const attendedClasses = Math.min(
      totalClasses,
      Math.max(0, Number(form.attendedClasses))
    );

    if (!form.subject.trim() || totalClasses === 0) return;
    addAttendanceSubject({
      subject: form.subject,
      totalClasses,
      attendedClasses,
    });
    setForm(emptyForm);
  }

  return (
    <div className="page-stack">
      <SectionHeader eyebrow="Subject-wise" title="Attendance Tracker" />
      {dangerSubjects.length ? (
        <section className="alert-panel">
          <AlertTriangle size={20} />
          <div>
            <strong>Attendance Danger Alert</strong>
            <p>
              {dangerSubjects.map((subject) => subject.subject).join(", ")} need
              attention before they reach the safe zone.
            </p>
          </div>
        </section>
      ) : null}
      <section className="split-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <h2>Add Subject</h2>
          <label>
            Subject
            <input
              value={form.subject}
              onChange={(event) => setForm({ ...form, subject: event.target.value })}
              placeholder="DBMS"
            />
          </label>
          <label>
            Total Classes
            <input
              min="0"
              type="number"
              value={form.totalClasses}
              onChange={(event) =>
                setForm({ ...form, totalClasses: event.target.value })
              }
            />
          </label>
          <label>
            Attended Classes
            <input
              min="0"
              type="number"
              value={form.attendedClasses}
              onChange={(event) =>
                setForm({ ...form, attendedClasses: event.target.value })
              }
            />
          </label>
          <button className="primary-button" type="submit">
            Add Subject
          </button>
        </form>

        <div className="card-grid">
          {attendance.length ? (
            attendance.map((subject) => (
              <AttendanceCard
                key={subject.id}
                subject={subject}
                onDelete={() => deleteAttendanceSubject(subject.id)}
                onMarkAttended={() =>
                  updateAttendanceSubject(subject.id, {
                    totalClasses: Number(subject.totalClasses) + 1,
                    attendedClasses: Number(subject.attendedClasses) + 1,
                  })
                }
                onMarkMissed={() =>
                  updateAttendanceSubject(subject.id, {
                    totalClasses: Number(subject.totalClasses) + 1,
                  })
                }
              />
            ))
          ) : (
            <EmptyState title="No subjects" message="Add attendance details to start tracking." />
          )}
        </div>
      </section>
    </div>
  );
}
