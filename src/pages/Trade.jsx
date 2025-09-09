// src/pages/Trade.jsx
import React, { useState } from "react";

export default function Trade() {
    const [side, setSide] = useState("buy");
    const [price, setPrice] = useState("");
    const [amount, setAmount] = useState("");

    const submit = (e) => {
        e.preventDefault();
        // TODO: hook to your backend/trading API
        console.log({ side, price, amount });
    };

    const styles = {
        page: {
            maxWidth: 980,
            margin: "40px auto",
            padding: 16,
        },

        // card
        card: {
            background: "#11131a",
            color: "#e4e6eb",
            border: "1px solid #2a2d36",
            borderRadius: 14,
            padding: 20,
            boxShadow: "0 2px 18px rgba(0,0,0,.25)",
        },

        title: { fontSize: 22, marginBottom: 14, color: "#ffd166" },

        // tabs
        tabs: {
            display: "inline-flex",
            background: "#0f1117",
            border: "1px solid #2a2d36",
            borderRadius: 10,
            marginBottom: 14,
        },
        tabBtn: {
            padding: "9px 12px",
            cursor: "pointer",
            color: "#aab0b6",
            background: "transparent",
            border: "none",
            outline: "none",
        },
        tabBtnActive: {
            color: "#11131a",
            background: "#ffd166",
        },

        // form
        inputBox: { marginBottom: 10 },
        label: { fontSize: 12, color: "#9aa0a6", marginBottom: 4, display: "block" },

        // 👉 grid row (keep this as `row`)
        row: { display: "grid", gridTemplateColumns: "36px 1fr 36px", gap: 6 },

        input: {
            width: "100%",
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #e5e7eb",
            background: "#0f1117",
            color: "#e4e6eb",
            outline: "none",
        },

        pmBtn: {
            borderRadius: 10,
            border: "1px solid #e5e7eb",
            background: "#141824",
            color: "#e4e6eb",
            fontSize: 18,
            cursor: "pointer",
        },

        // 👉 second row that USED to be a duplicate — now uniquely named
        rowFlex: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 10,
            marginBottom: 10,
        },

        submit: {
            width: "100%",
            padding: "12px 14px",
            border: "none",
            borderRadius: 10,
            cursor: "pointer",
            background: "#22c55e",
            color: "#0b0e14",
            fontWeight: 700,
            fontSize: 16,
        },
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>
                <div style={styles.title}>Trade</div>

                {/* tabs */}
                <div style={styles.tabs}>
                    <button
                        type="button"
                        onClick={() => setSide("buy")}
                        style={{
                            ...styles.tabBtn,
                            ...(side === "buy" ? styles.tabBtnActive : {}),
                        }}
                    >
                        Buy
                    </button>
                    <button
                        type="button"
                        onClick={() => setSide("sell")}
                        style={{
                            ...styles.tabBtn,
                            ...(side === "sell" ? styles.tabBtnActive : {}),
                        }}
                    >
                        Sell
                    </button>
                </div>

                <form onSubmit={submit}>
                    {/* price */}
                    <div style={styles.inputBox}>
                        <label style={styles.label}>Price (USDT)</label>
                        <div style={styles.row}>
                            <button
                                type="button"
                                style={styles.pmBtn}
                                onClick={() =>
                                    setPrice((p) => String((Number(p || 0) - 1).toFixed(2)))
                                }
                            >
                                –
                            </button>
                            <input
                                style={styles.input}
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="0.00"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                            />
                            <button
                                type="button"
                                style={styles.pmBtn}
                                onClick={() =>
                                    setPrice((p) => String((Number(p || 0) + 1).toFixed(2)))
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* amount */}
                    <div style={styles.inputBox}>
                        <label style={styles.label}>Amount (BTC)</label>
                        <div style={styles.row}>
                            <button
                                type="button"
                                style={styles.pmBtn}
                                onClick={() =>
                                    setAmount((a) => String(Math.max(0, Number(a || 0) - 0.001)))
                                }
                            >
                                –
                            </button>
                            <input
                                style={styles.input}
                                type="number"
                                step="0.001"
                                min="0"
                                placeholder="0.000"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                            />
                            <button
                                type="button"
                                style={styles.pmBtn}
                                onClick={() =>
                                    setAmount((a) => String(Number(a || 0) + 0.001))
                                }
                            >
                                +
                            </button>
                        </div>
                    </div>

                    {/* summary row that used to collide with `row` */}
                    <div style={styles.rowFlex}>
                        <div>Total</div>
                        <div>
                            {price && amount
                                ? (Number(price) * Number(amount)).toFixed(2)
                                : "—"}{" "}
                            USDT
                        </div>
                    </div>

                    <button type="submit" style={styles.submit}>
                        {side === "buy" ? "Buy" : "Sell"}
                    </button>
                </form>
            </div>
        </div>
    );
}
