const express = require("express");
const { pool } = require("../db");
const auth = require("../middleware/auth");
const router = express.Router();

router.get("/", auth, async (req, res) => {
  const [rows] = await pool.query("SELECT currency, address, balance FROM wallets WHERE user_id=?", [req.user.id]);
  res.json(rows);
});

router.post("/", auth, async (req, res) => {
  const { currency, address } = req.body || {};
  if (!currency) return res.status(400).json({ error: "currency required" });
  await pool.query(
    "INSERT INTO wallets(user_id, currency, address) VALUES(?,?,?) ON DUPLICATE KEY UPDATE address=VALUES(address)",
    [req.user.id, currency, address || null]
  );
  res.json({ ok: true });
});

module.exports = router;
