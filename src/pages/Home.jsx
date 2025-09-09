// src/pages/Home.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// ---- local icons (put what you have; missing ones fall back to BTC) ----
import btcIcon from "../assets/icons/btc.svg";
import ethIcon from "../assets/icons/eth.svg";
import xrpIcon from "../assets/icons/xrp.svg";
import usdtIcon from "../assets/icons/usdt.svg";
import bnbIcon from "../assets/icons/bnb.svg";
import solIcon from "../assets/icons/sol.svg";

const ICONS = {
    BTC: btcIcon,
    ETH: ethIcon,
    XRP: xrpIcon,
    USDT: usdtIcon,
    BNB: bnbIcon,
    SOL: solIcon,
};

function coinIcon(sym = "") {
    const s = String(sym).toUpperCase();
    return ICONS[s] || btcIcon;
}

// Simple formatter helpers
const fmtUSD = (n) =>
    typeof n === "number"
        ? n.toLocaleString(undefined, { style: "currency", currency: "USD" })
        : "-";

const fmtPct = (n) =>
    typeof n === "number"
        ? (n > 0 ? "+" : "") + n.toFixed(2) + "%"
        : "-";

// ---- main page ----
export default function Home() {
    const navigate = useNavigate();
    // You can replace these with your real wallet values from backend
    const [estBtc, setEstBtc] = useState(0.0000029);
    const [pnl, setPnl] = useState(0.00648781); // in BTC equiv, mock

    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState("New"); // Favorites | Hot | Alpha | New | Gainers | Losers
    const [q, setQ] = useState("");

    // Fetch top markets from CoinGecko (public, no key)
    useEffect(() => {
        let dead = false;
        (async () => {
            try {
                setLoading(true);
                const r = await fetch(
                    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"
                );
                const data = await r.json();
                if (!dead) setCoins(data || []);
            } catch (e) {
                console.error("Markets fetch failed:", e);
            } finally {
                if (!dead) setLoading(false);
            }
        })();
        return () => {
            dead = true;
        };
    }, []);

    // quick filters like the screenshots
    const filtered = useMemo(() => {
        let list = coins;

        if (q.trim()) {
            const t = q.trim().toLowerCase();
            list = list.filter(
                (c) =>
                    c.symbol?.toLowerCase().includes(t) ||
                    c.name?.toLowerCase().includes(t)
            );
        }

        switch (tab) {
            case "Gainers":
                return [...list].sort(
                    (a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)
                );
            case "Losers":
                return [...list].sort(
                    (a, b) => (a.price_change_percentage_24h || 0) - (b.price_change_percentage_24h || 0)
                );
            case "New":
            case "Hot":
            case "Alpha":
            default:
                return list;
        }
    }, [coins, tab, q]);

    return (
        <div style={styles.page}>
            {/* top appbar area (menu + segmented control) */}
            <header style={styles.header}>
                <div style={styles.rowBetween}>
                    <button aria-label="menu" style={styles.iconBtn}>☰</button>
                    <div style={styles.segment}>
                        <button style={{ ...styles.segBtn, ...styles.segActive }}>Exchange</button>
                        <button style={styles.segBtn} onClick={() => navigate("/wallet")}>Wallet</button>
                    </div>
                    <div style={styles.iconGroup}>
                        <button aria-label="support" style={styles.iconBtn}>🎧</button>
                        <button aria-label="profile" style={styles.iconBtn}>👤</button>
                    </div>
                </div>

                <input
                    placeholder="Search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    style={styles.search}
                />
            </header>

            {/* balance card */}
            <section style={styles.balanceCard}>
                <div style={styles.rowBetween}>
                    <div>
                        <div style={styles.muted}>Est. Total Value (BTC)</div>
                        <div style={styles.balance}>{estBtc.toFixed(7)}</div>
                        <div style={styles.subMuted}>≈ {fmtUSD(estBtc * 68000)}</div>
                        <div style={{ ...styles.pnl, color: pnl >= 0 ? "#16c784" : "#ef4444" }}>
                            Today’s PNL {pnl >= 0 ? "+" : ""}
                            {pnl.toFixed(8)} ({pnl >= 0 ? "+" : ""}
                            {(pnl / Math.max(estBtc, 0.0000001) * 100).toFixed(2)}%)
                        </div>
                    </div>
                    <Link to="/wallet" style={styles.addFunds}>Add Funds</Link>
                </div>
            </section>

            {/* promo / widgets */}
            <div style={styles.promo}>Discover personalized home experiences! ➜</div>

            <section style={styles.widgets}>
                <div style={styles.widgetCard} onClick={() => navigate("/trade")}>
                    <div style={styles.muted}>P2P</div>
                    <div style={styles.widgetTitle}>USDT/USD</div>
                    <div style={{ fontWeight: 600 }}>$0.999</div>
                    <div style={{ ...styles.pill, background: "#10b9811a", color: "#10b981" }}>Buy</div>
                </div>

                <div style={styles.widgetCard}>
                    <div style={styles.muted}>Fear &amp; Greed</div>
                    <div style={styles.widgetTitle}>45</div>
                    <div style={styles.muted}>Neutral</div>
                </div>
            </section>

            {/* tabs */}
            <nav style={styles.tabs}>
                {["Favorites", "Hot", "Alpha", "New", "Gainers", "Losers"].map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        style={{
                            ...styles.tabBtn,
                            ...(tab === t ? styles.tabActive : {}),
                        }}
                    >
                        {t}
                    </button>
                ))}
            </nav>

            {/* list header */}
            <div style={{ ...styles.rowBetween, padding: "10px 14px", color: "#9aa0a6", fontSize: 13 }}>
                <span>Crypto</span>
                <div style={{ display: "flex", gap: 24 }}>
                    <span>Last Price</span>
                    <span>24h chg%</span>
                </div>
            </div>

            {/* list */}
            <div style={styles.list}>
                {loading && <div style={styles.loading}>Loading markets…</div>}
                {!loading && filtered.slice(0, 20).map((c) => (
                    <div key={c.id} style={styles.rowItem} onClick={() => navigate("/trade")}>
                        <div style={styles.rowLeft}>
                            <img
                                src={coinIcon(c.symbol)}
                                alt={c.symbol}
                                style={{ width: 28, height: 28, marginRight: 10 }}
                                onError={(e) => { e.currentTarget.src = btcIcon; }}
                            />
                            <div>
                                <div style={{ fontWeight: 600 }}>{(c.symbol || "").toUpperCase()}</div>
                                <div style={styles.subMuted}>{c.name}</div>
                            </div>
                        </div>

                        <div style={styles.rowRight}>
                            <div style={{ textAlign: "right", minWidth: 96 }}>
                                {fmtUSD(c.current_price)}
                                <div style={styles.subMuted}>${(c.current_price || 0).toFixed(4)}</div>
                            </div>
                            <div>
                                <span
                                    style={{
                                        ...styles.changePill,
                                        background:
                                            (c.price_change_percentage_24h || 0) >= 0 ? "#16c78422" : "#ef444422",
                                        color:
                                            (c.price_change_percentage_24h || 0) >= 0 ? "#16c784" : "#ef4444",
                                    }}
                                >
                                    {fmtPct(c.price_change_percentage_24h || 0)}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* bottom nav */}
            <footer style={styles.bottomNav}>
                <NavItem to="/" label="Home" active />
                <NavItem to="/markets" label="Markets" />
                <NavItem to="/trade" label="Trade" />
                <NavItem to="/futures" label="Futures" />
                <NavItem to="/wallet" label="Assets" />
            </footer>
        </div>
    );
}

