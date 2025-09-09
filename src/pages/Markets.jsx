// src/pages/Markets.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

// optionally override via env: VITE_TICKER_URL
const FALLBACK_URLS = [
    import.meta.env.VITE_TICKER_URL || "",
    "https://api.binance.com/api/v3/ticker/24hr",
    "https://api1.binance.com/api/v3/ticker/24hr",
    "https://api2.binance.com/api/v3/ticker/24hr",
    "https://api3.binance.com/api/v3/ticker/24hr",
];

const DEMO = [
    { symbol: "BTCUSDT", lastPrice: "66250.12", priceChangePercent: "0.83", volume: "1234.56" },
    { symbol: "ETHUSDT", lastPrice: "3420.55", priceChangePercent: "-3.12", volume: "9876.10" },
    { symbol: "SOLUSDT", lastPrice: "148.60", priceChangePercent: "-4.79", volume: "43210.90" },
];

function fmt(n, dp = 2) {
    const x = Number(n);
    if (!isFinite(x)) return "-";
    return Math.abs(x) >= 1000
        ? x.toLocaleString(undefined, { maximumFractionDigits: dp })
        : x.toFixed(dp);
}

async function fetchWithTimeout(url, { timeout = 6000, signal } = {}) {
    const ctrl = new AbortController();
    const id = setTimeout(() => ctrl.abort(), timeout);
    try {
        const res = await fetch(url, { signal: signal ?? ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } finally {
        clearTimeout(id);
    }
}

async function fetchFirstOK(urls, opts = {}) {
    let lastErr;
    for (const u of urls.filter(Boolean)) {
        try {
            const data = await fetchWithTimeout(u, opts);
            if (Array.isArray(data)) return data;
        } catch (e) {
            lastErr = e;
            // try the next mirror
        }
    }
    throw lastErr ?? new Error("No endpoints responded");
}

export default function Markets() {
    const [tickers, setTickers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [err, setErr] = useState("");
    const [q, setQ] = useState("");
    const [base, setBase] = useState("USDT"); // show USDT by default
    const pollRef = useRef(null);

    useEffect(() => {
        let stopped = false;

        const load = async () => {
            try {
                const data = await fetchFirstOK(FALLBACK_URLS, { timeout: 7000 });
                if (stopped) return;
                setTickers(data);
                setErr("");
                setLoading(false);
            } catch (e) {
                console.error("Markets fetch error:", e);
                if (stopped) return;
                if (loading) setLoading(false);
                setErr("Live markets unavailable right now (network/CORS). Showing sample data.");
                // show demo so the table isn’t empty
                setTickers(DEMO);
            }
        };

        load();
        pollRef.current = setInterval(load, 8000);
        return () => {
            stopped = true;
            clearInterval(pollRef.current);
        };
    }, []); // mount once

    const filtered = useMemo(() => {
        const ql = q.trim().toLowerCase();
        return tickers
            .filter(t => (base === "ALL" ? true : t.symbol.endsWith(base)))
            .filter(t => (ql ? t.symbol.toLowerCase().includes(ql) : true))
            .slice(0, 200);
    }, [tickers, q, base]);

    return (
        <section className="markets-page">
            <header className="markets-header">
                <h2>Markets</h2>
                <div className="markets-controls">
                    <input
                        className="markets-search"
                        placeholder="Search (e.g. BTC, ETH)…"
                        value={q}
                        onChange={(e) => setQ(e.target.value)}
                    />
                    <div className="markets-tabs">
                        {["USDT", "BTC", "ALL"].map(b => (
                            <button
                                key={b}
                                onClick={() => setBase(b)}
                                className={b === base ? "tab active" : "tab"}
                            >
                                {b}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {loading ? (
                <div className="markets-skel">Loading markets…</div>
            ) : (
                <>
                    {err && <div className="markets-error">{err}</div>}
                    <div className="table-wrap">
                        <table className="markets-table">
                            <thead>
                                <tr>
                                    <th style={{ textAlign: "left" }}>Pair</th>
                                    <th>Last Price</th>
                                    <th>24h Change</th>
                                    <th>24h Volume</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((m) => {
                                    const pct = Number(m.priceChangePercent);
                                    const up = pct >= 0;
                                    return (
                                        <tr key={m.symbol}>
                                            <td className="pair">
                                                <Link to={`/trade?symbol=${m.symbol}`} className="pair-link">
                                                    {m.symbol}
                                                </Link>
                                            </td>
                                            <td>${fmt(m.lastPrice, 6)}</td>
                                            <td className={up ? "up" : "down"}>{fmt(pct, 2)}%</td>
                                            <td>{fmt(m.volume, 2)}</td>
                                        </tr>
                                    );
                                })}
                                {filtered.length === 0 && (
                                    <tr><td colSpan={4} style={{ textAlign: "center", padding: 24 }}>No matches.</td></tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </section>
    );
}
