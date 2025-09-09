// src/pages/Assets.jsx
import React, { useMemo, useState } from "react";

// ✅ icons (make sure these files exist exactly with these names)
import btcIcon from "../assets/icons/btc.svg";
import ethIcon from "../assets/icons/eth.svg";
import solIcon from "../assets/icons/sol.svg";
import bnbIcon from "../assets/icons/bnb.svg";
import xrpIcon from "../assets/icons/xrp.svg";
import usdcIcon from "../assets/icons/usdc.svg";
import usdtIcon from "../assets/icons/usdt.svg";

const START_ASSETS = [
    { symbol: "BTC", name: "Bitcoin", icon: btcIcon, balance: 0.0032, price: 67350 },
    { symbol: "ETH", name: "Ethereum", icon: ethIcon, balance: 0.12, price: 3510 },
    { symbol: "SOL", name: "Solana", icon: solIcon, balance: 5.7, price: 148 },
    { symbol: "BNB", name: "BNB", icon: bnbIcon, balance: 1.04, price: 585 },
    { symbol: "XRP", name: "XRP", icon: xrpIcon, balance: 120, price: 0.62 },
    { symbol: "USDC", name: "USD Coin", icon: usdcIcon, balance: 130.0, price: 1 },
    { symbol: "USDT", name: "Tether", icon: usdtIcon, balance: 42.5, price: 1 },
];

export default function Assets() {
    const [q, setQ] = useState("");
    const [rows] = useState(START_ASSETS);

    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return rows;
        return rows.filter(r =>
            r.symbol.toLowerCase().includes(s) || r.name.toLowerCase().includes(s)
        );
    }, [q, rows]);

    const total = useMemo(
        () => rows.reduce((sum, r) => sum + r.balance * r.price, 0),
        [rows]
    );

    return (
        <div style={styles.wrap}>
            {/* Header */}
            <div style={styles.header}>
                <h2 style={styles.title}>Assets</h2>
                <div style={styles.totalBox}>
                    <div style={styles.totalLabel}>Total Value (USD)</div>
                    <div style={styles.totalValue}>
                        ${total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </div>
                </div>
            </div>

            {/* Search / actions */}
            <div style={styles.toolbar}>
                <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Search (BTC, Ethereum, …)"
                    style={styles.search}
                />
                <div style={{ display: "flex", gap: 8 }}>
                    <button style={styles.btnPrimary}>Deposit</button>
                    <button style={styles.btnGhost}>Withdraw</button>
                    <button style={styles.btnGhost}>Transfer</button>
                </div>
            </div>

            {/* Table */}
            <div style={styles.table}>
                <div style={{ ...styles.row, ...styles.head }}>
                    <div style={{ ...styles.cell, flex: 3 }}>Asset</div>
                    <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>Balance</div>
                    <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>Price</div>
                    <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>Value</div>
                    <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>Action</div>
                </div>

                {filtered.map((r) => {
                    const value = r.balance * r.price;
                    return (
                        <div key={r.symbol} style={styles.row}>
                            <div style={{ ...styles.cell, flex: 3, display: "flex", alignItems: "center", gap: 10 }}>
                                <img src={r.icon} alt={r.name} width={24} height={24} />
                                <div>
                                    <div style={{ color: "#fff" }}>{r.name}</div>
                                    <div style={{ fontSize: 12, color: "#8a8b90" }}>{r.symbol}</div>
                                </div>
                            </div>
                            <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>
                                {r.balance.toLocaleString()} {r.symbol}
                            </div>
                            <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>
                                ${r.price.toLocaleString()}
                            </div>
                            <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>
                                ${value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                            </div>
                            <div style={{ ...styles.cell, flex: 2, textAlign: "right" }}>
                                <button style={styles.smallBtn}>Trade</button>
                            </div>
                        </div>
                    );
                })}

                {filtered.length === 0 && (
                    <div style={{ padding: 24, textAlign: "center", color: "#8a8b90" }}>
                        No assets match “{q}”.
                    </div>
                )}
            </div>
        </div>
    );
}

/* -------- inline styles (keeps it drop-in simple) -------- */
const styles = {
    wrap: {
        maxWidth: 1100,
        margin: "0 auto",
        padding: "16px 12px 32px",
        color: "#d7d7db",
    },
    header: {
        display: "flex",
        gap: 16,
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12,
    },
    title: { margin: 0, color: "#ffffff", fontSize: 22 },
    totalBox: {
        background: "#141416",
        border: "1px solid #25262a",
        borderRadius: 10,
        padding: "10px 14px",
        minWidth: 220,
        textAlign: "right",
    },
    totalLabel: { fontSize: 12, color: "#9a9ba1" },
    totalValue: { fontSize: 20, color: "#fff", fontWeight: 700 },

    toolbar: {
        display: "flex",
        gap: 12,
        alignItems: "center",
        justifyContent: "space-between",
        margin: "14px 0 18px",
    },
    search: {
        flex: 1,
        minWidth: 220,
        background: "#141416",
        color: "#e5e6eb",
        border: "1px solid #2a2b31",
        borderRadius: 8,
        padding: "10px 12px",
        outline: "none",
    },
    btnPrimary: {
        background: "#f0c200",
        color: "#0c0c0d",
        border: "none",
        borderRadius: 8,
        padding: "10px 14px",
        fontWeight: 700,
        cursor: "pointer",
    },
    btnGhost: {
        background: "transparent",
        color: "#e5e6eb",
        border: "1px solid #2a2b31",
        borderRadius: 8,
        padding: "10px 14px",
        cursor: "pointer",
    },

    table: {
        border: "1px solid #232429",
        borderRadius: 10,
        overflow: "hidden",
        background: "#101114",
    },
    row: {
        display: "flex",
        alignItems: "center",
        padding: "12px 14px",
        borderTop: "1px solid #1b1c21",
    },
    head: {
        background: "#131417",
        borderTop: "none",
        fontSize: 12,
        color: "#8a8b90",
    },
    cell: { flex: 1 },
    smallBtn: {
        background: "transparent",
        color: "#e5e6eb",
        border: "1px solid #2a2b31",
        borderRadius: 6,
        padding: "6px 10px",
        cursor: "pointer",
        fontSize: 12,
    },
};
