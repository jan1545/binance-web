// pages/futures.jsx

import React, { useState } from "react";
import "./Futures.css"; // We'll use external CSS for exact styling

const Futures = () => {
    const [leverage, setLeverage] = useState(20);

    return (
        <div className="futures-container">
            {/* Tabs */}
            <div className="futures-tabs">
                <button className="tab active">USDⓈ-M</button>
                <button className="tab">COIN-M</button>
                <button className="tab">Options</button>
            </div>

            {/* Restriction Notice */}
            <div className="futures-alert">
                ⚠ Your access to Binance Futures services has been restricted. <br />
                For more information, please contact our customer support team.
            </div>

            {/* Order Form */}
            <div className="order-form">
                <div className="order-header">
                    <span>Avbl</span> <b>0.00 USDT</b>
                </div>

                <div className="order-field">
                    <label>Type</label>
                    <select>
                        <option>Market</option>
                        <option>Limit</option>
                    </select>
                </div>

                <div className="order-field">
                    <label>Price</label>
                    <input type="text" placeholder="Market Price" disabled />
                </div>

                <div className="order-field">
                    <label>Amount (BTC)</label>
                    <input type="number" placeholder="--" />
                </div>

                <div className="order-options">
                    <label>
                        <input type="checkbox" /> TP/SL
                    </label>
                    <label>
                        <input type="checkbox" defaultChecked /> Reduce Only
                    </label>
                </div>

                {/* Leverage */}
                <div className="leverage-box">
                    <span>{leverage}x</span>
                    <button onClick={() => setLeverage(leverage + 1)}>+</button>
                    <button onClick={() => setLeverage(leverage - 1)}>-</button>
                </div>

                {/* Buy / Sell Buttons */}
                <div className="order-buttons">
                    <button className="buy-btn">Buy/Long</button>
                    <button className="sell-btn">Sell/Short</button>
                </div>
            </div>

            {/* Tabs Below */}
            <div className="futures-footer-tabs">
                <button>Positions (0)</button>
                <button>Open Orders (0)</button>
                <button>Futures Grid</button>
            </div>

            {/* Footer Notice */}
            <div className="footer-alert">
                ⚠ Data lost due to malfunction, please refresh the page.
            </div>

            {/* Bottom Nav */}
            <div className="bottom-nav">
                <button>🏠 Home</button>
                <button>📈 Markets</button>
                <button>🔄 Trade</button>
                <button className="active">📊 Futures</button>
                <button>💼 Assets</button>
            </div>
        </div>
    );
};

export default Futures;
