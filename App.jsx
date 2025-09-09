import React from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";

// ✅ Start with only the pages you know compile
import Home from "./pages/Home.jsx";           // keep tiny/stub if needed
import Trade from "./pages/Trade.jsx";         // minimal version below

export default function App() {
    return (
        <div className="container" style={{ padding: 24 }}>
            <h1>YourExchange</h1>

            {/* simple nav so you can click around */}
            <nav style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <Link to="/">Home</Link>
                <Link to="/trade">Trade</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/trade" element={<Trade />} />

                {/* add more routes one-by-one when each page compiles */}
                {/* <Route path="/markets" element={<Markets />} /> */}
                {/* <Route path="/wallet" element={<Wallet />} /> */}
                {/* <Route path="/spot" element={<Spot />} /> */}
                {/* <Route path="/futures" element={<Futures />} /> */}
                {/* <Route path="/earn" element={<Earn />} /> */}
                {/* <Route path="/kyc" element={<KYC />} /> */}
                {/* <Route path="/settings" element={<Settings />} /> */}
                {/* <Route path="/auth" element={<Auth />} /> */}
                {/* <Route path="/register" element={<Register />} /> */}

                {/* fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}
