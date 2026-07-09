# Future Backend Notes

Rental Scout is frontend-only for this checkpoint.

Later, these parts can move to a backend:

- `src/data/rentals.js` can become a rentals API or database table.
- `savedIds` in `src/App.jsx` can become saved rentals per logged-in user.
- The inquiry form in `src/pages/InquiryPage.jsx` can submit to an applications API.
- Availability can come from live backend data instead of local mock objects.
- Form validation can be repeated on the server for safety.

Current frontend practice:

- React Router routes and route params
- local mock data
- filters and sorting
- temporary saved state
- temporary inquiry confirmation
