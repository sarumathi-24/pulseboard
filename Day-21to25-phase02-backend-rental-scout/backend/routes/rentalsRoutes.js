import express from "express";

export function createRentalsRouter(rentals) {
  const router = express.Router();

  router.get("/", (req, res) => {
    res.json({
      count: rentals.length,
      data: rentals,
    });
  });

  router.get("/:id", (req, res) => {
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

  return router;
}
