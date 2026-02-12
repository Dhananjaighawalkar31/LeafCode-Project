const express = require("express");
const cors = require("cors");
const pool = require("./db"); // PostgreSQL connection

const app = express();

// ✅ Middlewares
app.use(cors());
app.use(express.json());

// ✅ Serve static files (IMAGES)
app.use(express.static("public"));

// ✅ Test route (optional but useful)
app.get("/", (req, res) => {
  res.send("🚀 LeafCode Backend Running");
});

// ✅ Get all courses with tutor info
app.get("/api/courses", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        courses.id,
        courses.title,
        courses.description,
        courses.price,
        courses.level,
        courses.thumbnail,
        tutors.name,
        tutors.avatar
      FROM courses
      JOIN tutors 
      ON courses.tutor_id = tutors.id
      ORDER BY courses.id
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Courses API Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Get all tutors
app.get("/api/tutors", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM tutors ORDER BY id
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Tutors API Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Start server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
