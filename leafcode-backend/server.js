// const express = require("express");
// const cors = require("cors");
// const pool = require("./db");

// const app = express();

// // ✅ Middlewares
// app.use(cors());
// app.use(express.json());

// // ✅ Static folder for images
// app.use(express.static("public"));

// // ✅ Root test
// app.get("/", (req, res) => {
//   res.send("🚀 LeafCode Backend Running");
// });

// // ✅ Courses API
// app.get("/api/courses", async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT
//   c.id,
//   c.title,
//   c.description,
//   c.price,
//   c.level,
//   c.thumbnail,
//   c.category,
//   t.name,
//   t.avatar,
//   t.bio
// FROM courses c
// JOIN tutors t ON c.tutor_id = t.id;

//     `);

//     res.json(result.rows);
//   } catch (err) {
//     console.error("Courses API Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ✅ Tutors API
// app.get("/api/tutors", async (req, res) => {
//   try {
//     const result = await pool.query(`
//       SELECT * FROM tutors ORDER BY id
//     `);

//     res.json(result.rows);
//   } catch (err) {
//     console.error("Tutors API Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ✅ Start server
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static images
app.use(express.static("public"));

// Test route
app.get("/", (req, res) => {
  res.send("🚀 LeafCode Backend Running");
});

// Courses API
app.get("/api/courses", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        c.id,
        c.title,
        c.description,
        c.price,
        c.level,
        c.thumbnail,
        c.category,
        t.name,
        t.avatar,
        t.bio
      FROM courses c
      JOIN tutors t ON c.tutor_id = t.id;
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Courses API Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Tutors API
app.get("/api/tutors", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT * FROM tutors ORDER BY id
    `);

    res.json(result.rows);
  } catch (err) {
    console.error("Courses API Error:", err.message);
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
