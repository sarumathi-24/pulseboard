# Listing Manager Database

Week 6 Day 26 project: practice PostgreSQL basics.

## Goal

This project teaches:

- why backend memory is not enough
- tables, rows, and columns
- primary key IDs
- schema thinking
- seed data

## Database Name

```txt
listing_manager
```

## Files

```txt
backend/schema.sql - creates the table structure
backend/seed.sql   - adds starter data
backend            - Express and PostgreSQL code
frontend           - React code
```

Run `schema.sql` first, then run `seed.sql`.

## Create Database

```powershell
psql -U postgres -c "CREATE DATABASE listing_manager;"
```

## Run Schema File

```powershell
cd backend
psql -U postgres -d listing_manager -f schema.sql
```

## Run Seed File

```powershell
cd backend
psql -U postgres -d listing_manager -f seed.sql
```

## Check Output

```powershell
psql -U postgres -d listing_manager -c "SELECT * FROM student_details;"
```

Expected idea:

```txt
The terminal should show the rows from student_details.
```

## Important Notes

- A table stores data.
- A row is one full record.
- A column is one type of data.
- The `id` column is the primary key.
- Seed data means starter data for testing.

## Week 6 Day 28

Day 28 adds a React form that saves a new record into PostgreSQL.

Focus:

- collect form data in React
- send data to a `POST /students` endpoint
- validate required fields
- insert a record with SQL `INSERT`
- show confirmation after save
- refresh the list after saving

Do not use yet:

- authentication
- file uploads
- complex form builders
- advanced database relations

## Important Day 28 Schema Note

The `id` column is now created by PostgreSQL:

```sql
id SERIAL PRIMARY KEY
```

This means the React form only needs:

```txt
name
email
```

## Run Backend

From the main project folder:

```powershell
cd backend
npm.cmd run dev
```

## Run Frontend

From the main project folder:

```powershell
cd frontend
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1
```

## Test Backend POST

Keep the backend running, then open another terminal and run:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:5000/students" -ContentType "application/json" -Body '{"name":"New Student","email":"new@example.com"}'
```

## Check All Students

```powershell
Invoke-RestMethod "http://localhost:5000/students"
```

## Week 6 Day 29

Day 29 adds edit and delete behavior for database records.

Focus:

- edit an existing record
- update PostgreSQL through a `PUT /students/:id` route
- delete a record through a `DELETE /students/:id` route
- show a delete confirmation before removing data
- handle failed requests clearly
- refetch the list after update or delete

Do not use yet:

- authentication
- user-owned data
- admin roles
- advanced authorization

Test update:

```powershell
Invoke-RestMethod -Method Put -Uri "http://localhost:5000/students/1" -ContentType "application/json" -Body '{"name":"Updated Student","email":"updated@example.com"}'
```

Test delete:

```powershell
Invoke-RestMethod -Method Delete -Uri "http://localhost:5000/students/1"
```

## Week 6 Day 30

Day 30 cleans up the admin-style CRUD screen.

Focus:

- complete create, read, update, and delete flow
- clear validation messages
- empty state when no records exist
- saving and deleting button states
- refetch after save, update, or delete
- simple project cleanup

Do not use yet:

- authentication
- user-owned records
- admin roles
- advanced authorization

Final run steps:

```powershell
cd backend
npm.cmd run dev
```

In another terminal:

```powershell
cd frontend
npm.cmd run build
npm.cmd run preview -- --host 127.0.0.1
```

Open:

```txt
http://127.0.0.1:4173
```

Final checkpoint:

```txt
Add a student
Edit that student
Delete a test student
See clear success or error messages
```
