import React, { useState, useEffect } from 'react';

const Deposit = () => {
    const [userId, setUserId] = useState(localStorage.getItem('userId') || '');
    const [amount, setAmount] = useState('');
    const [history, setHistory] = useState([]);

    const handleDeposit = async () => {
        const res = await fetch('https://api.barnice.pro/api/wallet/deposit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, amount })
        });
        const result = await res.json();
        alert(result.status || result.error);
        fetchHistory();
    };

    const fetchHistory = async () => {
        const res = await fetch(`https://api.barnice.pro/api/wallet/history?userId=${userId}`);
        const data = await res.json();
        setHistory(data.filter(tx => tx.type === 'deposit'));
    };

    useEffect(() => {
        if (userId) fetchHistory();
    }, [userId]);

    return (
        <div className="wallet-page">
            <h2>Deposit Funds</h2>
            <input
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
            />
            <button onClick={handleDeposit}>Submit</button>

            <h3>Deposit History</h3>
            <ul className="tx-list">
                {history.map((tx, i) => (
                    <li key={i}>
                        +${tx.amount} on {new Date(tx.timestamp).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Deposit;
