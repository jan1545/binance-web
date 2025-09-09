const express = require("express");
const { pool } = require("../db");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/spot", auth, async (req, res) => {
  const { symbol, side, price, qty } = req.body || {};
  if (!symbol || !side || !price || !qty) return res.status(400).json({ error: "symbol, side, price, qty required" });
  const [r] = await pool.query(
    "INSERT INTO spot_orders(user_id, symbol, side, price, qty) VALUES(?,?,?,?,?)",
    [req.user.id, symbol, side, price, qty]
  );
  res.json({ id: r.insertId, status: "open" });
});

router.post("/futures", auth, async (req, res) => {
  const { symbol, side, leverage, entry_price, qty } = req.body || {};
  if (!symbol || !side || !leverage || !entry_price || !qty) return res.status(400).json({ error: "symbol, side, leverage, entry_price, qty required" });
  const [r] = await pool.query(
    "INSERT INTO futures_orders(user_id, symbol, side, leverage, entry_price, qty) VALUES(?,?,?,?,?,?)",
    [req.user.id, symbol, side, leverage, entry_price, qty]
  );
  res.json({ id: r.insertId, status: "open" });
});

module.exports = router;
