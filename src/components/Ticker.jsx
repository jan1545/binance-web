import React from "react";
const COINS = [
  { sym: "BTC", change: -0.85 },
  { sym: "ETH", change: -3.33 },
  { sym: "XRP", change: -0.30 },
  { sym: "USDT", change: 0.01 },
  { sym: "BNB", change: -2.45 },
  { sym: "SOL", change: -4.77 },
];
export default function Ticker() {
  return (
    <div className="ticker">
      {COINS.map(c => (
        <div key={c.sym} className={`tick ${c.change >= 0 ? "up" : "down"}`}>
          <span className="dot" /> {c.sym} {c.change.toFixed(2)}%
        </div>
      ))}
    </div>
  );
}
