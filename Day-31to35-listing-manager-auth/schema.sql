CREATE TABLE Student_details(
    id SERIAL PRIMARY KEY,
    names TEXT not null,
    email TEXT not null,
    dept TEXT not null,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);