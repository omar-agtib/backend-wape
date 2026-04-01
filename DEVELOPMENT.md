# Development Guide - WAPE ERP Backend

This guide covers the development setup, testing, and best practices for the WAPE ERP backend.

## 📚 Table of Contents

- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Database Operations](#database-operations)
- [API Development](#api-development)
- [Code Quality](#code-quality)
- [Debugging](#debugging)
- [Performance Optimization](#performance-optimization)
- [Common Issues](#common-issues)

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- PostgreSQL 13+ or Neon account
- Docker (optional, for database)

### Initial Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# 3. Run migrations
pnpm run migration:run

# 4. Seed database (optional)
pnpm run db:seed

# 5. Start development server
pnpm run start:dev
```

The application will start on `http://localhost:3001`
Swagger docs available at `http://localhost:3001/api/docs`

## 📁 Project Structure

```
src/
├── common/
│   ├── decorators/      # @Roles, @CurrentUser, etc.
│   ├── filters/         # Global exception handling
│   ├── guards/          # JWT & roles authentication
│   ├── strategies/      # Passport JWT strategy
│   └── services/        # Logger, utilities
│
├── config/
│   └── database.config.ts  # TypeORM configuration
│
├── entities/            # TypeORM entities
│   ├── user.entity.ts
│   ├── project.entity.ts
│   ├── task.entity.ts
│   └── ...
│
├── migrations/          # Database migrations
│
├── modules/             # Feature modules
│   ├── auth/            # Authentication
│   │   ├── auth.module.ts
│   │   ├── auth.service.ts
│   │   ├── auth.controller.ts
│   │   ├── dtos/
│   │   ├── guards/
│   │   └── *.spec.ts    # Unit tests
│   │
│   ├── users/           # User management
│   ├── projects/        # Project management
│   ├── tasks/           # Task management
│   ├── finance/         # Financial management
│   └── ...
│
├── app.controller.ts    # Root controller
├── app.module.ts        # Root module
└── main.ts              # Entry point

test/
├── app.e2e-spec.ts      # End-to-end tests
└── jest-e2e.json        # E2E test config
```

## 🧪 Testing

### Test Types

1. **Unit Tests** (.spec.ts files)
   - Test individual services and functions
   - Mock all dependencies
   - Run in isolation

2. **Integration Tests**
   - Test modules together
   - Use real database or in-memory SQLite
   - Test repository methods

3. **E2E Tests**
   - Test full API endpoints
   - Start complete application
   - Test real workflows

### Running Tests

```bash
# Run all unit tests
pnpm run test

# Run tests in watch mode (auto-rerun on changes)
pnpm run test:watch

# Generate coverage report
pnpm run test:cov

# Run specific test file
pnpm run test -- users.service.spec.ts

# Run E2E tests
pnpm run test:e2e

# Run E2E tests in watch mode
pnpm run test:e2e --watch
```

### Writing Tests

Example test structure:

```typescript
describe('UsersService', () => {
  let service: UsersService;
  let repository: Repository<User>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(UsersService);
    repository = module.get(getRepositoryToken(User));
  });

  describe('findById', () => {
    it('should return a user by id', async () => {
      const mockUser = { id: '123', email: 'test@example.com' };
      jest.spyOn(repository, 'findOne').mockResolvedValue(mockUser);

      const result = await service.findById('123');

      expect(result).toEqual(mockUser);
      expect(repository.findOne).toHaveBeenCalledWith({ where: { id: '123' } });
    });
  });
});
```

### Test Coverage Goals

- Services: 80%+ coverage
- Controllers: 70%+ coverage
- Overall: 70%+ coverage

## 🗄 Database Operations

### Creating Migrations

```bash
# Generate migration from entity changes
pnpm run migration:generate -- -n AddUserPhoneField

# Or create empty migration
pnpm run migration:create -- -n CustomMigration
```

### Running Migrations

```bash
# Run all pending migrations
pnpm run migration:run

# Revert last migration
pnpm run migration:revert

# Show migration status
pnpm run typeorm migration:show
```

### Seeding Data

```bash
# Run seed script
pnpm run db:seed

# This creates:
# - 1 admin user (admin@example.com)
# - 5 regular users
# - 5 sample projects
# - Multiple tasks
```

### Database Queries

Use QueryBuilder for complex queries:

```typescript
// In a service
async getProjectStats(projectId: string) {
  return await this.projectsRepository
    .createQueryBuilder('project')
    .leftJoinAndSelect('project.tasks', 'tasks')
    .where('project.id = :projectId', { projectId })
    .getOne();
}
```

## 🔨 API Development

### Creating a New Module

```bash
# 1. Create module structure
src/modules/my-feature/
├── my-feature.module.ts
├── my-feature.service.ts
├── my-feature.controller.ts
├── my-feature.service.spec.ts
├── my-feature.controller.spec.ts
└── dtos/
    ├── create-my-feature.dto.ts
    └── update-my-feature.dto.ts
```

### Creating DTOs

```typescript
// dtos/create-user.dto.ts
import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty()
  @IsString()
  @MinLength(8)
  password: string;
}
```

### Creating Services

```typescript
@Injectable()
export class MyFeatureService {
  constructor(
    @InjectRepository(MyEntity)
    private repository: Repository<MyEntity>,
  ) {}

  async create(dto: CreateMyEntityDto): Promise<MyEntity> {
    const entity = this.repository.create(dto);
    return this.repository.save(entity);
  }

  async findAll(skip = 0, take = 10): Promise<[MyEntity[], number]> {
    return this.repository.findAndCount({ skip, take });
  }
}
```

### Creating Controllers

```typescript
@ApiTags('My Feature')
@ApiBearerAuth('JWT')
@UseGuards(JwtAuthGuard)
@Controller('v1/my-feature')
export class MyFeatureController {
  constructor(private readonly service: MyFeatureService) {}

  @Get()
  @ApiOperation({ summary: 'Get all items' })
  async findAll(
    @Query('skip') skip = 0,
    @Query('take') take = 10,
  ) {
    return this.service.findAll(skip, take);
  }
}
```

## 📊 Code Quality

### ESLint

```bash
# Lint all files
pnpm run lint

# Lint with auto-fix
pnpm run lint -- --fix
```

### Code Style Guidelines

1. **Naming Conventions**
   - Services: `*.service.ts`
   - Controllers: `*.controller.ts`
   - DTOs: `*.dto.ts`
   - Entities: `*.entity.ts`
   - Tests: `*.spec.ts` or `*.e2e-spec.ts`

2. **File Organization**
   - Group by feature (module)
   - Keep related code together
   - Separate concerns (service, controller, DTO)

3. **Best Practices**
   - Use dependency injection
   - Implement proper error handling
   - Add input validation
   - Document complex logic
   - Write meaningful test cases

## 🐛 Debugging

### Debug Mode

```bash
# Start with debugger
pnpm run start:debug

# Then connect with VS Code debugger or inspect
node --inspect-brk -r tsconfig-paths/register -r ts-node/register dist/main.js
```

### Logging

Use the Logger service:

```typescript
import { Logger } from '@nestjs/common';

@Injectable()
export class MyService {
  private logger = new Logger(MyService.name);

  async doSomething() {
    this.logger.log('Starting operation...');
    this.logger.error('An error occurred', error);
    this.logger.warn('Warning message');
    this.logger.debug('Debug info', { data: 'value' });
  }
}
```

### Common Debug Scenarios

**Issue: Token validation failing**
```typescript
// Check JWT_SECRET in .env
// Verify token hasn't expired
// Check Authorization header format: "Bearer <token>"
```

**Issue: Database connection failing**
```typescript
// Check DATABASE_URL or individual connection params
// Verify database server is running
// Check credentials in .env
```

## ⚡ Performance Optimization

### Database Optimization

1. **Use relations strategically**
   ```typescript
   // Only select needed relations
   await repository.find({
     relations: ['project', 'assignedTo'],
     select: ['id', 'title', 'status'],
   });
   ```

2. **Use pagination**
   ```typescript
   const [items, total] = await repository.findAndCount({
     skip: (page - 1) * pageSize,
     take: pageSize,
   });
   ```

3. **Add indexes**
   ```typescript
   @Index(['status'])
   @Entity()
   export class Task { ... }
   ```

4. **Use QueryBuilder for complex queries**
   ```typescript
   await repository
     .createQueryBuilder('task')
     .where('task.status = :status', { status: 'pending' })
     .orderBy('task.dueDate', 'ASC')
     .getMany();
   ```

### API Optimization

1. **Cache responses** (for read-only endpoints)
2. **Compress responses** (already enabled)
3. **Use async operations** where possible
4. **Batch operations** for bulk updates
5. **Rate limiting** (implement for production)

## 🆘 Common Issues

### Issue: "Cannot find module 'src/...'"

**Solution:** Check tsconfig.json paths configuration and restart dev server

### Issue: "Duplicate key value violates unique constraint"

**Solution:** Check for unique indexes, possibly need to delete conflicting test data

### Issue: "CORS error when calling from frontend"

**Solution:** Update CORS_ORIGIN in .env to include frontend URL

### Issue: "Type 'User' is not assignable to type 'DeepPartial<User>'"

**Solution:** Ensure all required fields are provided when creating entities

### Issue: "Connection timeout"

**Solution:** Check database host/port, ensure database is running, verify credentials

## 📚 Useful Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [Jest Testing](https://jestjs.io)
- [Swagger/OpenAPI](https://swagger.io)
- [PostgreSQL Documentation](https://www.postgresql.org/docs)

## 🤝 Contributing

1. Create a feature branch from `develop`
2. Write tests for new features
3. Ensure tests pass: `pnpm run test`
4. Ensure linting passes: `pnpm run lint`
5. Create a pull request with clear description

---

Happy coding! 🎉
