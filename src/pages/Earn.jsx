import React, { useState, useEffect } from 'react';

const Earn = () => {
    const [adminKey, setAdminKey] = useState(localStorage.getItem('adminKey') || '');
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);

    const runAccrual = async () => {
        if (!adminKey) {
            alert("Admin key is missing.");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch(`https://api.barnice.pro/api/admin/run-accrual?key=${adminKey}`, {
                method: 'POST'
            });

            if (!res.ok) {
                const error = await res.json();
                alert(`Error: ${error.error || 'Unknown error'}`);
                setLoading(false);
                return;
            }

            const result = await res.json();
            alert(`Total credited: ${result.totalCredited}`);
            fetchHistory();
        } catch (err) {
            console.error("Accrual error:", err);
            alert("Failed to run accrual.");
        } finally {
            setLoading(false);
        }
    };

    const fetchHistory = async () => {
        const userId = localStorage.getItem('userId');
        if (!userId) return;

        try {
            const res = await fetch(`https://api.barnice.pro/api/wallet/history?userId=${userId}`);
            const data = await res.json();
            setHistory(data.filter(tx => tx.type === 'earn'));
        } catch (err) {
            console.error("History fetch error:", err);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return (
        <div className="wallet-page">
            <h2>Run Profit Accrual</h2>
            <button onClick={runAccrual} disabled={loading}>
                {loading ? 'Running...' : 'Run Accrual'}
            </button>

            <h3>Earnings History</h3>
            <ul className="tx-list">
                {history.length === 0 ? (
                    <li>No earnings yet.</li>
                ) : (
                    history.map((tx, i) => (
                        <li key={i}>+${tx.amount} on {new Date(tx.timestamp).toLocaleString()}</li>
                    ))
                )}
            </ul>
        </div>
    );
};

export default Earn;
