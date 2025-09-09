const express = require("express");
const { pool } = require("../db");
const auth = require("../middleware/auth");
const router = express.Router();

router.get("/me", auth, async (req, res) => {
  const [rows] = await pool.query("SELECT id, email, kyc_status, balance_usdt, created_at FROM users WHERE id=?", [req.user.id]);
  res.json(rows[0] || null);
});

module.exports = router;
