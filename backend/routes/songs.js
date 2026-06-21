const express = require("express");
const router = express.Router();
const db = require("../db");

// 1) Everything about a song by name
// GET /api/songs/search?name=Jotheyali
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;
    const result = await db.query(
      `
            SELECT 
                s.title, s.title_kn,
                m.name AS movie, m.name_kn AS movie_kannada,
                m.year AS movie_year, m.language, m.director,
                l.language AS lyrics_language, l.content AS lyrics,
                STRING_AGG(DISTINCT p.name || ' (' || sp.role || ')', ', ') AS song_crew
            FROM songs s
            JOIN movies m       ON s.movie_id = m.id
            JOIN lyrics l       ON s.id = l.song_id
            JOIN song_people sp ON s.id = sp.song_id
            JOIN people p       ON sp.person_id = p.id
            WHERE LOWER(s.title) = LOWER($1)
            GROUP BY s.id, s.title, s.title_kn, m.name, m.name_kn,
                     m.year, m.language, m.director, l.language, l.content
            ORDER BY l.language
        `,
      [name],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2) All songs by movie
// GET /api/songs/by-movie?name=Mungaru Male
router.get("/by-movie", async (req, res) => {
  try {
    const { name } = req.query;
    const result = await db.query(
      `
            SELECT
                s.title, s.title_kn,
                STRING_AGG(p.name, ', ') FILTER (WHERE sp.role = 'singer')   AS singers,
                STRING_AGG(p.name, ', ') FILTER (WHERE sp.role = 'lyricist') AS lyricists,
                STRING_AGG(p.name, ', ') FILTER (WHERE sp.role = 'musician') AS musicians
            FROM songs s
            JOIN movies m       ON s.movie_id = m.id
            JOIN song_people sp ON s.id = sp.song_id
            JOIN people p       ON sp.person_id = p.id
            WHERE LOWER(m.name) = LOWER($1)
            GROUP BY s.id, s.title, s.title_kn
            ORDER BY s.title
        `,
      [name],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3) All songs by singer
// GET /api/songs/by-singer?name=Sonu Nigam
router.get("/by-singer", async (req, res) => {
  try {
    const { name } = req.query;
    const result = await db.query(
      `
            SELECT
                s.title, s.title_kn,
                m.name AS movie, m.year AS movie_year
            FROM songs s
            JOIN movies m       ON s.movie_id = m.id
            JOIN song_people sp ON s.id = sp.song_id
            JOIN people p       ON sp.person_id = p.id
            WHERE LOWER(p.name) = LOWER($1)
              AND sp.role = 'singer'
            ORDER BY m.year DESC, s.title
        `,
      [name],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4) All songs by actor/actress
// GET /api/songs/by-actor?name=Ganesh
router.get("/by-actor", async (req, res) => {
  try {
    const { name } = req.query;
    const result = await db.query(
      `
            SELECT
                s.title, s.title_kn,
                m.name AS movie, m.year AS movie_year,
                mp.character AS played_character,
                mp.role AS actor_type, mp.is_lead
            FROM songs s
            JOIN movies m        ON s.movie_id = m.id
            JOIN movie_people mp ON m.id = mp.movie_id
            JOIN people p        ON mp.person_id = p.id
            WHERE LOWER(p.name) = LOWER($1)
              AND mp.role IN ('actor', 'actress')
            ORDER BY m.year DESC, s.title
        `,
      [name],
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
