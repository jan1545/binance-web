const express = require("express");
const { pool } = require("../db");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/submit", auth, async (req, res) => {
  const { type, filename } = req.body || {};
  if (!type) return res.status(400).json({ error: "type required" });
  await pool.query("INSERT INTO kyc_documents(user_id, type, filename) VALUES(?,?,?)",
    [req.user.id, type, filename || null]);
  res.json({ status: "pending" });
});

module.exports = router;
