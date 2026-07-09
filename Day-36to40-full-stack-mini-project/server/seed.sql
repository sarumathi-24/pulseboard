INSERT INTO users (name, email, password_hash, is_admin)
VALUES
  ('Admin User', 'admin@rentalscout.test', '$2b$10$BmaCCSDPvWmYekt5J5jhL.z/RLKpDlnLtu.mV.fTKKgJ72AtcOSsq', true);

INSERT INTO rentals (title, city, rent, bedrooms, description, image_url)
VALUES
  ('Sunny Studio Near Metro', 'Chennai', 12000, 1, 'Compact studio with good light, close to public transport.', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80'),
  ('Family Apartment With Balcony', 'Bengaluru', 26000, 2, 'Two bedroom apartment with balcony, parking, and nearby shops.', 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80'),
  ('Quiet Work From Home Flat', 'Hyderabad', 18000, 1, 'Peaceful rental with fast internet access and a small work corner.', 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80');
