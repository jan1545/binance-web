// src/pages/Wallet.jsx
import React, { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

const NETWORKS = [
    { key: "bep20", label: "BEP20 (Binance Smart Chain)", prefix: "" },
    { key: "erc20", label: "ERC20 (Ethereum)", prefix: "" },
    { key: "trc20", label: "TRC20 (Tron)", prefix: "" },
];

// If you have a real address per network, put them here (or fetch from backend)
const DEMO_ADDRESSES = {
    bep20: "0x71a995518763f9ecc47ce8a70d46424ca227e9ee",
    erc20: "0xde0B295669a9FD93d5F28D9Ec85E40f4cb697BAe",
    trc20: "TQ5WJ45vRz2wWc9Yq4t8J2L3bZ1jS7oYb1",
};

export default function Wallet() {
    const [net, setNet] = useState("bep20");
    const address = useMemo(() => DEMO_ADDRESSES[net], [net]);
    const [qr, setQr] = useState("");
    const [copied, setCopied] = useState(false);

    // Make QR when network/address changes
    useEffect(() => {
        QRCode.toDataURL(address, { margin: 1, width: 640 })
            .then(setQr)
            .catch((e) => console.error("QR error:", e));
    }, [address]);

    const copyAddress = async () => {
        try {
            await navigator.clipboard.writeText(address);
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
        } catch (e) {
            console.error(e);
            alert("Copy failed. Long-press to copy manually.");
        }
    };

    const downloadQR = () => {
        const a = document.createElement("a");
        a.href = qr;
        a.download = `${net}-deposit-qr.png`;
        a.click();
    };

    return (
        <div style={styles.page}>
            {/* Header */}
            <div style={styles.topbar}>
                <button onClick={() => history.back()} style={styles.iconBtn} aria-label="Back">←</button>
                <h2 style={styles.title}>Deposit USDT</h2>
                <div style={{ display: "flex", gap: 12 }}>
                    <button style={styles.iconBtn} title="Help">?</button>
                    <button style={styles.iconBtn} title="History">⏱</button>
                </div>
            </div>

            {/* QR area */}
            <div style={styles.centerBox}>
                {!!qr && <img src={qr} alt="Deposit QR" style={styles.qr} />}
                <button style={styles.linkBtn} onClick={() => alert("Personal info is hidden in this demo.")}>
                    View personal info
                </button>
            </div>

            {/* Network + address card */}
            <div style={styles.card}>
                <div style={styles.rowBetween}>
                    <div>
                        <div style={styles.label}>Network</div>
                        <div style={styles.netName}>{NETWORKS.find((n) => n.key === net)?.label}</div>
                    </div>
                    <select
                        value={net}
                        onChange={(e) => setNet(e.target.value)}
                        style={styles.select}
                    >
                        {NETWORKS.map((n) => (
                            <option key={n.key} value={n.key}>{n.label}</option>
                        ))}
                    </select>
                </div>

                <div style={{ height: 12 }} />

                <div style={styles.label}>Deposit address</div>
                <div style={styles.addrRow}>
                    <code style={styles.addrText}>{address}</code>
                    <button style={styles.copyBtn} onClick={copyAddress}>{copied ? "Copied" : "Copy"}</button>
                </div>

                <button style={styles.moreBtn} onClick={() => alert("More details coming soon")}>
                    More details ▾
                </button>
            </div>

            {/* Bottom action */}
            <div style={{ height: 16 }} />
            <button style={styles.primary} onClick={downloadQR}>Save or share address</button>

            <div style={{ height: 60 }} />
        </div>
    );
}

/* ---------- inline styles to match the mobile/desktop look ---------- */
const styles = {
    page: {
        minHeight: "100vh",
        background: "#ffffff",
        color: "#0b0b0c",
        padding: "8px 14px 24px",
        maxWidth: 860,
        margin: "0 auto",
    },
    topbar: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 56,
    },
    title: { margin: 0, fontSize: 20, fontWeight: 700 },
    iconBtn: {
        border: "none",
        background: "transparent",
        fontSize: 18,
        width: 36,
        height: 36,
        borderRadius: 18,
        cursor: "pointer",
    },
    centerBox: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: 6,
    },
    qr: { width: 240, height: 240, objectFit: "contain" },
    linkBtn: {
        marginTop: 10,
        background: "transparent",
        border: "none",
        color: "#2b6ef6",
        fontWeight: 600,
        cursor: "pointer",
    },
    card: {
        marginTop: 16,
        background: "#f7f7f8",
        borderRadius: 14,
        padding: 16,
        border: "1px solid #ececee",
    },
    rowBetween: { display: "flex", alignItems: "center", justifyContent: "space-between" },
    label: { fontSize: 12, color: "#666", marginBottom: 6 },
    netName: { fontSize: 16, fontWeight: 600 },
    select: {
        border: "1px solid #e1e2e6",
        borderRadius: 10,
        padding: "8px 10px",
        background: "#fff",
        fontSize: 14,
    },
    addrRow: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "#fff",
        border: "1px solid #e1e2e6",
        borderRadius: 12,
        padding: "10px 12px",
    },
    addrText: {
        fontSize: 14,
        wordBreak: "break-all",
        flex: 1,
    },
    copyBtn: {
        background: "#0b0b0c",
        color: "#fff",
        border: "none",
        borderRadius: 10,
        padding: "8px 10px",
        cursor: "pointer",
        fontWeight: 600,
    },
    moreBtn: {
        marginTop: 10,
        border: "none",
        background: "transparent",
        color: "#6b7280",
        cursor: "pointer",
        fontSize: 14,
    },
    primary: {
        width: "100%",
        background: "#0b0b0c",
        color: "#fff",
        border: "none",
        borderRadius: 12,
        padding: "14px 16px",
        fontSize: 16,
        fontWeight: 700,
        cursor: "pointer",
    },
};
