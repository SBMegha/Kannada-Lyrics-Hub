const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /api/movies  → list all movies
router.get("/", async (req, res) => {
  try {
    const result = await db.query(`
            SELECT id, name, name_kn, year, language, director
            FROM movies
            ORDER BY year DESC
        `);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/movies/:id  → single movie with all songs
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await db.query(`SELECT * FROM movies WHERE id = $1`, [id]);
    const songs = await db.query(
      `SELECT id, title, title_kn FROM songs WHERE movie_id = $1`,
      [id],
    );
    const cast = await db.query(
      `
            SELECT p.name, p.name_kn, mp.role, mp.character, mp.is_lead
            FROM movie_people mp
            JOIN people p ON mp.person_id = p.id
            WHERE mp.movie_id = $1
            ORDER BY mp.is_lead DESC, mp.role
        `,
      [id],
    );

    res.json({
      ...movie.rows[0],
      songs: songs.rows,
      cast: cast.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
