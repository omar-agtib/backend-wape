# Quick Reference Guide

## Common Commands

```bash
# Development
pnpm run start:dev          # Start with hot reload
pnpm run lint               # Check code quality
pnpm run format             # Auto-format code

# Testing
pnpm run test               # Run unit tests
pnpm run test:watch         # Watch mode
pnpm run test:cov           # Coverage report
pnpm run test:e2e           # E2E tests

# Database
pnpm run migration:run      # Apply migrations
pnpm run migration:revert   # Rollback
pnpm run db:seed            # Seed data

# Production
pnpm run build              # Build project
pnpm run start:prod         # Start production
```

## File Locations

| Item | Path |
|------|------|
| Main entry | src/main.ts |
| Root module | src/app.module.ts |
| Entities | src/entities/ |
| Modules | src/modules/ |
| Tests | src/**/*.spec.ts |
| Migrations | src/migrations/ |
| Config | src/config/ |
| Tests (E2E) | test/app.e2e-spec.ts |
| Documentation | README.md, DEVELOPMENT.md, etc. |

## Module Structure

Each module should have:
```
module-name/
├── module-name.module.ts    # Module definition
├── module-name.service.ts   # Business logic
├── module-name.controller.ts # API endpoints
├── module-name.service.spec.ts # Tests
├── module-name.controller.spec.ts
└── dtos/
    ├── create-module.dto.ts
    └── update-module.dto.ts
```

## Creating New Features

### 1. Define Entity
```typescript
// src/entities/feature.entity.ts
@Entity('features')
export class Feature {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  
  @Column()
  name: string;
}
```

### 2. Create DTOs
```typescript
// src/modules/feature/dtos/create-feature.dto.ts
export class CreateFeatureDto {
  @IsString()
  name: string;
}
```

### 3. Create Service
```typescript
// src/modules/feature/feature.service.ts
@Injectable()
export class FeatureService {
  constructor(
    @InjectRepository(Feature)
    private repository: Repository<Feature>,
  ) {}

  async create(dto: CreateFeatureDto): Promise<Feature> {
    return this.repository.save(this.repository.create(dto));
  }
}
```

### 4. Create Controller
```typescript
// src/modules/feature/feature.controller.ts
@Controller('v1/features')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT')
export class FeatureController {
  constructor(private service: FeatureService) {}

  @Post()
  create(@Body() dto: CreateFeatureDto) {
    return this.service.create(dto);
  }
}
```

### 5. Create Module
```typescript
// src/modules/feature/feature.module.ts
@Module({
  imports: [TypeOrmModule.forFeature([Feature])],
  providers: [FeatureService],
  controllers: [FeatureController],
  exports: [FeatureService],
})
export class FeatureModule {}
```

### 6. Add to AppModule
```typescript
// src/app.module.ts
imports: [
  // ... other modules
  FeatureModule,
]
```

## Testing Template

```typescript
describe('FeatureService', () => {
  let service: FeatureService;
  let repository: Repository<Feature>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        FeatureService,
        {
          provide: getRepositoryToken(Feature),
          useValue: {
            create: jest.fn(),
            save: jest.fn(),
            findOne: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get(FeatureService);
    repository = module.get(getRepositoryToken(Feature));
  });

  describe('create', () => {
    it('should create a feature', async () => {
      const dto = { name: 'Test' };
      jest.spyOn(repository, 'create').mockReturnValue(dto as any);
      jest.spyOn(repository, 'save').mockResolvedValue(dto as any);

      const result = await service.create(dto);
      expect(result).toBeDefined();
    });
  });
});
```

## HTTP Status Codes

| Status | Use Case |
|--------|----------|
| 200 | GET, PATCH success |
| 201 | POST success |
| 204 | DELETE success |
| 400 | Bad request/validation error |
| 401 | Unauthorized/no token |
| 403 | Forbidden/no permission |
| 404 | Not found |
| 409 | Conflict (duplicate, etc.) |
| 500 | Server error |

## Common Errors & Solutions

