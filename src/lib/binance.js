const BASE = "https://api.binance.com";

export const kLines = async (symbol = "BTCUSDT", interval = "1m", limit = 60) => {
    try {
        const r = await fetch(`${BASE}/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`);
        return await r.json();
    } catch {
        return [];
    }
};

export const symbol24H = async (symbol = "BTCUSDT") => {
    try {
        const r = await fetch(`${BASE}/api/v3/ticker/24hr?symbol=${symbol}`);
        return await r.json();
    } catch {
        return { lastPrice: "0", priceChangePercent: "0" };
    }
};

export const wsTicker = (symbol = "btcusdt", onMsg = () => { }) => {
    const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol}@ticker`);
    ws.onmessage = (e) => onMsg(JSON.parse(e.data));
    return ws;
};

export const wsDepth = (symbol = "btcusdt", onMsg = () => { }) => {
    const ws = new WebSocket(`wss://stream.binance.com:9443/ws/${symbol}@depth@100ms`);
    ws.onmessage = (e) => onMsg(JSON.parse(e.data));
    return ws;
};
