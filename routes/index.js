const express = require("express");
const router = express.Router();
const db = require("../db/connection");

// Home
router.get("/", (req, res) => {
  
  const scores = db.prepare(`
    SELECT username, best_time
    FROM users
    ORDER BY best_time ASC
    LIMIT 10
  `).all();
  
  res.render("index", { scores });
});

// Save score
router.post("/score", (req, res) => {
  const { username, time } = req.body;
  const userId = req.cookies.userId;

  try {
    db.prepare(`
      INSERT INTO users (user_id, username, best_time)
      VALUES (?, ?, ?)

      ON CONFLICT(user_id)
      DO UPDATE SET
        username = excluded.username,
        best_time = MIN(best_time, excluded.best_time)
    `).run(userId, username, time);

    res.json({ success: true });

  } catch (err) {
    if (err.message.includes("UNIQUE constraint failed: users.username")) {
      res.status(400).json({
        success: false,
        message: "Username already taken"
      });
    } else {
      console.error(err);
      res.sendStatus(500);
    }
  }
});

module.exports = router;