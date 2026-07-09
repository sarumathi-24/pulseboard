export function validateInquiry(inquiry) {
  const { rentalId, name, email, phone } = inquiry;

  if (!rentalId || !name || !email || !phone) {
    return "Rental, name, email, and phone are required.";
  }

  if (!email.includes("@")) {
    return "Please enter a valid email address.";
  }

  if (phone.trim().length < 10) {
    return "Please enter at least 10 digits for phone.";
  }

  return "";
}
