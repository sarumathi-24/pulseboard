
import cors from "cors";
import express from "express";
import bcrypt from "bcrypt";
import pool from "./db.js";
import jwt from "jsonwebtoken";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      error: "Token is required",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Invalid or expired token",
    });
  }
}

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
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        error: "Name, email and password are required",
      });
    }

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        error: "Email already exists",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
      [name, email, passwordHash]
    );

    res.status(201).json({
      message: "Signup successful",
      user: result.rows[0],
    });

  } catch (error) {
    console.error("Signup Error:", error.message);
    res.status(500).json({
      error: "Could not signup",
    });
  }
});
app.post("/login", async (req, res) => {
  try {
    const email = req.body.email?.trim();
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email and password are required",
      });
    }
     

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        error: "Invalid email or password",
      });
    }

    const user = result.rows[0];

const isPasswordCorrect = await bcrypt.compare(
  password,
  user.password_hash
);

if (!isPasswordCorrect) {
  return res.status(400).json({
    error: "Invalid email or password",
  });
}
const token = jwt.sign(
  { userId: user.id },
  process.env.JWT_SECRET,
  { expiresIn: "1h" }
);

res.json({
  message: "Login successful",
  token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
  },
});
  } catch (error) {
    console.error("Login Error:", error.message);
    res.status(500).json({
      error: "Could not login",
    });
  }
  
});
app.get("/me", async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        error: "Token is required",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );
    console.log(decoded);

    const result = await pool.query(
      "SELECT id, name, email FROM users WHERE id = $1",
      [decoded.userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        error: "User not found",
      });
    }

    res.json({
      user: result.rows[0],
    });
  } catch (error) {
    res.status(401).json({
      error: "Invalid or expired token",
    });
  }
});
app.post("/saved-listings", requireAuth, async (req, res) => {
  try {
    const title = req.body.title?.trim();
    const location = req.body.location?.trim();

    if (!title || !location) {
      return res.status(400).json({
        error: "Title and location are required",
      });
    }

    const result = await pool.query(
      `INSERT INTO saved_listings (user_id, title, location)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, title, location, created_at`,
      [req.userId, title, location]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Save listing error:", error.message);
    res.status(500).json({
      error: "Could not save listing",
    });
  }
});

app.delete("/saved-listings/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;

    const listingCheck = await pool.query(
      "SELECT id, user_id FROM saved_listings WHERE id = $1",
      [id]
    );

    if (listingCheck.rows.length === 0) {
      return res.status(404).json({
        error: "Saved listing not found",
      });
    }

    if (listingCheck.rows[0].user_id !== req.userId) {
      return res.status(403).json({
        error: "You are not allowed to delete this listing",
      });
    }

    const result = await pool.query(
      `DELETE FROM saved_listings
       WHERE id = $1
       RETURNING id, title, location`,
      [id]
    );

    res.json({
      message: "Listing removed",
      listing: result.rows[0],
    });
  } catch (error) {
    console.error("Delete saved listing error:", error.message);
    res.status(500).json({
      error: "Could not remove listing",
    });
  }
});

app.get("/saved-listings", requireAuth, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, user_id, title, location, created_at
       FROM saved_listings
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.userId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Fetch saved listings error:", error.message);
    res.status(500).json({
      error: "Could not fetch saved listings",
    });
  }
});
app.put("/saved-listings/:id", requireAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const title = req.body.title?.trim();
    const location = req.body.location?.trim();

    if (!title || !location) {
      return res.status(400).json({
        error: "Title and location are required",
      });
    }

    const listingCheck = await pool.query(
      "SELECT id, user_id FROM saved_listings WHERE id = $1",
      [id]
    );

    if (listingCheck.rows.length === 0) {
      return res.status(404).json({
        error: "Saved listing not found",
      });
    }

    if (listingCheck.rows[0].user_id !== req.userId) {
      return res.status(403).json({
        error: "You are not allowed to update this listing",
      });
    }

    const result = await pool.query(
      `UPDATE saved_listings
       SET title = $1, location = $2
       WHERE id = $3
       RETURNING id, user_id, title, location, created_at`,
      [title, location, id]
    );

    res.json({
      message: "Listing updated",
      listing: result.rows[0],
    });
  } catch (error) {
    console.error("Update saved listing error:", error.message);
    res.status(500).json({
      error: "Could not update listing",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
