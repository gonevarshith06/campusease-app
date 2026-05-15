import { LockKeyhole, UserRound } from "lucide-react";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export default function Login() {
  const { login, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ username: "hansika", password: "" });
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const result = login(form.username, form.password);
    if (result.ok) {
      navigate(location.state?.from || "/dashboard", { replace: true });
      return;
    }
    setError(result.message);
  }

  return (
    <main className="login-page">
      <section className="login-visual" aria-label="Campus dashboard preview">
        <div className="login-copy">
          <span>CampusEase</span>
          <h1>Smart Student Life Management App</h1>
          <p>Classes, attendance, assignments, notices, events, and lost items in one student workspace.</p>
        </div>
      </section>
      <section className="login-panel">
        <form className="auth-card" onSubmit={handleSubmit}>
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>Log in</h2>
          </div>
          <label>
            Username
            <span className="input-icon">
              <UserRound size={18} />
              <input
                value={form.username}
                onChange={(event) =>
                  setForm((current) => ({ ...current, username: event.target.value }))
                }
                placeholder="hansika"
              />
            </span>
          </label>
          <label>
            Password
            <span className="input-icon">
              <LockKeyhole size={18} />
              <input
                type="password"
                value={form.password}
                onChange={(event) =>
                  setForm((current) => ({ ...current, password: event.target.value }))
                }
                placeholder="campus123"
              />
            </span>
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button className="primary-button" type="submit">
            Login
          </button>
          <p className="muted-text">Demo login: hansika / campus123</p>
        </form>
      </section>
    </main>
  );
}
