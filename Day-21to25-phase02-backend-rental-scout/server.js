import express from "express";
import { rentals } from "./src/data/rentals.js";

const app = express();
const PORT = 404;
const inquiries = [];

app.use((req, res, next) => {
  const allowedOrigins = ["http://localhost:5173", "http://127.0.0.1:5173"];
  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Rental Scout API is running",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

app.get("/rentals", (req, res) => {
  res.json({
    count: rentals.length,
    data: rentals,
  });
});

app.get("/rentals/:id", (req, res) => {
  const rentalId = req.params.id;
  const rental = rentals.find((item) => item.id === rentalId);

  if (!rental) {
    return res.status(404).json({
      error: {
        message: "Rental not found",
      },
    });
  }

  res.json({
    data: rental,
  });
});

app.post("/inquiries", (req, res) => {
  const { rentalId, name, email, phone, moveInDate, message } = req.body;

  if (!rentalId || !name || !email || !phone) {
    return res.status(400).json({
      error: {
        message: "Rental, name, email, and phone are required.",
      },
    });
  }

  if (!email.includes("@")) {
    return res.status(400).json({
      error: {
        message: "Please enter a valid email address.",
      },
    });
  }

  if (phone.trim().length < 10) {
    return res.status(400).json({
      error: {
        message: "Please enter at least 10 digits for phone.",
      },
    });
  }

  const rental = rentals.find((item) => item.id === rentalId);

  if (!rental) {
    return res.status(404).json({
      error: {
        message: "Rental not found.",
      },
    });
  }

  const inquiry = {
    id: inquiries.length + 1,
    rentalId,
    name,
    email,
    phone,
    moveInDate,
    message,
  };

  inquiries.push(inquiry);

  res.status(201).json({
    message: "Inquiry submitted successfully.",
    data: inquiry,
  });
});

app.listen(PORT, () => {
  console.log(`Rental Scout API is running on http://localhost:${PORT}`);
});
