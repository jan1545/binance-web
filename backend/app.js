// app.js — YourExchange backend (Express + MySQL)
// ------------------------------------------------

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');

// ----- CONFIG -----
const PORT = Number(process.env.PORT || 5000);
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

// CORS (allow multiple origins via comma list or allow all in dev)
const allowed =
    (process.env.CORS_ORIGIN && process.env.CORS_ORIGIN.split(',').map(s => s.trim())) || true;

// ----- APP (define FIRST) -----
const app = express();
app.use(cors({ origin: allowed, credentials: true }));
app.use(express.json()); // REQUIRED to read JSON body

// ----- DB POOL -----
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'barnice_user',
    password: process.env.DB_PASS || 'BarnicePass123!',
    database: process.env.DB_NAME || 'barnice_pro',
    waitForConnections: true,
    connectionLimit: 10,
    namedPlaceholders: true,
    charset: 'utf8mb4_general_ci',
});

// Helper to run a simple query and ensure the pool works
async function pingDb() {
    const [rows] = await pool.query('SELECT 1 AS ok');
    return rows?.[0]?.ok === 1;
}

// Ensure schema (idempotent)
async function ensureSchema() {
    // DB must exist already if user doesn’t have CREATE DATABASE permission
    await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT UNSIGNED NOT NULL AUTO_INCREMENT,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

// ----- AUTH MIDDLEWARE -----
function auth(req, res, next) {
    const hdr = req.headers.authorization || '';
    const token = hdr.startsWith('Bearer ') ? hdr.slice(7) : null;
    if (!token) return res.status(401).json({ ok: false, message: 'Missing token' });
    try {
        req.user = jwt.verify(token, JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ ok: false, message: 'Invalid token' });
    }
}

// ----- ROUTES -----

// Health/status
app.get('/api/status', async (req, res) => {
    try {
        const dbOk = await pingDb();
        return res.json({ ok: true, up: true, db: dbOk, message: 'Backend is running' });
    } catch (e) {
        return res.status(500).json({ ok: false, up: true, db: false, message: e.message });
    }
});

// Register
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ ok: false, message: 'email and password are required' });
        }
        const hash = await bcrypt.hash(password, 10);
        await pool.query(
            'INSERT INTO users (email, password_hash) VALUES (:email, :hash)',
            { email, hash }
        );
        return res.status(201).json({ ok: true, message: 'registered' });
    } catch (e) {
        // duplicate email
        if (e && e.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ ok: false, message: 'email already exists' });
        }
        return res.status(500).json({ ok: false, message: e.message });
    }
});

// Login
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body || {};
        if (!email || !password) {
            return res.status(400).json({ ok: false, message: 'email and password are required' });
        }
        const [rows] = await pool.query('SELECT * FROM users WHERE email = :email LIMIT 1', { email });
        const user = rows[0];
        if (!user) return res.status(401).json({ ok: false, message: 'invalid credentials' });

        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) return res.status(401).json({ ok: false, message: 'invalid credentials' });

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '12h' });
        return res.json({ ok: true, token });
    } catch (e) {
        return res.status(500).json({ ok: false, message: e.message });
    }
});

// Example protected route
app.get('/api/me', auth, async (req, res) => {
    const [rows] = await pool.query('SELECT id, email, created_at FROM users WHERE id = :id', {
        id: req.user.id,
    });
    return res.json({ ok: true, user: rows[0] || null });
});

// ----- STARTUP -----
(async () => {
    try {
        await ensureSchema();
        app.listen(PORT, () => {
            console.log(`✅ API listening on http://localhost:${PORT}`);
        });
    } catch (e) {
        console.error('Startup error:', e);
        process.exit(1);
    }
})();
