# Shopping API (TypeScript + Express + Postgres)

## Setup

1. Install dependencies
```bash
yarn
# or
npm install
```

2. Provide environment variables - copy `.env.example` -> `.env` and edit values.

3. Start Postgres (docker-compose or local). Example docker-compose:
```yaml
version: "3"
services:
  db:
    image: postgres:15
    ports:
     - "5432:5432"
    environment:
      POSTGRES_PASSWORD: password
      POSTGRES_DB: shopping
```

4. Run DB migrations (SQL files are in `db/migrations`). Use psql to execute `up` migrations or use db-migrate if configured.

5. Build & run:
```bash
yarn build
yarn start
# or during development
yarn watch
```

6. Run tests:
```bash
yarn test
```

## Ports

- Backend: from `.env` `PORT` (default 3000)
- Database: default Postgres 5432

See `REQUIREMENTS.md` for API routes and DB schema.
