export const rentals = [
  {
    id: 'sunny-loft',
    title: 'Sunny Downtown Loft',
    city: 'Chennai',
    type: 'Apartment',
    rent: 28000,
    bedrooms: 1,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    tags: ['Near metro', 'Furnished', 'Bright rooms'],
    description:
      'A compact city loft for students or young professionals who want easy access to offices, cafes, and transit.',
  },
  {
    id: 'garden-home',
    title: 'Garden Side Family Home',
    city: 'Coimbatore',
    type: 'House',
    rent: 42000,
    bedrooms: 3,
    isAvailable: false,
    image:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80',
    tags: ['Garden', 'Parking', 'Quiet area'],
    description:
      'A calm house with outdoor space, parking, and a layout that works well for a small family.',
  },
  {
    id: 'studio-nook',
    title: 'Compact Studio Nook',
    city: 'Chennai',
    type: 'Studio',
    rent: 18000,
    bedrooms: 1,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    tags: ['Budget pick', 'Work desk', 'Walkable'],
    description:
      'A simple studio with the essentials for someone who wants a lower-rent place near daily needs.',
  },
  {
    id: 'lakeview-flat',
    title: 'Lakeview Two Bedroom Flat',
    city: 'Coimbatore',
    type: 'Apartment',
    rent: 35000,
    bedrooms: 2,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80',
    tags: ['Lake view', 'Balcony', 'Security'],
    description:
      'A two bedroom flat with a balcony view and a practical setup for roommates or a small family.',
  },
  {
    id: 'metro-shared-flat',
    title: 'Metro Shared Flat',
    city: 'Chennai',
    type: 'Shared',
    rent: 14000,
    bedrooms: 1,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80',
    tags: ['Shared kitchen', 'Near metro', 'Student friendly'],
    description:
      'A budget shared flat for someone who wants lower rent and easy access to daily transport.',
  },
  {
    id: 'tech-park-apartment',
    title: 'Tech Park Apartment',
    city: 'Chennai',
    type: 'Apartment',
    rent: 52000,
    bedrooms: 2,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
    tags: ['Near offices', 'Gym', 'Power backup'],
    description:
      'A modern apartment close to office hubs, with useful amenities for working professionals.',
  },
  {
    id: 'heritage-row-house',
    title: 'Heritage Row House',
    city: 'coimbatore',
    type: 'House',
    rent: 30000,
    bedrooms: 2,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=900&q=80',
    tags: ['Calm street', 'Porch', 'Family friendly'],
    description:
      'A neat row house in a quieter area, good for renters who want more space than a flat.',
  },
  {
    id: 'hitech-studio',
    title: 'Hitech Studio Suite',
    city: 'coimbatore',
    type: 'Studio',
    rent: 24000,
    bedrooms: 1,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    tags: ['Work desk', 'Compact', 'Lift access'],
    description:
      'A compact studio with a work corner, good for a single renter who wants a simple setup.',
  },
  {
    id: 'coastal-villa',
    title: 'Coastal Villa Stay',
    city: 'Kochi',
    type: 'House',
    rent: 60000,
    bedrooms: 3,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    tags: ['Balcony', 'Parking', 'Sea breeze'],
    description:
      'A larger home with outdoor space, useful for families who want a relaxed coastal location.',
  },
  {
    id: 'work-corner-flat',
    title: 'Work Corner Flat',
    city: 'Coimbatore',
    type: 'Apartment',
    rent: 26000,
    bedrooms: 2,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80',
    tags: ['Work desk', 'Balcony', 'Quiet area'],
    description:
      'A practical flat with a small work corner and a quiet layout for remote work days.',
  },
  {
    id: 'budget-room',
    title: 'Budget Single Room',
    city: 'kochi',
    type: 'Shared',
    rent: 9000,
    bedrooms: 1,
    isAvailable: true,
    image:
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80',
    tags: ['Budget pick', 'Walkable', 'Simple setup'],
    description:
      'A simple single room for renters who mainly need a clean and affordable place to stay.',
  },
]

export const cities = ['All', ...new Set(rentals.map((rental) => rental.city))]
export const rentalTypes = ['All', ...new Set(rentals.map((rental) => rental.type))]