// ---- bottom nav item ----
function NavItem({ to, label, active = false }) {
    return (
        <Link
            to={to}
            style={{
                textDecoration: "none",
                color: active ? "#111" : "#7a7f86",
                background: active ? "#ffd000" : "transparent",
                padding: "8px 12px",
                borderRadius: 10,
                fontSize: 13,
            }}
        >
            {label}
        </Link>
    );
}

// ---- styles (inline for portability) ----
const styles = {
    page: {
        width: "100%",
        minHeight: "100vh",
        background: "#ffffff",
        color: "#111",
        display: "flex",
        flexDirection: "column",
        gap: 12,
    },
    header: {
        position: "sticky",
        top: 0,
        zIndex: 20,
        background: "#fff",
        padding: "10px 14px 6px",
        borderBottom: "1px solid #eee",
    },
    rowBetween: { display: "flex", alignItems: "center", justifyContent: "space-between" },
    iconBtn: {
        border: "none",
        background: "transparent",
        fontSize: 18,
        padding: 6,
        cursor: "pointer",
    },
    iconGroup: { display: "flex", gap: 6 },
    segment: {
        display: "inline-flex",
        background: "#f2f2f3",
        padding: 4,
        borderRadius: 10,
        gap: 6,
    },
    segBtn: {
        border: "none",
        padding: "6px 10px",
        borderRadius: 8,
        background: "transparent",
        cursor: "pointer",
        fontWeight: 600,
        color: "#777",
    },
    segActive: { background: "#fff", color: "#111", boxShadow: "0 0 0 1px #e5e7eb inset" },
    search: {
        width: "100%",
        marginTop: 10,
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid #e7e7ea",
        outline: "none",
        fontSize: 14,
        background: "#fafafa",
    },
    balanceCard: {
        margin: "0 14px",
        marginTop: 4,
        borderRadius: 14,
        background: "#181a20",
        color: "#e5e7eb",
        padding: "14px 16px",
    },
    muted: { color: "#9aa0a6", fontSize: 12 },
    subMuted: { color: "#9aa0a6", fontSize: 12 },
    balance: { fontSize: 28, fontWeight: 700, letterSpacing: 0.2, margin: "4px 0" },
    pnl: { marginTop: 6, fontWeight: 600 },
    addFunds: {
        textDecoration: "none",
        background: "#ffd000",
        color: "#111",
        fontWeight: 700,
        padding: "10px 14px",
        borderRadius: 10,
        alignSelf: "flex-start",
    },
    promo: {
        margin: "0 14px",
        background: "#ffe58f",
        color: "#111",
        padding: "10px 12px",
        borderRadius: 10,
        fontWeight: 600,
    },
    widgets: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 10,
        padding: "0 14px",
    },
    widgetCard: {
        background: "#fff",
        border: "1px solid #eee",
        borderRadius: 12,
        padding: "12px 12px",
        cursor: "pointer",
    },
    widgetTitle: { fontSize: 18, fontWeight: 700, margin: "6px 0" },
    pill: {
        display: "inline-block",
        marginTop: 6,
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 700,
    },
    tabs: {
        display: "flex",
        gap: 16,
        padding: "4px 14px 0",
        overflowX: "auto",
    },
    tabBtn: {
        border: "none",
        background: "transparent",
        padding: "8px 2px",
        fontWeight: 600,
        color: "#8a8f98",
        cursor: "pointer",
    },
    tabActive: {
        color: "#111",
        borderBottom: "2px solid #111",
    },
    list: { padding: "0 8px 80px" },
    loading: { padding: 16, color: "#8a8f98" },
    rowItem: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "10px 6px",
        borderBottom: "1px solid #f2f2f3",
        cursor: "pointer",
    },
    rowLeft: { display: "flex", alignItems: "center" },
    rowRight: {
        display: "flex",
        alignItems: "center",
        gap: 16,
    },
    changePill: {
        padding: "6px 10px",
        borderRadius: 8,
        fontWeight: 700,
        fontSize: 12,
        minWidth: 70,
        display: "inline-block",
        textAlign: "center",
    },
    bottomNav: {
        position: "sticky",
        bottom: 0,
        background: "#fff",
        borderTop: "1px solid #eee",
        padding: "10px 14px",
        display: "flex",
        justifyContent: "space-between",
        gap: 8,
    },
};

/*
Responsive notes:
- The layout is mobile-first. On desktop it naturally expands to full width.
- If you want a centered, fixed-width desktop container, wrap sections with:
  maxWidth: 1100, margin: "0 auto"
*/
