const express = require("express");
const pool = require("./db");

const router = express.Router();

router.post("/import/google-drive", async (req, res) => {
  const { folderUrl } = req.body;
  // import-service ko trigger karega (later via HTTP / queue)
  res.json({ message: "Import started", folderUrl });
});

router.get("/images", async (req, res) => {
  const result = await pool.query("SELECT * FROM images ORDER BY created_at DESC");
  res.json(result.rows);
});

module.exports = router;
