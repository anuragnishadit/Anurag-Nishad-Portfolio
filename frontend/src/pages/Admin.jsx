
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api.js";
import { usePageMeta } from "../seo.js";

const TOKEN_KEY = "token";
const TOKEN_EXPIRY_KEY = "tokenExpiresAt";

function getStoredSession() {
  const token = localStorage.getItem(TOKEN_KEY) || "";
  const expiresAt = Number(localStorage.getItem(TOKEN_EXPIRY_KEY));

  if (!token || !Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
    return { token: "", expiresAt: null };
  }

  return { token, expiresAt };
}

export default function Admin() {
  usePageMeta({
    title: "Admin Dashboard | Anurag Nishad Portfolio",
    robots: "noindex, nofollow"
  });

  const [session, setSession] = useState(getStoredSession);
  const { token, expiresAt } = session;

  const [login, setLogin] = useState({
    email: "",
    password: ""
  });

  const [messages, setMessages] = useState([]);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
    setSession({ token: "", expiresAt: null });
    setMessages([]);
    setLastUpdated(null);
    setErr("");
  }, []);

  // Expire the local session at the same time as the server-issued token.
  useEffect(() => {
    if (!token || !expiresAt) return;

    const remaining = expiresAt - Date.now();
    if (remaining <= 0) {
      logout();
      return;
    }

    const timeoutId = window.setTimeout(logout, remaining);
    return () => window.clearTimeout(timeoutId);
  }, [token, expiresAt, logout]);

  // Load contact messages
  const load = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    setErr("");

    try {
      const data = await api("/contact", { token });

      setMessages(Array.isArray(data) ? data : []);
      setLastUpdated(new Date());
    } catch (error) {
      setErr(error.message || "Failed to load messages");
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Initial data load
  useEffect(() => {
    if (token) {
      load();
    }
  }, [token, load]);

  // Admin login
  const doLogin = async (e) => {
    e.preventDefault();
    setErr("");
    setLoginLoading(true);

    try {
      const response = await api("/auth/login", {
        method: "POST",
        body: login
      });

      if (!response.token) {
        throw new Error("Login token not received");
      }
      if (!Number.isFinite(response.expiresAt) || response.expiresAt <= Date.now()) {
        throw new Error("Login expiration was not received");
      }

      localStorage.setItem(TOKEN_KEY, response.token);
      localStorage.setItem(TOKEN_EXPIRY_KEY, String(response.expiresAt));
      setSession({ token: response.token, expiresAt: response.expiresAt });
    } catch (error) {
      setErr(error.message || "Login failed");
    } finally {
      setLoginLoading(false);
    }
  };

  // Delete contact message
  const delMsg = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) return;

    try {
      await api("/contact/" + id, {
        method: "DELETE",
        token
      });

      // Update only messages, without reloading website
      setMessages((previous) =>
        previous.filter((message) => message._id !== id)
      );

      setLastUpdated(new Date());
      setErr("");
    } catch (error) {
      setErr(error.message || "Unable to delete message");
    }
  };

  // Admin Login Screen
  if (!token) {
    return (
      <div className="admin-login-wrapper">
        <form className="admin-login-card" onSubmit={doLogin}>
          <h2>Admin Login</h2>

          <input
            type="email"
            placeholder="Email Address"
            value={login.email}
            onChange={(e) =>
              setLogin({
                ...login,
                email: e.target.value
              })
            }
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={login.password}
            onChange={(e) =>
              setLogin({
                ...login,
                password: e.target.value
              })
            }
            required
          />

          <button
            type="submit"
            className="admin-btn"
            disabled={loginLoading}
          >
            {loginLoading ? "Logging in..." : "Login"}
          </button>

          {err && (
            <p className="admin-error">{err}</p>
          )}

          <Link to="/" className="admin-back-link">
            ← Back to Site
          </Link>
        </form>
      </div>
    );
  }

  // Admin Dashboard
  return (
    <div className="admin-dashboard">

      {/* Header */}
      <div className="admin-header">
        <div>
          <h2>Admin Dashboard</h2>
          <p>Manage your portfolio messages</p>
        </div>

        <div className="admin-header-actions">

          <button
            className="admin-btn refresh-btn"
            onClick={load}
            disabled={loading}
          >
            {loading ? "Refreshing..." : "↻ Refresh Data"}
          </button>

          <button
            className="admin-btn logout-btn"
            onClick={logout}
          >
            Logout
          </button>

          <Link to="/" className="admin-site-link">
            Site ↗
          </Link>

        </div>
      </div>

      {/* Error Message */}
      {err && (
        <div className="admin-error">
          {err}
        </div>
      )}

      {/* Statistics Cards */}
      <div className="admin-stats">

        <div className="admin-stat-card">
          <div>
            <span>Total Messages</span>
            <h3>{messages.length}</h3>
          </div>

          <div className="admin-stat-icon">
            ✉
          </div>
        </div>

        <div className="admin-stat-card">
          <div>
            <span>Dashboard Status</span>

            <h3 className="status-text">
              {loading ? "Updating..." : "Active"}
            </h3>
          </div>

          <div className="admin-stat-icon">
            ✓
          </div>
        </div>

      </div>

      {/* Contact Messages Section */}
      <section className="admin-messages-section">

        <div className="admin-section-header">
          <div>
            <h3>Contact Messages</h3>
            <p>
              {messages.length} messages received
            </p>
          </div>

          <span className="message-count">
            {messages.length}
          </span>
        </div>

        {/* Messages Table */}
        <div className="admin-table-container">

          <table className="admin-table">

            <thead>
              <tr>
                <th>S.No.</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {loading && messages.length === 0 ? (
                <tr>
                  <td
                    colSpan="7"
                    className="admin-empty"
                  >
                    Loading messages...
                  </td>
                </tr>
              ) : messages.length > 0 ? (

                messages.map((m, index) => (
                  <tr key={m._id}>

                    <td>{index + 1}</td>

                    <td>{m.name}</td>

                    <td>{m.email}</td>

                    <td>{m.phone || "N/A"}</td>

                    <td>{m.subject || "—"}</td>

                    <td className="message-cell">
                      {m.message}
                    </td>

                    <td>
                      <button
                        className="admin-delete-btn"
                        onClick={() => delMsg(m._id)}
                      >
                        Delete
                      </button>
                    </td>

                  </tr>
                ))

              ) : (

                <tr>
                  <td
                    colSpan="7"
                    className="admin-empty"
                  >
                    No contact messages found.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* Dashboard Footer */}
        <div className="admin-table-footer">

          <span>
            {lastUpdated
              ? `Last updated: ${lastUpdated.toLocaleTimeString()}`
              : "Waiting for data..."}
          </span>

          <button
            className="admin-text-refresh"
            onClick={load}
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : "Refresh Messages ↻"}
          </button>

        </div>

      </section>

    </div>
  );
}
