const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /api/people?role=singer  → list all singers (or any role)
router.get("/", async (req, res) => {
  try {
    const { role } = req.query;
    const result = await db.query(
      `
            SELECT DISTINCT p.id, p.name, p.name_kn
            FROM people p
            JOIN song_people sp ON p.id = sp.person_id
            WHERE LOWER(sp.role) = LOWER($1)
            ORDER BY p.name
        `,
      [role || "singer"],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
