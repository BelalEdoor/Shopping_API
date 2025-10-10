# REQUIREMENTS

## Database schema (Postgres)

Tables:
- users
  - id SERIAL PRIMARY KEY
  - email VARCHAR(255) UNIQUE NOT NULL
  - password VARCHAR(255) NOT NULL -- bcrypt hashed
  - name VARCHAR(255)
  - created_at TIMESTAMP DEFAULT now()

- products
  - id SERIAL PRIMARY KEY
  - name VARCHAR(255) NOT NULL
  - description TEXT
  - price NUMERIC(10,2) NOT NULL
  - qty INTEGER DEFAULT 0
  - created_at TIMESTAMP DEFAULT now()

- orders
  - id SERIAL PRIMARY KEY
  - user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
  - status VARCHAR(50) DEFAULT 'pending'
  - total NUMERIC(10,2) NOT NULL DEFAULT 0
  - created_at TIMESTAMP DEFAULT now()

- order_products (join table)
  - id SERIAL PRIMARY KEY
  - order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE
  - product_id INTEGER REFERENCES products(id) ON DELETE CASCADE
  - quantity INTEGER NOT NULL
  - unit_price NUMERIC(10,2) NOT NULL

## RESTful routes (high level)

Auth:
- POST /auth/register  -> register user (returns JWT)
- POST /auth/login     -> login (returns JWT)

Users:
- GET /users           -> list users (protected)
- GET /users/:id       -> get user (protected)
- GET /users/:id/purchases -> last 5 purchases (protected)
- PUT /users/:id       -> update user (protected)
- DELETE /users/:id    -> delete user (protected)

Products:
- GET /products
- GET /products/:id
- POST /products       -> create (protected)
- PUT /products/:id    -> update (protected)
- DELETE /products/:id -> delete (protected)
- GET /products/popular -> top 5 popular (by order count)

Orders:
- GET /orders          -> list orders (protected)
- GET /orders/:id      -> get order (protected)
- POST /orders         -> create order (protected)
- PUT /orders/:id      -> update status (protected)
- DELETE /orders/:id   -> delete (protected)

All protected routes require Authorization: Bearer <token>

JWTs:
- issued on register/login
- validated on protected routes

