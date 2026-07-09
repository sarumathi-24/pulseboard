
import cors from "cors";
import express from "express";
import pool from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/students", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, dept FROM student_details ORDER BY id"
    );
    

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching students:", error.message);
    res.status(500).json({ error: "Could not fetch students" });
  }
});

app.get("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "SELECT id, name, email,dept FROM student_details WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error fetching student:", error.message);
    res.status(500).json({ error: "Could not fetch student" });
  }
});

app.post("/students", async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const dept =req.body.dept?.trim();

    if (!name || !email || !dept) {
      return res.status(400).json({ error: "Name, email, and dept are required" });
    }

    const result = await pool.query(
      "INSERT INTO student_details (name, email, dept) VALUES ($1, $2,$3) RETURNING id, name, email, dept",
      [name, email,dept]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating student:", error.message);
    res.status(500).json({ error: "Could not create student" });
  }
});

app.put("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const dept = req.body.dept?.trim();

    if (!name || !email || !dept) {
      return res.status(400).json({ error: "Name, email, and dept are required" });
    }

    const result = await pool.query(
      "UPDATE student_details SET name = $1, email = $2, dept = $3 WHERE id = $4 RETURNING id, name, email,dept",
      [name, email,dept, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating student:", error.message);
    res.status(500).json({ error: "Could not update student" });
  }
});

app.delete("/students/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM student_details WHERE id = $1 RETURNING id, name, email, dept",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found" });
    }

    res.json({ message: "Student deleted", student: result.rows[0] });
  } catch (error) {
    console.error("Error deleting student:", error.message);
    res.status(500).json({ error: "Could not delete student" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
