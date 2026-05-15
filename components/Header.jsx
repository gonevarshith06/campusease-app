import { LogOut, Moon, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Header() {
  const { logout, setTheme, theme, user } = useApp();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Student workspace</p>
        <h1>CampusEase</h1>
      </div>
      <div className="topbar-actions">
        <span className="student-pill">{user?.name}</span>
        <button
          className="icon-button"
          type="button"
          aria-label="Toggle theme"
          title="Toggle theme"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        <button
          className="icon-button"
          type="button"
          aria-label="Logout"
          title="Logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}
