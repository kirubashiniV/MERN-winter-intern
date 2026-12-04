import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AuthDemo.css";

const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL || "http://localhost:5000/auth",
  withCredentials: true
});

function getErrorMessage(error) {
  return error.response?.data?.message || "Could not connect. Make sure the backend is running.";
}

function AuthDemo() {
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [user, setUser] = useState(null);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    authApi.get("/me")
      .then((response) => setUser(response.data.user))
      .catch((error) => {
        if (error.response?.status !== 401) {
          setMessage(getErrorMessage(error));
        }
      });
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      if (mode === "register") {
        const response = await authApi.post("/register", form);
        setResult({ title: "Registration response", status: response.status, data: response.data });
        setMessage("Account created. Log in to try the protected routes.");
        setForm({ name: "", email: form.email, password: "" });
        setMode("login");
      } else {
        const response = await authApi.post("/login", {
          email: form.email,
          password: form.password
        });
        setUser(response.data.user);
        setResult({ title: "Login response", status: response.status, data: response.data });
        setMessage("You are logged in. The JWT is stored in an HttpOnly cookie.");
        setForm({ ...form, password: "" });
      }
    } catch (error) {
      setMessage(getErrorMessage(error));
      setResult({
        title: mode === "register" ? "Registration response" : "Login response",
        status: error.response?.status || "Network error",
        data: error.response?.data || { message: getErrorMessage(error) }
      });
    } finally {
      setBusy(false);
    }
  }

  async function checkRoute(path, title) {
    setBusy(true);
    setMessage("");
    try {
      const response = await authApi.get(path);
      if (path === "/me") setUser(response.data.user);
      setResult({ title, status: response.status, data: response.data });
    } catch (error) {
      setResult({
        title,
        status: error.response?.status || "Network error",
        data: error.response?.data || { message: getErrorMessage(error) }
      });
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    setMessage("");
    try {
      const response = await authApi.post("/logout");
      setUser(null);
      setResult({ title: "Logout response", status: response.status, data: response.data });
      setMessage("Cookie cleared. Try the profile route to confirm you are logged out.");
    } catch (error) {
      setMessage(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <header className="auth-header">
        <div className="auth-mark" aria-hidden="true">A</div>
        <div>
          <p className="auth-eyebrow">BACKEND DEMO</p>
          <h1>Simple Authentication</h1>
          <p className="auth-subtitle">Register, log in, and try protected routes.</p>
        </div>
      </header>

      <div className="auth-layout">
        <section className="auth-card">
          <div className="auth-tabs" role="tablist" aria-label="Account action">
            <button
              className={mode === "register" ? "auth-tab active" : "auth-tab"}
              type="button"
              onClick={() => setMode("register")}
              role="tab"
              aria-selected={mode === "register"}
            >
              Create account
            </button>
            <button
              className={mode === "login" ? "auth-tab active" : "auth-tab"}
              type="button"
              onClick={() => setMode("login")}
              role="tab"
              aria-selected={mode === "login"}
            >
              Log in
            </button>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <h2>{mode === "register" ? "Create your account" : "Welcome back"}</h2>
            {mode === "register" && (
              <>
                <label htmlFor="auth-name">Name</label>
                <input
                  id="auth-name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Sam Taylor"
                  required
                />
              </>
            )}

            <label htmlFor="auth-email">Email</label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="sam@example.com"
              required
            />

            <label htmlFor="auth-password">Password</label>
            <input
              id="auth-password"
              type="password"
              autoComplete={mode === "register" ? "new-password" : "current-password"}
              minLength={mode === "register" ? 8 : undefined}
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder={mode === "register" ? "At least 8 characters" : "Your password"}
              required
            />

            <button className="auth-primary" type="submit" disabled={busy}>
              {busy ? "Please wait..." : mode === "register" ? "Create account" : "Log in"}
            </button>
            {message && <p className="auth-message" role="status">{message}</p>}
          </form>

          <div className="auth-note">
            Passwords are hashed on the server. The browser never reads the HttpOnly login cookie.
          </div>
        </section>

        <section className="auth-card auth-results">
          <div className="auth-result-heading">
            <div>
              <p className="auth-eyebrow">YOUR SESSION</p>
              <h2>{user ? "You are logged in" : "Not logged in"}</h2>
            </div>
            <span className={user ? "auth-status online" : "auth-status"}>
              {user ? "ACTIVE" : "SIGNED OUT"}
            </span>
          </div>

          {user ? (
            <div className="auth-user">
              <div className="auth-avatar">{user.name?.charAt(0).toUpperCase()}</div>
              <div>
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </div>
              <span className="auth-role">{user.role}</span>
            </div>
          ) : (
            <p className="auth-empty">Create an account or log in to test protected routes.</p>
          )}

          <div className="auth-actions">
            <button type="button" onClick={() => checkRoute("/me", "Protected profile response")} disabled={busy}>
              Check my profile
            </button>
            <button type="button" onClick={() => checkRoute("/admin", "Admin route response")} disabled={busy}>
              Try admin route
            </button>
            <button type="button" onClick={handleLogout} disabled={busy}>
              Log out
            </button>
          </div>

          <div className="auth-output">
            <div className="auth-output-title">
              <strong>{result?.title || "API output"}</strong>
              {result && <span>HTTP {result.status}</span>}
            </div>
            <pre>{result ? JSON.stringify(result.data, null, 2) : "Your API response will appear here."}</pre>
          </div>
        </section>
      </div>
    </main>
  );
}

export default AuthDemo;
