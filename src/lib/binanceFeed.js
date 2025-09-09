// src/lib/binanceFeed.js

/**
 * Subscribe to Binance miniTicker for a single symbol.
 * Example symbol: "BTCUSDT"
 * Returns an unsubscribe function.
 */
export function subscribeMiniTicker(symbol, onPrice) {
    const stream = `${String(symbol).toLowerCase()}@miniTicker`;
    const url = `wss://stream.binance.com:9443/ws/${stream}`;

    let ws;
    try {
        ws = new WebSocket(url);
    } catch (e) {
        console.error("WS open error:", e);
        return () => { };
    }

    ws.onmessage = (ev) => {
        try {
            const msg = JSON.parse(ev.data);
            // miniTicker last price is "c"
            const p = Number(msg?.c);
            if (!Number.isNaN(p)) onPrice(p);
        } catch (e) {
            console.error("WS parse error:", e);
        }
    };

    ws.onerror = (e) => console.error("WS error:", e);

    return () => {
        try { ws && ws.close(); } catch { }
    };
}

/**
 * Optional: subscribe to kline (candles)
 * interval example: "1m", "5m", "1h"
 */
export function subscribeKline(symbol, interval, onCandle) {
    const stream = `${String(symbol).toLowerCase()}@kline_${interval}`;
    const url = `wss://stream.binance.com:9443/ws/${stream}`;
    let ws;
    try {
        ws = new WebSocket(url);
    } catch (e) {
        console.error("WS open error:", e);
        return () => { };
    }

    ws.onmessage = (ev) => {
        try {
            const msg = JSON.parse(ev.data);
            if (msg?.k) onCandle(msg.k); // k = candle payload
        } catch (e) {
            console.error("WS parse error:", e);
        }
    };

    ws.onerror = (e) => console.error("WS error:", e);

    return () => {
        try { ws && ws.close(); } catch { }
    };
}

/**
 * Optional: subscribe to depth (order book, 100ms)
 */
export function subscribeDepth(symbol, onDepth) {
    const stream = `${String(symbol).toLowerCase()}@depth@100ms`;
    const url = `wss://stream.binance.com:9443/ws/${stream}`;
    let ws;
    try {
        ws = new WebSocket(url);
    } catch (e) {
        console.error("WS open error:", e);
        return () => { };
    }

    ws.onmessage = (ev) => {
        try {
            const msg = JSON.parse(ev.data);
            if (msg?.b || msg?.a) onDepth({ bids: msg.b, asks: msg.a });
        } catch (e) {
            console.error("WS parse error:", e);
        }
    };

    ws.onerror = (e) => console.error("WS error:", e);

    return () => {
        try { ws && ws.close(); } catch { }
    };
}
