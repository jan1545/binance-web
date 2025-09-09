const express = require("express");
const { pool } = require("../db");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/deposits", auth, async (req, res) => {
  const { currency, amount, txid } = req.body || {};
  if (!currency || !amount) return res.status(400).json({ error: "currency & amount required" });
  const [r] = await pool.query(
    "INSERT INTO deposits(user_id, currency, amount, txid, status) VALUES(?,?,?,?,?)",
    [req.user.id, currency, amount, txid || null, "pending"]
  );
  res.json({ id: r.insertId, status: "pending" });
});

router.post("/withdrawals", auth, async (req, res) => {
  const { currency, amount, address } = req.body || {};
  if (!currency || !amount || !address) return res.status(400).json({ error: "currency, amount, address required" });
  const [r] = await pool.query(
    "INSERT INTO withdrawals(user_id, currency, amount, address, status) VALUES(?,?,?,?,?)",
    [req.user.id, currency, amount, address, "pending"]
  );
  res.json({ id: r.insertId, status: "pending" });
});

module.exports = router;
