import {
  Bell,
  BookOpenCheck,
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  MapPin,
  Search,
  UserRound,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/timetable", label: "Timetable", icon: CalendarDays },
  { to: "/attendance", label: "Attendance", icon: CalendarCheck },
  { to: "/assignments", label: "Assignments", icon: ClipboardList },
  { to: "/events", label: "Events", icon: BookOpenCheck },
  { to: "/notices", label: "Notices", icon: Bell },
  { to: "/lost-found", label: "Lost Found", icon: Search },
  { to: "/reminders", label: "Reminders", icon: MapPin },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">CE</div>
        <div>
          <strong>CampusEase</strong>
          <span>Student life hub</span>
        </div>
      </div>
      <nav className="nav-list" aria-label="Primary navigation">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} className="nav-link" to={to}>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