| Error | Cause | Solution |
|-------|-------|----------|
| "Cannot find module" | Missing import | Check tsconfig.json paths |
| "CORS error" | Frontend URL not allowed | Update CORS_ORIGIN in .env |
| "Duplicate key" | Unique constraint violated | Delete conflicting data |
| "Token invalid" | Wrong JWT_SECRET or expired | Check .env, refresh token |
| "Connection refused" | Database not running | Start PostgreSQL/check DB_HOST |

## Environment Variables Checklist

```
DATABASE_URL=postgresql://...
NODE_ENV=development
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:3000
PORT=3001
```

## API Testing with cURL

```bash
# Register
curl -X POST http://localhost:3001/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"firstName":"John","lastName":"Doe","email":"john@example.com","password":"Test123!","confirmPassword":"Test123!"}'

# Login
curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"Test123!"}'

# Use token
curl -H "Authorization: Bearer <token>" \
  http://localhost:3001/v1/projects
```

## Debugging Tips

1. **Enable debug logging**
   ```bash
   DEBUG=* pnpm run start:dev
   ```

2. **Check database connection**
   ```typescript
   console.log("[v0] DB Connection:", connection.isInitialized);
   ```

3. **Inspect middleware**
   - Add console.log in main.ts

4. **Database query logging**
   - Set `logging: true` in database config

5. **Test database connection**
   ```typescript
   psql -U postgres -d wape_erp
   ```

## Performance Tips

1. Use pagination on list endpoints
2. Only select needed relations
3. Add database indexes for filters
4. Cache read-only endpoints
5. Use QueryBuilder for complex queries
6. Implement request compression

## Security Checklist

- [ ] JWT_SECRET is strong (32+ chars)
- [ ] Passwords hashed with bcrypt
- [ ] Input validation on all endpoints
- [ ] CORS restricted to trusted origins
- [ ] HTTPS in production
- [ ] Database backups automated
- [ ] Sensitive data not logged
- [ ] Rate limiting enabled
- [ ] Error messages don't leak info

## Database Tips

```typescript
// Find with relations
await repository.find({
  relations: ['project', 'tasks'],
  select: ['id', 'name'],
  where: { status: 'active' },
  skip: 0,
  take: 10,
  order: { createdAt: 'DESC' },
});

// Complex query
await repository
  .createQueryBuilder('item')
  .where('item.status = :status', { status: 'active' })
  .andWhere('item.createdAt > :date', { date: startDate })
  .orderBy('item.createdAt', 'DESC')
  .getMany();

// Count items
await repository.count({ where: { status: 'active' } });

// Check existence
await repository.findOne({ where: { id: '123' } });
```

## Useful Links

- API Docs: http://localhost:3001/api/docs
- Project Summary: See PROJECT_SUMMARY.md
- Deployment: See DEPLOYMENT.md
- Development: See DEVELOPMENT.md
- API Reference: See API.md

## Modules Overview

| Module | Purpose | Endpoints |
|--------|---------|-----------|
| Auth | Authentication | 5 |
| Users | User management | 7 |
| Projects | Project tracking | 8 |
| Tasks | Task management | 12 |
| Finance | Invoices & payments | 8 |
| Stock | Inventory | 6 |
| Personnel | Employee records | 4 |
| Articles | Knowledge base | 4 |
| Subscriptions | Plans | 4 |

## Database Migrations

```bash
# Create
pnpm run migration:generate -- -n AddUserField

# Apply
pnpm run migration:run

# Undo
pnpm run migration:revert

# View
pnpm run typeorm migration:show
```

## Test Coverage Goals

- Services: 80%+
- Controllers: 70%+
- Overall: 70%+

Check coverage: `pnpm run test:cov`

## Key Decorators

```typescript
@Module()           // Define module
@Controller()       // Define controller
@Get(), @Post(), etc. // HTTP methods
@UseGuards()        // Add guards
@ApiBearerAuth()    // Mark as JWT protected
@ApiTags()          // Group in Swagger
@IsString()         // Validation
@CurrentUser()      // Get current user
@Roles()            // RBAC
```

---

**For full documentation, see the relevant guide files (DEVELOPMENT.md, DEPLOYMENT.md, API.md)**
