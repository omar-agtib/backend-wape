# WAPE ERP Backend

A robust, enterprise-grade NestJS backend for the WAPE ERP (Enterprise Resource Planning) system. Built with TypeScript, PostgreSQL, JWT authentication, and comprehensive testing.

## 🚀 Features

- **Authentication & Authorization**: JWT-based authentication with refresh tokens and role-based access control (RBAC)
- **User Management**: Complete user management with roles (admin, manager, employee, viewer)
- **Project Management**: Create, manage, and track projects with real-time progress updates
- **Task Management**: Task creation, assignment, priority management, and status tracking
- **Financial Management**: Invoice generation, payment tracking, and revenue calculations
- **Stock Management**: Inventory tracking with movement history and stock levels
- **Personnel Management**: Employee records, department assignments, and payroll tracking
- **API Documentation**: Auto-generated Swagger/OpenAPI documentation
- **Comprehensive Testing**: Unit tests, integration tests, and E2E tests with Jest
- **Clean Architecture**: Modular structure with services, controllers, and repositories
- **Error Handling**: Global exception filters and standardized error responses
- **Logging**: Winston logger with file and console outputs
- **Database**: PostgreSQL with TypeORM for type-safe database operations

## 📋 Prerequisites

- Node.js >= 16.x
- PostgreSQL >= 13.x (or Neon for serverless PostgreSQL)
- npm or pnpm

## 🛠 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd wape-erp-backend
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Run database migrations**
   ```bash
   pnpm run migration:run
   # or
   npm run migration:run
   ```

5. **Start the development server**
   ```bash
   pnpm run start:dev
   # or
   npm run start:dev
   ```

The application will be available at `http://localhost:3001`
API Documentation: `http://localhost:3001/api/docs`

## 📚 API Endpoints

### Authentication
- `POST /v1/auth/register` - Register a new user
- `POST /v1/auth/login` - Login user
- `POST /v1/auth/refresh` - Refresh access token
- `POST /v1/auth/logout` - Logout user
- `GET /v1/auth/validate` - Validate JWT token

### Users
- `GET /v1/users` - Get all users (paginated)
- `GET /v1/users/:id` - Get user by ID
- `POST /v1/users` - Create new user (admin only)
- `PATCH /v1/users/:id` - Update user
- `DELETE /v1/users/:id` - Delete user (admin only)

### Projects
- `GET /v1/projects` - Get all projects
- `GET /v1/projects/:id` - Get project by ID
- `POST /v1/projects` - Create new project
- `PUT /v1/projects/:id` - Update project
- `DELETE /v1/projects/:id` - Delete project
- `PATCH /v1/projects/:id/progress` - Update project progress

### Tasks
- `GET /v1/tasks` - Get all tasks
- `GET /v1/tasks/:id` - Get task by ID
- `POST /v1/tasks` - Create new task
- `PUT /v1/tasks/:id` - Update task
- `PATCH /v1/tasks/:id/status` - Update task status
- `PATCH /v1/tasks/:id/progress` - Update task progress
- `DELETE /v1/tasks/:id` - Delete task

### Finance
- `GET /v1/finance/invoices` - Get all invoices
- `GET /v1/finance/invoices/:id` - Get invoice by ID
- `POST /v1/finance/invoices` - Create invoice
- `PUT /v1/finance/invoices/:id` - Update invoice
- `POST /v1/finance/invoices/:id/payment` - Record payment
- `DELETE /v1/finance/invoices/:id` - Delete invoice

## 🧪 Testing

### Run Unit Tests
```bash
pnpm run test
# or
npm run test
```

### Run Tests in Watch Mode
```bash
pnpm run test:watch
# or
npm run test:watch
```

### Generate Coverage Report
```bash
pnpm run test:cov
# or
npm run test:cov
```

### Run E2E Tests
```bash
pnpm run test:e2e
# or
npm run test:e2e
```

## 📁 Project Structure

```
src/
├── common/
│   ├── decorators/      # Custom decorators
│   ├── filters/         # Global exception filters
│   ├── guards/          # Auth & role guards
│   ├── strategies/      # Passport strategies
│   └── services/        # Logger service
├── config/
│   └── database.config.ts  # TypeORM configuration
├── entities/            # TypeORM entities
├── migrations/          # Database migrations
├── modules/             # Feature modules
│   ├── auth/
│   ├── users/
│   ├── projects/
│   ├── tasks/
│   ├── finance/
│   ├── stock/
│   ├── personnel/
│   ├── articles/
│   └── subscriptions/
├── app.controller.ts    # Root controller
├── app.module.ts        # Root module
└── main.ts              # Application entry point

test/
├── app.e2e-spec.ts      # E2E tests
```

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the access token in the Authorization header:

```bash
Authorization: Bearer <access-token>
```

## 🗄 Database

### Create Migration
```bash
pnpm run migration:generate -- -n MigrationName
# or
npm run migration:generate -- -n MigrationName
```

### Run Migrations
```bash
pnpm run migration:run
# or
npm run migration:run
```

### Revert Last Migration
```bash
pnpm run migration:revert
# or
npm run migration:revert
```

## 📊 Database Schema

The database includes the following main tables:
- `users` - User accounts and authentication
- `projects` - Project management
- `tasks` - Task tracking
- `invoices` - Financial invoicing
- `stocks` - Inventory management
- `personnel` - Employee records
- `subscriptions` - User subscriptions
- `articles` - Knowledge base
- `attachments` - File attachments

## 🚢 Deployment

### Build for Production
```bash
pnpm run build
# or
npm run build
```

### Start Production Server
```bash
pnpm run start:prod
# or
npm run start:prod
```

### Environment Variables for Production
Make sure to set all required environment variables in your production environment:
- `NODE_ENV=production`
- `JWT_SECRET` - Strong, unique secret key
- `DATABASE_URL` - Production database connection string
- `CORS_ORIGIN` - Allowed origins for CORS

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Write tests for new features
4. Submit a pull request

## 📝 License

MIT

## 📧 Support

For issues and questions, please create an issue in the repository.

## 🔄 Development Commands

| Command | Description |
|---------|-------------|
| `start` | Start the server |
| `start:dev` | Start in development mode with hot reload |
| `build` | Build for production |
| `start:prod` | Start production build |
| `lint` | Run ESLint |
| `test` | Run unit tests |
| `test:watch` | Run tests in watch mode |
| `test:cov` | Generate coverage report |
| `test:e2e` | Run E2E tests |
| `migration:generate` | Generate new migration |
| `migration:run` | Run pending migrations |
| `migration:revert` | Revert last migration |

---

**Built with ❤️ using NestJS, TypeScript, and PostgreSQL**
