// src/pages/Dashboard.jsx
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

// Simple inline icons so you don't need any libs
const Eye = (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}>
        <path stroke="currentColor" strokeWidth="2"
            d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
);
const Search = (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}>
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" />
    </svg>
);
const Cog = (p) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" {...p}>
        <path stroke="currentColor" strokeWidth="2"
            d="M12 8a4 4 0 100 8 4 4 0 000-8Zm8 4a8 8 0 01-.2 1.8l2.1 1.6-2 3.5-2.6-1a8 8 0 01-3.1 1.8l-.4 2.8H9.2l-.4-2.8a8 8 0 01-3.1-1.8l-2.6 1-2-3.5 2.1-1.6A8 8 0 014 12c0-.6.1-1.2.2-1.8L2 8.6 4 5.1l2.6 1A8 8 0 019.7 4l.4-2.8h3.8L14.3 4a8 8 0 013.1 2.1l2.6-1 2 3.5-2.1 1.6c.1.6.1 1.2.1 1.8Z" />
    </svg>
);

export default function Dashboard() {
    const [tab, setTab] = useState("earn");                // top category tabs
    const [subTab, setSubTab] = useState("crypto");        // By Crypto / By Product
    const totalBtc = 0;
    const totalUsd = 0;

    const styles = useMemo(() => ({
        page: { maxWidth: 980, margin: "0 auto", padding: "16px 12px", color: "#0b0b0c" },
        tabs: { display: "flex", gap: 18, borderBottom: "1px solid #eee", marginBottom: 14 },
        tabBtn: (active) => ({
            padding: "12px 6px",
            fontWeight: 600,
            color: active ? "#1f2024" : "#7b7e87",
            borderBottom: active ? "2px solid #111" : "2px solid transparent",
            cursor: "pointer"
        }),
        headerRow: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 },
        valueCard: {
            background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 16, marginTop: 10
        },
        valueRow: { display: "flex", alignItems: "center", gap: 8 },
        valueNum: { fontSize: 38, fontWeight: 700, letterSpacing: -0.5 },
        btnRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 12 },
        btnPrimary: {
            padding: "12px 14px", borderRadius: 10, border: "1px solid #f5d451",
            background: "#f0c200", fontWeight: 700, textAlign: "center", cursor: "pointer"
        },
        btnGhost: {
            padding: "12px 14px", borderRadius: 10, border: "1px solid #e6e7ea",
            background: "#f6f7f9", fontWeight: 700, textAlign: "center", cursor: "pointer", color: "#1f2024"
        },
        card: {
            background: "#fff", border: "1px solid #eee", borderRadius: 12, padding: 14, marginTop: 12,
            display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10
        },
        muted: { color: "#8b8f97", fontSize: 13 },
        pillsRow: { display: "flex", alignItems: "center", gap: 14, marginTop: 16 },
        pill: (active) => ({
            padding: "8px 10px", borderRadius: 999, fontWeight: 600, cursor: "pointer",
            background: active ? "#111" : "transparent", color: active ? "#fff" : "#6c7077",
            border: active ? "1px solid #111" : "1px solid #e6e7ea"
        }),
        toolsRow: { display: "flex", alignItems: "center", gap: 12, marginLeft: "auto" },
        emptyWrap: {
            display: "flex", alignItems: "center", justifyContent: "center",
            flexDirection: "column", gap: 10, height: 240, color: "#8b8f97"
        },
        subBtn: {
            marginTop: 8, padding: "12px 16px", borderRadius: 10, fontWeight: 700,
            background: "#f0c200", border: "1px solid #f5d451", cursor: "pointer", color: "#0b0b0c"
        }
    }), []);

    return (
        <div className="earn-surface">
            <div className="earn-container" style={styles.page}>
                {/* Top Category Tabs */}
                <div style={styles.tabs}>
                    {["Overview", "Spot", "Funding", "Earn", "Futures"].map((t) => (
                        <button
                            key={t}
                            onClick={() => setTab(t.toLowerCase())}
                            style={styles.tabBtn(tab === t.toLowerCase())}
                            className="btn-reset"
                        >
                            {t}
                        </button>
                    ))}
                </div>

                {/* Est. Total Value */}
                <div style={styles.headerRow}>
                    <div>
                        <div style={{ fontSize: 13, color: "#6c7077" }}>Est. Total Value <Eye style={{ verticalAlign: "-3px" }} /></div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                            <div style={styles.valueNum}>{totalBtc.toFixed(2)} <span style={{ fontSize: 18, fontWeight: 600 }}>BTC ▾</span></div>
                        </div>
                        <div style={{ ...styles.muted, marginTop: 4 }}>≈ ${totalUsd.toFixed(0)}</div>
                    </div>
                    <div style={{ opacity: .6 }} aria-label="asset-eye"></div>
                </div>

                <div style={styles.valueCard}>
                    <div style={styles.btnRow}>
                        <button style={styles.btnPrimary} className="btn-reset">Subscribe</button>
                        <button style={styles.btnGhost} className="btn-reset">Borrow</button>
                    </div>
                </div>

                {/* Auto-subscribe card */}
                <div style={styles.card}>
                    <div>
                        <div style={{ fontWeight: 700 }}>Auto-Subscribe</div>
                        <div style={styles.muted}>Turn idle assets into earnings</div>
                    </div>
                    <button className="btn-reset" style={styles.btnGhost}>Activate</button>
                </div>

                {/* “By Crypto / By Product” with tools */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
                    <div style={styles.pillsRow}>
                        <button className="btn-reset" style={styles.pill(subTab === "crypto")} onClick={() => setSubTab("crypto")}>By Crypto</button>
                        <button className="btn-reset" style={styles.pill(subTab === "product")} onClick={() => setSubTab("product")}>By Product</button>
                    </div>
                    <div style={styles.toolsRow}>
                        <Search />
                        <Cog />
                    </div>
                </div>

                {/* Empty state (no positions) */}
                <div style={styles.emptyWrap}>
                    <div className="glass-circle" />
                    <div>No records found.</div>
                    <button className="btn-reset" style={styles.subBtn}>Subscribe Now</button>
                </div>

                {/* Bottom fixed nav like Binance (optional – use your site nav if you want) */}
                <div className="mini-nav">
                    <Link to="/" className="mini-item">Home</Link>
                    <Link to="/markets" className="mini-item">Markets</Link>
                    <Link to="/trade" className="mini-item">Trade</Link>
                    <Link to="/futures" className="mini-item">Futures</Link>
                    <Link to="/assets" className="mini-item mini-active">Assets</Link>
                </div>
            </div>
        </div>
    );
}
