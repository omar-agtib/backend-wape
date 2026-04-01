# WAPE ERP Backend - NestJS API

A robust, scalable, and well-tested NestJS backend for the WAPE ERP system with PostgreSQL integration, JWT authentication, and comprehensive role-based access control.

## Features

- **NestJS Framework** - Modern TypeScript framework with dependency injection
- **PostgreSQL Database** - Reliable relational database with TypeORM ORM
- **JWT Authentication** - Secure token-based authentication with refresh tokens
- **Role-Based Access Control (RBAC)** - Granular permission management
- **Comprehensive Testing** - Unit tests, integration tests, and E2E tests
- **Swagger API Documentation** - Auto-generated API docs
- **Error Handling** - Centralized exception handling
- **Input Validation** - DTO-based validation with class-validator
- **TypeScript** - Full type safety across the codebase

## Project Structure

```
src/
├── config/              # Configuration files
├── entities/            # TypeORM entities (database models)
├── modules/
│   ├── auth/           # Authentication module (JWT, login, register)
│   ├── users/          # User management
│   ├── projects/       # Project management
│   ├── tasks/          # Task management
│   ├── personnel/      # Personnel assignments
│   ├── articles/       # Project articles/documentation
│   ├── finance/        # Invoice and financial tracking
│   ├── stock/          # Inventory management
│   └── subscriptions/  # Subscription management
├── app.module.ts       # Root application module
├── app.controller.ts   # Health check endpoint
└── main.ts            # Application entry point

test/
├── users.service.spec.ts        # User service unit tests
├── auth.service.spec.ts         # Auth service unit tests
├── projects.service.spec.ts     # Projects service unit tests
├── auth.e2e-spec.ts            # End-to-end authentication tests
└── jest-e2e.json               # E2E test configuration
```

## Database Schema

### Core Entities

1. **User** - System users with roles (admin, manager, employee, viewer)
2. **Project** - Projects with status tracking and budgets
3. **Task** - Tasks within projects with priority and status
4. **PersonnelAssignment** - Employee department and salary information
5. **ProjectArticle** - Documentation and articles for projects
6. **Invoice** - Invoices with line items and payment tracking
7. **StockItem** - Inventory items with quantity tracking
8. **StockMovement** - Record of stock movements (inbound/outbound)
9. **Attachment** - Files attached to projects or tasks
10. **Subscription** - Organization subscription plans

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or pnpm

### Installation

1. **Clone the repository** (if using git)
```bash
git clone <repository-url>
cd wape-erp-backend
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Edit `.env` and configure:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=wape_erp
JWT_SECRET=your_super_secret_key_change_this
```

4. **Create database**
```bash
createdb wape_erp
```

5. **Run database migrations**
```bash
pnpm run migration:run
```

6. **Start the development server**
```bash
pnpm run start:dev
```

The API will be available at `http://localhost:3001`
Swagger documentation at `http://localhost:3001/api/docs`

## API Endpoints

### Authentication
- `POST /v1/auth/register` - Register new user
- `POST /v1/auth/login` - Login and get access token
- `POST /v1/auth/refresh` - Refresh access token
- `GET /v1/auth/validate` - Validate current token
- `POST /v1/auth/logout` - Logout (invalidate token)

### Users
- `POST /v1/users` - Create user (admin only)
- `GET /v1/users` - List all users
- `GET /v1/users/:id` - Get user by ID
- `PATCH /v1/users/:id` - Update user
- `DELETE /v1/users/:id` - Delete user (admin only)
- `GET /v1/users/profile/me` - Get current user profile
- `GET /v1/users/search/:query` - Search users

### Projects
- `POST /v1/projects` - Create project
- `GET /v1/projects` - List projects
- `GET /v1/projects/:id` - Get project details
- `PATCH /v1/projects/:id` - Update project
- `DELETE /v1/projects/:id` - Delete project
- `PATCH /v1/projects/:id/progress` - Update project progress

### Tasks
- `POST /v1/tasks` - Create task
- `GET /v1/tasks` - List tasks
- `GET /v1/tasks/:id` - Get task details
- `GET /v1/tasks/assigned/me` - Get my assigned tasks
- `PATCH /v1/tasks/:id` - Update task
- `DELETE /v1/tasks/:id` - Delete task
- `PATCH /v1/tasks/:id/status` - Update task status

