const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { pool } = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "email & password required" });
    const [rows] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (rows.length) return res.status(409).json({ error: "email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const [r] = await pool.query("INSERT INTO users(email, password_hash) VALUES(?,?)", [email, hash]);
    const token = jwt.sign({ id: r.insertId, email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || "7d" });
    res.json({ token });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const [rows] = await pool.query("SELECT id, password_hash FROM users WHERE email=?", [email]);
    if (!rows.length) return res.status(401).json({ error: "invalid credentials" });
    const ok = await bcrypt.compare(password, rows[0].password_hash);
    if (!ok) return res.status(401).json({ error: "invalid credentials" });
    const token = jwt.sign({ id: rows[0].id, email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || "7d" });
    res.json({ token });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
