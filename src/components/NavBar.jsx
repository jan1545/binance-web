import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaChartLine, FaExchangeAlt, FaWallet, FaList } from "react-icons/fa";

import "./NavBar.css"; // optional styles file

export default function NavBar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="nav-item">
                <FaHome />
                <span>Home</span>
            </NavLink>

            <NavLink to="/markets" className="nav-item">
                <FaChartLine />
                <span>Markets</span>
            </NavLink>

            <NavLink to="/trade" className="nav-item">
                <FaExchangeAlt />
                <span>Trade</span>
            </NavLink>

            <NavLink to="/wallet" className="nav-item">
                <FaWallet />
                <span>Wallet</span>
            </NavLink>

            <NavLink to="/orders" className="nav-item">
                <FaList />
                <span>Orders</span>
            </NavLink>
        </nav>
    );
}
