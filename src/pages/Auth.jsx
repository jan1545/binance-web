// src/pages/Auth.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiPost, setToken, API_BASE } from "../lib/api";

export default function Auth() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPwd, setShowPwd] = useState(false);
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");

    async function handleLogin(e) {
        e.preventDefault();
        setBusy(true);
        setErr("");
        try {
            const data = await apiPost("/auth/login", { email, password });
            // backend should return { token, user }
            if (data?.token) setToken(data.token);
            if (data?.user) localStorage.setItem("auth_user", JSON.stringify(data.user));
            nav("/dashboard");
        } catch (e) {
            setErr(String(e.message || e));
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="panel container" style={{ maxWidth: 440, margin: "40px auto" }}>
            <h2 style={{ marginBottom: 8 }}>Login</h2>
            <div className="muted" style={{ marginBottom: 16 }}>
                API: <code>{API_BASE}</code>
            </div>

            {err && (
                <div className="panel" style={{ borderColor: "var(--bx-red)", color: "var(--bx-red)", marginBottom: 12 }}>
                    {err}
                </div>
            )}

            <form onSubmit={handleLogin} className="form" autoComplete="on">
                <label>Email</label>
                <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                />

                <label>Password</label>
                <div className="input" style={{ display: "flex", gap: 8 }}>
                    <input
                        type={showPwd ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        style={{ flex: 1 }}
                    />
                    <button type="button" className="btn ghost" onClick={() => setShowPwd((s) => !s)}>
                        {showPwd ? "Hide" : "Show"}
                    </button>
                </div>

                <button className="btn primary" type="submit" disabled={busy} style={{ marginTop: 12 }}>
                    {busy ? "Signing in..." : "Sign in"}
                </button>
            </form>

            <div style={{ marginTop: 16 }}>
                New here? <Link to="/register">Create an account</Link>
            </div>
        </div>
    );
}
