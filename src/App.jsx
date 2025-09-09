import React, { createContext, useContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";

import Home from "./pages/Home";
import Markets from "./pages/Markets";
import Deposit from "./pages/Deposit";
import Withdraw from "./pages/Withdraw";
import Earn from "./pages/Earn";
import Trade from "./pages/Trade";
import Wallet from "./pages/Wallet";
import Assets from "./pages/Assets";
import Invest from "./pages/Invest";
import Stake from "./pages/Stake";
import KYC from "./pages/KYC";
import Futures from "./pages/Futures";
import Settings from "./pages/Settings";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import Menu from "./components/Menu";
import { ThemeProvider } from "./context/ThemeContext";
import "./styles/index.css";

const AuthCtx = createContext({ isRegistered: false, setRegistered: () => { } });
export const useAuth = () => useContext(AuthCtx);

function ProtectedRoute({ children }) {
    const { isRegistered } = useAuth();
    return isRegistered ? children : <Navigate to="/register" replace />;
}

export default function App() {
    const [isRegistered, setIsRegistered] = useState(false);

    useEffect(() => {
        setIsRegistered(localStorage.getItem("isRegistered") === "true");
    }, []);

    const setRegistered = (val) => {
        localStorage.setItem("isRegistered", String(val));
        setIsRegistered(val);
    };

    return (
        <AuthCtx.Provider value={{ isRegistered, setRegistered }}>
            <ThemeProvider>
                <Router>
                    <div style={{ minHeight: "100vh", width: "100vw", display: "flex", flexDirection: "column" }}>
                        {/* Header */}
                        <header style={{
                            position: "sticky",
                            top: 0,
                            zIndex: 100,
                            background: "rgba(18,18,18,0.9)",
                            backdropFilter: "blur(4px)",
                            borderBottom: "1px solid #1f1f22"
                        }}>
                            <div style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                padding: "12px 16px"
                            }}>
                                <h1 style={{ fontSize: 18, color: "#fff", margin: 0 }}>My Exchange</h1>
                                <Menu />
                            </div>
                        </header>

                        {/* Main content */}
                        <main style={{ flex: 1, padding: "12px 12px 80px" }}>
                            <Routes>
                                <Route path="/" element={<Home />} />
                                <Route path="/markets" element={<Markets />} />
                                <Route path="/trade" element={<Trade />} />
                                <Route path="/wallet" element={<Wallet />} />
                                <Route path="/assets" element={<Assets />} />
                                <Route path="/invest" element={<Invest />} />
                                <Route path="/deposit" element={<Deposit />} />
                                <Route path="/withdraw" element={<Withdraw />} />
                                <Route path="/earn" element={<Earn />} />
                                <Route path="/stake" element={<Stake />} />
                                <Route path="/kyc" element={<KYC />} />
                                <Route path="/futures" element={<Futures />} />
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/register" element={<Register />} />
                                <Route path="/login" element={<Login />} />
                                <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </main>

                        {/* Optional Bottom Navigation */}
                        <nav className="bottom-nav">
                            <Link to="/">Home</Link>
                            <Link to="/markets">Markets</Link>
                            <Link to="/trade">Trade</Link>
                            <Link to="/wallet">Wallet</Link>
                        </nav>
                    </div>
                </Router>
            </ThemeProvider>
        </AuthCtx.Provider>
    );
}
