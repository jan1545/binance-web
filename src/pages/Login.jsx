// src/pages/Login.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiPost, setToken } from "../lib/api";
import { useAuth } from "../App";

export default function Login() {
    const nav = useNavigate();
    const { setRegistered } = useAuth();

    const [form, setForm] = useState({ emailOrUsername: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");
    const [okMsg, setOkMsg] = useState("");
    const [showPw, setShowPw] = useState(false);

    const onChange = (e) =>
        setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setErr("");
        setOkMsg("");
        setLoading(true);

        try {
            // Backend expects { emailOrUsername, password }
            const res = await apiPost("/auth/login", form);

            if (res?.token) {
                setToken(res.token);
                // mark as authenticated so /dashboard opens
                setRegistered(true);
            }

            setOkMsg("Welcome back! Redirecting…");
            setTimeout(() => nav("/dashboard"), 500);
        } catch (error) {
            setErr(error.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrap">
            <form className="auth-card" onSubmit={handleSubmit} autoComplete="on">
                <h1>Log in</h1>

                {err && <div className="auth-alert error">{err}</div>}
                {okMsg && <div className="auth-alert ok">{okMsg}</div>}

                <label>
                    Email or Username
                    <input
                        id="login-id"
                        name="emailOrUsername"
                        type="text"
                        placeholder="you@example.com or yourname"
                        value={form.emailOrUsername}
                        onChange={onChange}
                        required
                        autoComplete="username"
                    />
                </label>

                <label>
                    Password
                    <div style={{ position: "relative" }}>
                        <input
                            id="login-password"
                            name="password"
                            type={showPw ? "text" : "password"}
                            placeholder="Your password"
                            value={form.password}
                            onChange={onChange}
                            required
                            autoComplete="current-password"
                            style={{ paddingRight: 44 }}
                        />
                        <button
                            type="button"
                            aria-label="Toggle password visibility"
                            onClick={() => setShowPw((v) => !v)}
                            style={{
                                position: "absolute",
                                right: 8,
                                top: 8,
                                background: "transparent",
                                border: "none",
                                color: "#9aa0a6",
                                cursor: "pointer",
                            }}
                        >
                            {showPw ? "Hide" : "Show"}
                        </button>
                    </div>
                </label>

                <button className="btn-primary" type="submit" disabled={loading}>
                    {loading ? "Signing in…" : "Sign In"}
                </button>

                <p className="auth-foot">
                    New here? <Link to="/register">Create account</Link>
                </p>
            </form>
        </div>
    );
}
