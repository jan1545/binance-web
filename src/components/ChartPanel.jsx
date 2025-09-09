import React, { useEffect, useRef } from "react";

const ChartPanel = ({ symbol = "BTCUSDT" }) => {
    const container = useRef(null);

    useEffect(() => {
        if (!container.current) return;

        // Clear old widget before rendering new one
        container.current.innerHTML = "";

        const script = document.createElement("script");
        script.src = "https://s3.tradingview.com/tv.js";
        script.async = true;
        script.onload = () => {
            if (window.TradingView) {
                new window.TradingView.widget({
                    container_id: "tradingview_chart",
                    autosize: true,
                    symbol: symbol,
                    interval: "60",
                    timezone: "Etc/UTC",
                    theme: "dark",
                    style: "1",
                    locale: "en",
                    toolbar_bg: "#f1f3f6",
                    enable_publishing: false,
                    hide_top_toolbar: false,
                    allow_symbol_change: true,
                });
            }
        };
        container.current.appendChild(script);
    }, [symbol]);

    return (
        <div
            id="tradingview_chart"
            ref={container}
            style={{ width: "100%", height: "600px" }}
        />
    );
};

export default ChartPanel;
