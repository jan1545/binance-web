// src/App.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";

import Invest from "./pages/Invest";
import Stake from "./pages/Stake";
import Home from "./pages/Home";
import Markets from "./pages/Markets";
import Trade from "./pages/trade";
import Wallet from "./pages/Wallet";
import KYC from "./pages/KYC";
import Futures from "./pages/Futures";
import Settings from "./pages/Settings";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Assets from "./pages/Assets";       // ✅ new page
import "./styles/index.css";

/* ------------ Tiny auth store: only “registered” flag ------------ */
const AuthCtx = createContext({ isRegistered: false, setRegistered: () => { } });
export const useAuth = () => useContext(AuthCtx);

function ProtectedRoute({ children }) {
    const { isRegistered } = useAuth();
    if (!isRegistered) return <Navigate to="/register" replace />;
    return children;
}

export default function App() {
    const [isRegistered, setIsRegistered] = useState(false);

    // hydrate from localStorage, survive reloads
    useEffect(() => {
        setIsRegistered(localStorage.getItem("isRegistered") === "true");
    }, []);

    const setRegistered = (val) => {
        localStorage.setItem("isRegistered", String(val));
        setIsRegistered(val);
    };

    return (
        <AuthCtx.Provider value={{ isRegistered, setRegistered }}>
            <Router>
                {/* Full-bleed shell (no side whitespace) */}
                <div
                    style={{
                        minHeight: "100vh",
                        width: "100vw",
                        margin: 0,
                        padding: 0,
                        overflowX: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        backgroundColor: "#0f0f10",
                    }}
                >
                    {/* Top Nav */}
                    <nav
                        style={{
                            width: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 16,
                            padding: "12px 16px",
                            position: "sticky",
                            top: 0,
                            zIndex: 50,
                            background: "rgba(18,18,18,0.9)",
                            backdropFilter: "blur(4px)",
                            borderBottom: "1px solid #1f1f22",
                        }}
                    >
                        <Link to="/" style={{ textDecoration: "none", color: "#fff" }}>
                            <h1 style={{ fontSize: 18, margin: 0 }}>My Exchange</h1>
                        </Link>

                        <ul
                            style={{
                                listStyle: "none",
                                display: "flex",
                                flexWrap: "wrap",
                                gap: 12,
                                margin: 0,
                                padding: 0,
                            }}
                        >
                            <li><Link to="/" style={link}>Home</Link></li>
                            <li><Link to="/markets" style={link}>Markets</Link></li>
                            <li><Link to="/trade" style={link}>Trade</Link></li>
                            <li><Link to="/wallet" style={link}>Wallet</Link></li>
                            <li><Link to="/assets" style={link}>Assets</Link></li>
                            <li><Link to="/invest" style={link}>Invest</Link></li>
                            <li><Link to="/stake" style={link}>Stake</Link></li>
                            <li><Link to="/kyc" style={link}>KYC</Link></li>
                            <li><Link to="/futures" style={link}>Futures</Link></li>
                            <li><Link to="/settings" style={link}>Settings</Link></li>
                            <li><Link to="/register" style={pill}>Register</Link></li>
                            <li><Link to="/login" style={pillOutline}>Login</Link></li>
                        </ul>
                    </nav>

                    {/* Pages */}
                    <main style={{ flex: 1, width: "100%", maxWidth: "100%", padding: "12px 12px 24px" }}>
                        <Routes>
                            {/* Public */}
                            <Route path="/" element={<Home />} />
                            <Route path="/markets" element={<Markets />} />
                            <Route path="/trade" element={<Trade />} />
                            <Route path="/wallet" element={<Wallet />} />
                            <Route path="/assets" element={<Assets />} />
                            <Route path="/invest" element={<Invest />} />
                            <Route path="/stake" element={<Stake />} />
                            <Route path="/kyc" element={<KYC />} />
                            <Route path="/futures" element={<Futures />} />
                            <Route path="/settings" element={<Settings />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/login" element={<Login />} />

                            {/* Protected: only after registration */}
                            <Route
                                path="/dashboard"
                                element={
                                    <ProtectedRoute>
                                        <Dashboard />
                                    </ProtectedRoute>
                                }
                            />

                            {/* Fallback */}
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                </div>
            </Router>
        </AuthCtx.Provider>
    );
}

const link = { color: "#cfcfd2", textDecoration: "none", fontSize: 14 };
const pill = { ...link, color: "#0b0b0c", background: "#f0c200", padding: "6px 10px", borderRadius: 8, fontWeight: 600 };
const pillOutline = { ...link, border: "1px solid #2a2a2e", padding: "6px 10px", borderRadius: 8 };
