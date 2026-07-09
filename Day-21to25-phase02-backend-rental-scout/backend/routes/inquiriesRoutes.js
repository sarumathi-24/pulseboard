import express from "express";
import { validateInquiry } from "../helpers/inquiryValidation.js";

export function createInquiriesRouter(rentals, inquiries) {
  const router = express.Router();

  router.post("/", (req, res) => {
    const validationError = validateInquiry(req.body);

    if (validationError) {
      return res.status(400).json({
        error: {
          message: validationError,
        },
      });
    }

    const { rentalId, name, email, phone, moveInDate, message } = req.body;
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

  return router;
}
