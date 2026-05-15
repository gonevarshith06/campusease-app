import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { eventsData } from "../data/eventsData.jsx";
import { noticesData } from "../data/noticesData.jsx";
import {
  assignmentStatus,
  attendanceStatus,
  getTodayName,
  isSameDate,
  nextId,
} from "../utils/helpers.jsx";

const AppContext = createContext(null);

const studentProfile = {
  name: "Hansika",
  username: "hansika",
  course: "B.Tech Computer Science",
  year: "2nd Year",
  rollNo: "CE2026-014",
  email: "hansika@campusease.edu",
};

const initialTimetable = [
  {
    id: "t1",
    day: "Monday",
    subject: "ReactJS",
    time: "09:00",
    room: "Lab 1",
    faculty: "Ravi Sir",
  },
  {
    id: "t2",
    day: "Monday",
    subject: "DBMS",
    time: "10:00",
    room: "B-204",
    faculty: "Meera Ma'am",
  },
  {
    id: "t3",
    day: "Monday",
    subject: "Physics",
    time: "11:30",
    room: "Science Hall",
    faculty: "Kumar Sir",
  },
  {
    id: "t4",
    day: "Tuesday",
    subject: "Chemistry",
    time: "09:00",
    room: "C-101",
    faculty: "Anita Ma'am",
  },
  {
    id: "t5",
    day: "Tuesday",
    subject: "Mathematics",
    time: "10:30",
    room: "A-302",
    faculty: "Joseph Sir",
  },
  {
    id: "t6",
    day: "Thursday",
    subject: "JavaScript",
    time: "12:00",
    room: "Lab 2",
    faculty: "Ravi Sir",
  },
];

const initialAttendance = [
  { id: "at1", subject: "ReactJS", totalClasses: 20, attendedClasses: 16 },
  { id: "at2", subject: "DBMS", totalClasses: 18, attendedClasses: 11 },
  { id: "at3", subject: "Mathematics", totalClasses: 22, attendedClasses: 17 },
];

const initialAssignments = [
  {
    id: "a1",
    title: "React Router Assignment",
    subject: "ReactJS",
    dueDate: "2026-05-20",
    priority: "High",
    isCompleted: false,
  },
  {
    id: "a2",
    title: "ER Diagram Worksheet",
    subject: "DBMS",
    dueDate: "2026-05-17",
    priority: "Medium",
    isCompleted: false,
  },
  {
    id: "a3",
    title: "Physics Lab Record",
    subject: "Physics",
    dueDate: "2026-05-10",
    priority: "Low",
    isCompleted: true,
  },
];

const initialLostFound = [
  {
    id: "lf1",
    itemName: "Black Water Bottle",
    type: "Lost",
    location: "C Block Lab",
    date: "2026-05-14",
    contact: "9876543210",
    description: "Black Milton bottle lost near the lab benches.",
    status: "Pending",
  },
  {
    id: "lf2",
    itemName: "Blue ID Card",
    type: "Found",
    location: "Library",
    date: "2026-05-13",
    contact: "library desk",
    description: "Student ID card found near the second floor reading area.",
    status: "Returned",
  },
];

const initialReminders = [
  {
    id: "r1",
    title: "Submit Chemistry Record",
    date: "2026-05-16",
    time: "09:00",
    category: "Assignment",
    priority: "High",
    isCompleted: false,
  },
  {
    id: "r2",
    title: "Pay hostel fee",
    date: "2026-05-18",
    time: "16:00",
    category: "Fees",
    priority: "Medium",
    isCompleted: false,
  },
];

