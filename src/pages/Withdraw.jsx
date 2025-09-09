import React, { useState, useEffect } from 'react';

const Withdraw = () => {
    const [userId, setUserId] = useState(localStorage.getItem('userId') || '');
    const [amount, setAmount] = useState('');
    const [history, setHistory] = useState([]);

    const handleWithdraw = async () => {
        const res = await fetch('https://api.barnice.pro/api/wallet/withdraw', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, amount })
        });
        const result = await res.json();
        alert(result.status || result.error);
        fetchHistory(); // Refresh history after withdrawal
    };

    const fetchHistory = async () => {
        const res = await fetch(`https://api.barnice.pro/api/wallet/history?userId=${userId}`);
        const data = await res.json();
        setHistory(data.filter(tx => tx.type === 'withdraw'));
    };

    useEffect(() => {
        if (userId) {
            fetchHistory(); // Fetch history on component mount and whenever userId changes
        }
    }, [userId]);

    return (
        <div className="wallet-page">
            <h2>Withdraw Funds</h2>
            <input
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
            />
            <button onClick={handleWithdraw}>Submit</button>

            <h3>Withdrawal History</h3>
            <ul className="tx-list">
                {history.map((tx, i) => (
                    <li key={i}>
                        -${tx.amount} on {new Date(tx.timestamp).toLocaleString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Withdraw;
