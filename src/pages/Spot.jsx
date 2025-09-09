import React, { useEffect, useMemo, useState } from "react";
import ChartPanel from "../components/ChartPanel";

/**
 * Minimal Spot screen
 * - Live last price via Binance stream (default BNBUSDT)
 * - Local order form (no real orders)
 */
const DEFAULT_SYMBOL = "BNBUSDT";

function useLastPrice(symbol) {
    const [price, setPrice] = useState(null);

    useEffect(() => {
        let ws;
        const stream = symbol.toLowerCase() + "@trade";
        try {
            ws = new WebSocket(`wss://stream.binance.com:9443/ws/${stream}`);
            ws.onmessage = (e) => {
                const d = JSON.parse(e.data);
                if (d.p) setPrice(parseFloat(d.p));
            };
        } catch (e) {
            console.error("WS error", e);
        }
        return () => ws && ws.close();
    }, [symbol]);

    return price;
}

export default function Spot() {
    const [symbol, setSymbol] = useState(DEFAULT_SYMBOL);
    const lastPrice = useLastPrice(symbol);
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("Limit");
    const [side, setSide] = useState("BUY");

    const total = useMemo(() => {
        const p = lastPrice ?? 0;
        const a = parseFloat(amount || "0");
        return (p * a) || 0;
    }, [lastPrice, amount]);

    const submit = () => {
        alert(`${side} ${amount || 0} ${symbol.replace("USDT", "")} at ~${lastPrice?.toFixed(2) || "--"} USDT (demo only)`);
    };

    return (
        <div className="page spot">
            <h2>Spot</h2>

            <div className="grid">
                <div className="panel book">
                    <div className="pair">{symbol}</div>
                    <div className="last">
                        <div className="px">{lastPrice ? lastPrice.toFixed(2) : "—"}</div>
                        <div className="sub">≈ USDT</div>
                    </div>
                    <div className="hint">Live price via Binance stream</div>
                </div>

                <div className="panel form">
                    <div className="tabs">
                        <button className={side === "BUY" ? "on" : ""} onClick={() => setSide("BUY")}>Buy</button>
                        <button className={side === "SELL" ? "on" : ""} onClick={() => setSide("SELL")}>Sell</button>
                    </div>

                    <label>Type</label>
                    <select value={type} onChange={e => setType(e.target.value)}>
                        <option>Limit</option>
                        <option>Market</option>
                    </select>

                    <label>Symbol</label>
                    <input value={symbol} onChange={e => setSymbol(e.target.value.toUpperCase())} />

                    <label>Amount ({symbol.replace("USDT", "")})</label>
                    <input inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} />

                    <div className="row">
                        <div className="muted">Total (USDT)</div>
                        <div className="strong">{total.toFixed(2)}</div>
                    </div>

                    <button className={side === "BUY" ? "buy" : "sell"} onClick={submit}>
                        {side === "BUY" ? "Buy" : "Sell"} {symbol.replace("USDT", "")}
                    </button>
                </div>
            </div>

            <style jsx>{`
        .grid{display:grid;grid-template-columns:1fr 420px;gap:16px}
        .panel{background:#1f2430;border:1px solid #2b3140;border-radius:12px;padding:16px}
        .book .pair{opacity:.8;margin-bottom:6px}
        .last{display:flex;align-items:baseline;gap:10px}
        .last .px{font-size:32px;font-weight:800}
        .hint{opacity:.6;margin-top:8px}
        .form{display:flex;flex-direction:column;gap:10px}
        .tabs{display:flex;gap:8px;margin-bottom:6px}
        .tabs button{flex:1;border-radius:10px;padding:10px 0;border:1px solid #2b3140;background:#2b3140;cursor:pointer}
        .tabs .on{background:#30a46c;border-color:#30a46c;color:#000;font-weight:700}
        label{opacity:.8;margin-top:4px}
        input, select{background:#10141f;border:1px solid #2b3140;color:#fff;border-radius:8px;padding:10px}
        .row{display:flex;justify-content:space-between;align-items:center;margin:8px 0}
        .strong{font-weight:700}
        button.buy{background:#30a46c;color:#000;border:none;padding:12px;border-radius:10px;font-weight:800;cursor:pointer}
        button.sell{background:#d84e4e;color:#fff;border:none;padding:12px;border-radius:10px;font-weight:800;cursor:pointer}
        @media (max-width:1000px){.grid{grid-template-columns:1fr}}
      `}</style>
        </div>
    );
}