function getStoredValue(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function useStoredState(key, fallback) {
  const [value, setValue] = useState(() => getStoredValue(key, fallback));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("campusease_token");
    return token ? getStoredValue("campusease_user", studentProfile) : null;
  });
  const [theme, setTheme] = useStoredState("campusease_theme", "light");
  const [timetable, setTimetable] = useStoredState(
    "campusease_timetable",
    initialTimetable
  );
  const [attendance, setAttendance] = useStoredState(
    "campusease_attendance",
    initialAttendance
  );
  const [assignments, setAssignments] = useStoredState(
    "campusease_assignments",
    initialAssignments
  );
  const [savedEventIds, setSavedEventIds] = useStoredState(
    "campusease_saved_events",
    ["1"]
  );
  const [pinnedNoticeIds, setPinnedNoticeIds] = useStoredState(
    "campusease_pinned_notices",
    ["n1"]
  );
  const [readNoticeIds, setReadNoticeIds] = useStoredState(
    "campusease_read_notices",
    []
  );
  const [lostFoundItems, setLostFoundItems] = useStoredState(
    "campusease_lost_found",
    initialLostFound
  );
  const [reminders, setReminders] = useStoredState(
    "campusease_reminders",
    initialReminders
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function login(username, password) {
    if (username.trim().toLowerCase() === "hansika" && password === "campus123") {
      localStorage.setItem("campusease_token", "campus_token");
      localStorage.setItem("campusease_user", JSON.stringify(studentProfile));
      setUser(studentProfile);
      return { ok: true };
    }
    return { ok: false, message: "Use username hansika and password campus123." };
  }

  function logout() {
    localStorage.removeItem("campusease_token");
    localStorage.removeItem("campusease_user");
    setUser(null);
  }

  function addTimetableClass(payload) {
    setTimetable((classes) => [{ id: nextId("t"), ...payload }, ...classes]);
  }

  function updateTimetableClass(id, payload) {
    setTimetable((classes) =>
      classes.map((item) => (item.id === id ? { ...item, ...payload } : item))
    );
  }

  function deleteTimetableClass(id) {
    setTimetable((classes) => classes.filter((item) => item.id !== id));
  }

  function addAttendanceSubject(payload) {
    setAttendance((subjects) => [{ id: nextId("at"), ...payload }, ...subjects]);
  }

  function updateAttendanceSubject(id, patch) {
    setAttendance((subjects) =>
      subjects.map((subject) =>
        subject.id === id
          ? {
              ...subject,
              ...patch,
              totalClasses: Math.max(0, Number(patch.totalClasses ?? subject.totalClasses)),
              attendedClasses: Math.max(
                0,
                Number(patch.attendedClasses ?? subject.attendedClasses)
              ),
            }
          : subject
      )
    );
  }

  function deleteAttendanceSubject(id) {
    setAttendance((subjects) => subjects.filter((subject) => subject.id !== id));
  }

  function addAssignment(payload) {
    setAssignments((items) => [
      { id: nextId("a"), isCompleted: false, ...payload },
      ...items,
    ]);
  }

  function toggleAssignment(id) {
    setAssignments((items) =>
      items.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  }

  function deleteAssignment(id) {
    setAssignments((items) => items.filter((item) => item.id !== id));
  }

  function toggleSavedEvent(id) {
    setSavedEventIds((ids) =>
      ids.includes(id) ? ids.filter((eventId) => eventId !== id) : [...ids, id]
    );
  }

  function togglePinnedNotice(id) {
    setPinnedNoticeIds((ids) =>
      ids.includes(id)
        ? ids.filter((noticeId) => noticeId !== id)
        : [id, ...ids]
    );
  }

  function markNoticeRead(id) {
    setReadNoticeIds((ids) => (ids.includes(id) ? ids : [...ids, id]));
  }

  function addLostFoundItem(payload) {
    setLostFoundItems((items) => [
      { id: nextId("lf"), status: "Pending", ...payload },
      ...items,
    ]);
  }

  function updateLostFoundStatus(id, status) {
    setLostFoundItems((items) =>
      items.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  function deleteLostFoundItem(id) {
    setLostFoundItems((items) => items.filter((item) => item.id !== id));
  }

  function addReminder(payload) {
    setReminders((items) => [
      { id: nextId("r"), isCompleted: false, ...payload },
      ...items,
    ]);
  }

  function toggleReminder(id) {
    setReminders((items) =>
      items.map((item) =>
        item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
      )
    );
  }

  function deleteReminder(id) {
    setReminders((items) => items.filter((item) => item.id !== id));
  }

  const dashboard = useMemo(() => {
    const today = getTodayName();
    const todayClasses = timetable
      .filter((item) => item.day === today)
      .sort((a, b) => a.time.localeCompare(b.time));
    const pendingAssignments = assignments.filter((item) => !item.isCompleted);
    const lowAttendance = attendance.filter(
      (subject) => attendanceStatus(subject).percentage < 75
    );
    const averageAttendance =
      attendance.length === 0
        ? 0
        : Math.round(
            attendance.reduce(
              (total, subject) => total + attendanceStatus(subject).percentage,
              0
            ) / attendance.length
          );
    const upcomingEvents = eventsData
      .filter((event) => new Date(event.date) >= new Date("2026-05-14"))
      .slice(0, 3);
    const pinnedNotices = noticesData.filter((notice) =>
      pinnedNoticeIds.includes(notice.id)
    );
    const lostFoundAlerts = lostFoundItems.filter(
      (item) => item.status !== "Returned"
    );
    const todayReminders = reminders.filter(
      (item) => isSameDate(item.date, new Date()) && !item.isCompleted
    );
    const urgentAssignments = pendingAssignments.filter((item) => {
      const status = assignmentStatus(item);
      return status.kind === "overdue" || status.kind === "soon";
    });

    return {
      today,
      todayClasses,
      pendingAssignments,
      lowAttendance,
      averageAttendance,
      upcomingEvents,
      pinnedNotices,
      lostFoundAlerts,
      todayReminders,
      urgentAssignments,
    };
  }, [assignments, attendance, lostFoundItems, pinnedNoticeIds, reminders, timetable]);

  const value = {
    addAssignment,
    addAttendanceSubject,
    addLostFoundItem,
    addReminder,
    addTimetableClass,
    assignments,
    attendance,
    dashboard,
    deleteAssignment,
    deleteAttendanceSubject,
    deleteLostFoundItem,
    deleteReminder,
    deleteTimetableClass,
    events: eventsData,
    login,
    logout,
    lostFoundItems,
    markNoticeRead,
    notices: noticesData,
    pinnedNoticeIds,
    readNoticeIds,
    reminders,
    savedEventIds,
    setTheme,
    theme,
    timetable,
    toggleAssignment,
    togglePinnedNotice,
    toggleReminder,
    toggleSavedEvent,
    updateAttendanceSubject,
    updateLostFoundStatus,
    updateTimetableClass,
    user,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return context;
}
