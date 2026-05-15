export const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const noticeCategories = [
  "All",
  "Exam",
  "Holiday",
  "Placement",
  "Workshop",
  "Fee",
  "General",
];

export const reminderCategories = [
  "Study",
  "Assignment",
  "Exam",
  "Personal",
  "Event",
  "Fees",
];

export function nextId(prefix) {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

export function getTodayName() {
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(new Date());
}

export function toDisplayDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

export function toDisplayTime(time) {
  if (!time) return "";
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes);
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function attendanceStatus(subject) {
  const total = Number(subject.totalClasses) || 0;
  const attended = Number(subject.attendedClasses) || 0;
  const percentage = total === 0 ? 0 : Math.round((attended / total) * 100);

  if (percentage >= 75) {
    return { percentage, label: "Safe", tone: "success" };
  }
  if (percentage >= 65) {
    return { percentage, label: "Be Careful", tone: "warning" };
  }
  return { percentage, label: "Danger Zone", tone: "danger" };
}

export function assignmentStatus(assignment) {
  if (assignment.isCompleted) {
    return { label: "Completed", kind: "done" };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${assignment.dueDate}T00:00:00`);
  const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: "Assignment overdue", kind: "overdue" };
  }
  if (diffDays <= 2) {
    return { label: "Deadline is coming soon", kind: "soon" };
  }
  return { label: "Pending", kind: "pending" };
}

export function isSameDate(dateValue, dateObject) {
  const target = new Date(`${dateValue}T00:00:00`);
  return target.toDateString() === dateObject.toDateString();
}

export function sortByDate(items, key = "date") {
  return [...items].sort((a, b) => new Date(a[key]) - new Date(b[key]));
}
