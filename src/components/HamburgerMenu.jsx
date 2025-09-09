import React, { useState } from 'react';
import './HamburgerMenu.css';
import { Link } from 'react-router-dom';

const HamburgerMenu = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <button onClick={() => setOpen(!open)} className="menu-toggle">☰</button>
            {open && (
                <nav className="menu">
                    <ul>
                        <li><Link to="/deposit">Deposit</Link></li>
                        <li><Link to="/withdraw">Withdraw</Link></li>
                        <li><Link to="/earn">Earn</Link></li>
                        <li><Link to="/markets">Markets</Link></li>
                        <li><Link to="/trade">Trade</Link></li>
                        <li><Link to="/wallet">Wallet</Link></li>
                        <li><Link to="/futures">Futures</Link></li>
                    </ul>
                </nav>
            )}
        </div>
    );
};

export default HamburgerMenu;
