import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Menu.css';

const Menu = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [balance, setBalance] = useState(null);
    const { darkMode, toggleTheme } = useTheme();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        if (!userId) return;

        fetch(`https://api.barnice.pro/api/wallet/balance?userId=${userId}`)
            .then(res => res.json())
            .then(data => {
                if (data && typeof data.balance === 'number') {
                    setBalance(data.balance.toFixed(2));
                }
            })
            .catch(err => console.error('Balance fetch error:', err));
    }, []);

    return (
        <>
            <button className="binance-toggle" onClick={toggleMenu}>☰</button>

            <div className={`binance-menu ${isOpen ? 'open' : ''}`}>
                <div className="binance-header">
                    <h2>My Exchange</h2>
                    <button className="close-btn" onClick={closeMenu}>✕</button>
                </div>

                <div className="binance-balance">
                    {balance !== null && <p><strong>Balance:</strong> ${balance} USDT</p>}
                    <button className="theme-switch" onClick={toggleTheme}>
                        {darkMode ? '🌙 Dark Mode' : '☀ Light Mode'}
                    </button>
                </div>

                <ul className="binance-links">
                    <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                    <li><Link to="/markets" onClick={closeMenu}>Markets</Link></li>
                    <li><Link to="/trade" onClick={closeMenu}>Trade</Link></li>
                    <li><Link to="/wallet" onClick={closeMenu}>Wallet</Link></li>
                    <li><Link to="/deposit" onClick={closeMenu}>Deposit</Link></li>
                    <li><Link to="/withdraw" onClick={closeMenu}>Withdraw</Link></li>
                    <li><Link to="/earn" onClick={closeMenu}>Earn</Link></li><li><Link to="/assets" onClick={closeMenu}>Assets</Link></li>
                    <li><Link to="/invest" onClick={closeMenu}>Invest</Link></li>
                    <li><Link to="/stake" onClick={closeMenu}>Stake</Link></li>
                    <li><Link to="/kyc" onClick={closeMenu}>KYC</Link></li>
                    <li><Link to="/futures" onClick={closeMenu}>Futures</Link></li>
                    <li><Link to="/settings" onClick={closeMenu}>Settings</Link></li>
                    <li><Link to="/register" onClick={closeMenu} className="pill">Register</Link></li>
                    <li><Link to="/login" onClick={closeMenu} className="pill-outline">Login</Link></li>
                </ul>
            </div>
        </>
    );
};

export default Menu;