### Finance
- `POST /v1/finance/invoices` - Create invoice
- `GET /v1/finance/invoices` - List invoices
- `GET /v1/finance/invoices/:id` - Get invoice details
- `PATCH /v1/finance/invoices/:id` - Update invoice
- `DELETE /v1/finance/invoices/:id` - Delete invoice

### Stock
- `POST /v1/stock/items` - Create stock item
- `GET /v1/stock/items` - List stock items
- `GET /v1/stock/items/low-stock` - Get low stock items
- `POST /v1/stock/movements` - Record stock movement

## Testing

### Run Unit Tests
```bash
pnpm run test
```

### Run Tests in Watch Mode
```bash
pnpm run test:watch
```

### Generate Coverage Report
```bash
pnpm run test:cov
```

### Run E2E Tests
```bash
pnpm run test:e2e
```

## Code Quality

### Format Code
```bash
pnpm run format
```

### Run Linter
```bash
pnpm run lint
```

## Database Migrations

### Generate New Migration
```bash
pnpm run migration:generate -- -n MigrationName
```

### Create Empty Migration
```bash
pnpm run migration:create -- -n MigrationName
```

### Run Migrations
```bash
pnpm run migration:run
```

### Revert Last Migration
```bash
pnpm run migration:revert
```

## Authentication & Authorization

### JWT Token Structure
```json
{
  "sub": "user-id",
  "email": "user@example.com",
  "role": "employee",
  "iat": 1234567890,
  "exp": 1234571490
}
```

### User Roles
- **ADMIN** - Full system access, user management
- **MANAGER** - Project management, team oversight
- **EMPLOYEE** - Can create and manage their own tasks
- **VIEWER** - Read-only access

### Protected Routes
All endpoints under `/v1/*` require JWT authentication via:
```
Authorization: Bearer <your_access_token>
```

## Error Handling

API errors follow standard HTTP status codes:
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate data)
- `500` - Internal Server Error

Error Response Format:
```json
{
  "statusCode": 400,
  "message": "Error message",
  "error": "Bad Request"
}
```

## Production Deployment

### Build for Production
```bash
pnpm run build
```

### Start Production Server
```bash
pnpm run start:prod
```

### Environment Configuration
Update `.env` for production:
```
NODE_ENV=production
DB_HOST=prod-db-host
DB_SSL=true
JWT_SECRET=very_long_random_string_for_production
```

## Docker Support (Optional)

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN pnpm install --prod
COPY dist ./dist
EXPOSE 3001
CMD ["node", "dist/main"]
```

Build and run:
```bash
docker build -t wape-erp-backend .
docker run -p 3001:3001 --env-file .env wape-erp-backend
```

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Make your changes following the project structure
3. Write tests for new functionality
4. Format code (`pnpm run format`)
5. Lint your code (`pnpm run lint`)
6. Commit changes (`git commit -m 'Add amazing feature'`)
7. Push to branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## Code Standards

- **Naming**: Use camelCase for variables/functions, PascalCase for classes/entities
- **Modules**: Group related functionality in feature modules
- **Services**: Keep business logic in services, not controllers
- **DTOs**: Validate all inputs with DTOs
- **Tests**: Write tests for all services and critical paths
- **Comments**: Document complex logic and non-obvious code

## Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists: `psql -l | grep wape_erp`

### Port Already in Use
```bash
# Kill process using port 3001
lsof -ti:3001 | xargs kill -9
```

### Migration Issues
```bash
# Revert all migrations
pnpm run migration:revert

# Recreate fresh database
dropdb wape_erp
createdb wape_erp
pnpm run migration:run
```

## API Documentation

Full API documentation is available at `/api/docs` when the server is running.

## Support

For issues and questions:
1. Check existing GitHub issues
2. Create a detailed bug report with steps to reproduce
3. Include error logs and environment details

## License

This project is proprietary software for WAPE ERP.

## Next Steps

1. Set up PostgreSQL database
2. Configure environment variables
3. Run `pnpm install` to install dependencies
4. Run migrations to create database schema
5. Start the development server with `pnpm run start:dev`
6. Access Swagger docs at `http://localhost:3001/api/docs`
7. Create your first user and start building!
