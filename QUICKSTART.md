# WAPE ERP Backend - Quick Start Guide

Get up and running in 5 minutes.

## Prerequisites

- Node.js 16+ installed
- PostgreSQL 12+ (local or via Docker)
- npm or pnpm package manager

## Option 1: Quick Start with Docker

Fastest way to get running (requires Docker and Docker Compose):

```bash
# Clone the project
git clone <repository-url>
cd wape-erp-backend

# Start everything with Docker
docker-compose up -d

# The API will be running at http://localhost:3001
# API Docs available at http://localhost:3001/api/docs
```

Done! Your backend is running. Skip to [Testing the API](#testing-the-api) section.

## Option 2: Local Development Setup

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Setup Database

**Option A: Using Docker for PostgreSQL Only**
```bash
docker run --name wape-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=wape_erp \
  -p 5432:5432 \
  -d postgres:15-alpine
```

**Option B: Using Local PostgreSQL**
```bash
# Create database
createdb wape_erp

# Create user (optional)
createuser wape_user
```

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/wape_erp
NODE_ENV=development
JWT_SECRET=dev-secret-key-change-in-production
PORT=3001
```

### 4. Run Migrations

```bash
npm run migration:run
```

### 5. Start Development Server

```bash
npm run start:dev
```

The API will start at `http://localhost:3001`

## Testing the API

### 1. View API Documentation

Open your browser: `http://localhost:3001/api/docs`

You'll see the interactive Swagger documentation where you can test endpoints.

### 2. Register a User

```bash
curl -X POST http://localhost:3001/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

Response:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "employee"
  }
}
```

### 3. Use the Access Token

Copy the `accessToken` and use it for authenticated requests:

```bash
curl -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  http://localhost:3001/v1/users
```

### 4. Check API Health

```bash
curl http://localhost:3001/api/health
```

Response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.45
}
```

## Running Tests

### Unit Tests
```bash
npm test
```

### Test with Coverage
```bash
npm run test:cov
```

### E2E Tests
```bash
npm run test:e2e
```

### Watch Mode (Re-run on Changes)
```bash
npm run test:watch
```

## Common Commands

```bash
npm start              # Start production server
npm run start:dev      # Start with auto-reload
npm run build          # Build for production
npm run lint           # Run ESLint
npm test               # Run unit tests
npm run test:e2e       # Run E2E tests
npm run migration:run  # Run database migrations
```

## Project Structure

```
src/
├── modules/           # Feature modules (auth, users, projects, etc.)
├── entities/          # Database entities
├── common/            # Shared filters, guards, decorators
├── config/            # Configuration files
└── main.ts            # Application entry point

test/
├── *.spec.ts          # Unit tests
└── *.e2e-spec.ts      # E2E tests
```

## Useful Resources

- **API Guide**: `API_GUIDE.md` - Detailed examples for each endpoint
- **Testing Guide**: `TESTING.md` - How to write and run tests
- **Deployment Guide**: `DEPLOYMENT.md` - How to deploy to production
- **Full README**: `README.md` - Complete documentation
- **Swagger Docs**: http://localhost:3001/api/docs - Interactive API explorer

## Troubleshooting

### Port 3001 Already in Use
```bash
# Use a different port
PORT=3002 npm run start:dev
```

### Database Connection Error
Check your `.env` file and ensure PostgreSQL is running:
```bash
# Check if database exists
psql -l

# Check if you can connect
psql -U postgres -d wape_erp
```

### Migration Errors
```bash
# Revert and try again
npm run migration:revert
npm run migration:run
```

### JWT Secret Not Set
Make sure `JWT_SECRET` is in your `.env` file:
```
JWT_SECRET=your-secret-key-here
```

## Next Steps

1. **Create a project**: POST `/v1/projects`
2. **Create tasks**: POST `/v1/tasks`
3. **Manage finances**: POST `/v1/finance/invoices`
4. **Track inventory**: POST `/v1/stock`
5. **Explore the API**: Visit Swagger docs at `/api/docs`

## Database Access

To access the database directly:

```bash
# Using Docker
docker exec -it wape_postgres psql -U postgres -d wape_erp

# Using local PostgreSQL
psql -U postgres -d wape_erp
```

Useful SQL queries:
```sql
-- See all users
SELECT id, email, first_name, role FROM users;

-- See all projects
SELECT id, name, status, budget FROM projects;

-- See task stats
SELECT COUNT(*), status FROM tasks GROUP BY status;
```

## Connecting to Frontend

When you build a frontend application, configure it to use:

```
API_URL=http://localhost:3001
```

Example with fetch:
```javascript
const response = await fetch('http://localhost:3001/v1/users', {
  headers: {
    'Authorization': `Bearer ${accessToken}`
  }
});
```

## Stopping the Application

```bash
# Stop local server
Ctrl+C

# Stop Docker containers
docker-compose down
```

## Getting Help

- Check the logs: `npm run start:dev` shows all logs
- Read the API docs: http://localhost:3001/api/docs
- Review test examples: Check `test/` directory
- Consult README.md for complete documentation

---

**You now have a fully functional ERP backend running!**

Start exploring by visiting `http://localhost:3001/api/docs`
