import React from "react";

// A simple coin icon renderer
export default function CoinIcon({ symbol, size = 32 }) {
    // Common icons — you can add more as needed
    const icons = {
        BTC: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
        ETH: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
        BNB: "https://cryptologos.cc/logos/bnb-bnb-logo.png",
        SOL: "https://cryptologos.cc/logos/solana-sol-logo.png",
        XRP: "https://cryptologos.cc/logos/xrp-xrp-logo.png",
        USDT: "https://cryptologos.cc/logos/tether-usdt-logo.png",
    };

    const iconUrl = icons[symbol?.toUpperCase()] || "https://cryptologos.cc/logos/default-logo.png";

    return (
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <img
                src={iconUrl}
                alt={symbol}
                width={size}
                height={size}
                style={{ borderRadius: "50%" }}
            />
            <span style={{ fontWeight: 500 }}>{symbol?.toUpperCase()}</span>
        </div>
    );
}
