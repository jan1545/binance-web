import React from "react";
import "./settings.css";

const Row = ({ left, right = "", onClick }) => (
    <button className="set-row" onClick={onClick} type="button">
        <span className="set-left">{left}</span>
        <span className="set-right">
            {right}
            <span className="chev">›</span>
        </span>
    </button>
);

export default function Settings() {
    return (
        <div className="set-wrap">
            <header className="set-header">
                <button className="back" onClick={() => history.back()} aria-label="Back">←</button>
                <h1>Settings</h1>
                <div className="spacer" />
            </header>

            <main className="set-main">
                {/* General */}
                <section className="set-card">
                    <h2>General</h2>
                    <div className="set-list">
                        <Row left="Notification Preference" />
                        <Row left="Currency" right="USD" />
                        <Row left="Language" right="English" />
                        <Row left="Withdrawal Address" />
                        <Row left="Using BNB" />
                    </div>
                </section>

                {/* Appearance */}
                <section className="set-card">
                    <h2>Appearance</h2>
                    <div className="set-list">
                        <Row left="Mode & Theme" right="System & Glacier White" />
                        <Row left="Color Preference" />
                        <Row left="Change(%) & Chart Timezone" right="Last 24 hours" />
                    </div>
                </section>

                {/* Payment */}
                <section className="set-card">
                    <h2>Payment</h2>
                    <div className="set-list">
                        <Row left="Payment Currency" right="USD" />
                        <Row left="Payment Methods" />
                    </div>
                </section>

                {/* Others */}
                <section className="set-card">
                    <h2>Others</h2>
                    <div className="set-list">
                        <Row left="Siri Shortcut" />
                        <Row left="Clear Cache" right="202.76 MB" />
                        <Row left="Help & Support" />
                        <Row left="Privacy Center" />
                        <Row left="About Us" />
                        <Row left="Check for updates" right="v3.0.4" />
                    </div>
                </section>
            </main>
        </div>
    );
}
