// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiPost, setToken } from "../lib/api";
import { useAuth } from "../App"; // ⬅ import the context from App

export default function Register() {
    const nav = useNavigate();
    const { setRegistered } = useAuth(); // ⬅ grab setter
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [err, setErr] = useState("");
    const [okMsg, setOkMsg] = useState("");

    const onChange = (e) =>
        setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setErr("");
        setOkMsg("");
        setLoading(true);
        try {
            const res = await apiPost("/auth/register", form); // {name,email,password}
            if (res?.token) {
                setToken(res.token);
                setRegistered(true);                 // ⬅ make ProtectedRoute pass
            }
            setOkMsg("Account created! Redirecting…");
            setTimeout(() => nav("/dashboard"), 200); // small delay for UX
        } catch (error) {
            setErr(error.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrap">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h1>Create Account</h1>

                {err && <div className="auth-alert error">{err}</div>}
                {okMsg && <div className="auth-alert ok">{okMsg}</div>}

                <label>
                    Full Name
                    <input
                        name="name"
                        type="text"
                        placeholder="Jane Doe"
                        value={form.name}
                        onChange={onChange}
                        required
                        autoComplete="name"
                    />
                </label>

                <label>
                    Email
                    <input
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={onChange}
                        required
                        autoComplete="email"
                    />
                </label>

                <label>
                    Password
                    <input
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        value={form.password}
                        onChange={onChange}
                        required
                        autoComplete="new-password"
                        minLength={8}
                    />
                </label>

                <button className="btn-primary" type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Account"}
                </button>

                <p className="auth-foot">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </form>
        </div>
    );
}
