import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { query } from './db.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 4000
const jwtSecret = process.env.JWT_SECRET || 'dev_secret'

app.use(cors())
app.use(express.json())

function createToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, isAdmin: user.is_admin },
    jwtSecret,
    { expiresIn: '1d' },
  )
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization

  if (!header) {
    return res.status(401).json({ message: 'Login required' })
  }

  try {
    const token = header.replace('Bearer ', '')
    req.user = jwt.verify(token, jwtSecret)
    next()
  } catch {
    res.status(401).json({ message: 'Invalid token' })
  }
}

function requireAdmin(req, res, next) {
  if (!req.user?.isAdmin) {
    return res.status(403).json({ message: 'Admin only' })
  }

  next()
}

app.get('/api/health', (req, res) => {
  res.json({ message: 'Rental Scout API is running' })
})

app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email, and password are required' })
  }

  const passwordHash = await bcrypt.hash(password, 10)
  const result = await query(
    'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, is_admin',
    [name, email, passwordHash],
  )

  const user = result.rows[0]
  res.status(201).json({ user, token: createToken(user) })
})

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' })
  }

  const result = await query('SELECT * FROM users WHERE email = $1', [email])
  const user = result.rows[0]

  if (!user || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ message: 'Invalid email or password' })
  }

  res.json({
    user: { id: user.id, name: user.name, email: user.email, is_admin: user.is_admin },
    token: createToken(user),
  })
})

app.get('/api/rentals', async (req, res) => {
  const result = await query('SELECT * FROM rentals ORDER BY id')
  res.json(result.rows)
})

app.get('/api/rentals/:id', async (req, res) => {
  const result = await query('SELECT * FROM rentals WHERE id = $1', [req.params.id])

  if (!result.rows[0]) {
    return res.status(404).json({ message: 'Rental not found' })
  }

  res.json(result.rows[0])
})

app.post('/api/favorites/:rentalId', requireAuth, async (req, res) => {
  await query(
    'INSERT INTO favorites (user_id, rental_id) VALUES ($1, $2) ON CONFLICT DO NOTHING',
    [req.user.id, req.params.rentalId],
  )

  res.status(201).json({ message: 'Saved to favorites' })
})

app.get('/api/me/favorites', requireAuth, async (req, res) => {
  const result = await query(
    `SELECT rentals.*
     FROM favorites
     JOIN rentals ON rentals.id = favorites.rental_id
     WHERE favorites.user_id = $1
     ORDER BY favorites.created_at DESC`,
    [req.user.id],
  )

  res.json(result.rows)
})

app.post('/api/requests', requireAuth, async (req, res) => {
  const { rentalId, message } = req.body

  if (!rentalId || !message) {
    return res.status(400).json({ message: 'Rental and message are required' })
  }

  const result = await query(
    'INSERT INTO requests (user_id, rental_id, message) VALUES ($1, $2, $3) RETURNING *',
    [req.user.id, rentalId, message],
  )

  res.status(201).json(result.rows[0])
})

app.get('/api/me/requests', requireAuth, async (req, res) => {
  const result = await query(
    `SELECT requests.*, rentals.title
     FROM requests
     JOIN rentals ON rentals.id = requests.rental_id
     WHERE requests.user_id = $1
     ORDER BY requests.created_at DESC`,
    [req.user.id],
  )

  res.json(result.rows)
})

app.post('/api/admin/rentals', requireAuth, requireAdmin, async (req, res) => {
  const { title, city, rent, bedrooms, description, imageUrl } = req.body

  if (!title || !city || !rent || !bedrooms || !description) {
    return res.status(400).json({ message: 'All rental fields are required' })
  }

  const result = await query(
    `INSERT INTO rentals (title, city, rent, bedrooms, description, image_url)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [title, city, rent, bedrooms, description, imageUrl || null],
  )

  res.status(201).json(result.rows[0])
})

app.put('/api/admin/rentals/:id', requireAuth, requireAdmin, async (req, res) => {
  const { title, city, rent, bedrooms, description, imageUrl } = req.body

  if (!title || !city || !rent || !bedrooms || !description) {
    return res.status(400).json({ message: 'All rental fields are required' })
  }

  const result = await query(
    `UPDATE rentals
     SET title = $1, city = $2, rent = $3, bedrooms = $4, description = $5, image_url = $6
     WHERE id = $7
     RETURNING *`,
    [title, city, rent, bedrooms, description, imageUrl || null, req.params.id],
  )

  if (!result.rows[0]) {
    return res.status(404).json({ message: 'Rental not found' })
  }

  res.json(result.rows[0])
})

app.delete('/api/requests/:requestId', requireAuth, async (req, res) => {
  await query(
    'DELETE FROM requests WHERE id = $1 AND user_id = $2',
    [req.params.requestId, req.user.id],
  )

  res.json({ message: 'Request removed' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Server error' })
})

app.listen(port, () => {
  console.log(`Rental Scout API running on http://localhost:${port}`)
})
