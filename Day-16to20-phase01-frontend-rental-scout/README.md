# Rental Scout

Rental Scout is a frontend-only React Router practice app.

## Current checkpoint

Goal: plan the app shape and build the routed skeleton.

Pages:

- `HomePage` - intro screen with links into the app
- `BrowsePage` - local rental list with simple filters
- `SavedPage` - rentals saved by the user during this session
- `DetailsPage` - one rental found by route param
- `InquiryPage` - simple controlled form with a local confirmation

Data shape:

```js
{
  id: 'sunny-loft',
  title: 'Sunny Downtown Loft',
  city: 'Chennai',
  type: 'Apartment',
  rent: 28000,
  bedrooms: 1,
  image: 'image-url',
  tags: ['Near metro', 'Furnished'],
  description: 'Short listing description',
}
```

Folder structure:

- `src/App.jsx` - route setup and shared saved rental state
- `src/components/` - reusable UI pieces
- `src/pages/` - route-level page components
- `src/data/` - local mock rental data

Run it:

```bash
npm run dev
```

Learn this topic by tracing one flow at a time:

1. Click `Browse` and see how `/browse` loads `BrowsePage`.
2. Click a card and see how `/rentals/:rentalId` loads `DetailsPage`.
3. Save a rental and notice that `savedIds` lives in `App.jsx`.
4. Open `Saved` and see how that page filters rentals using `savedIds`.
5. Open `Inquiry / Apply` and see how form state changes as you type.
