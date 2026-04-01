# Testing Guide

Complete guide for running and writing tests for the WAPE ERP Backend.

## Overview

The project includes three levels of testing:
- **Unit Tests** - Test individual services and functions
- **Integration Tests** - Test modules and database interactions
- **E2E Tests** - Test complete user flows

## Setup

### Test Environment Variables

Create a `.env.test` file for test-specific configuration:

```
DATABASE_URL=postgresql://test_user:test_password@localhost:5432/wape_erp_test
NODE_ENV=test
JWT_SECRET=test-secret-key
PORT=3002
```

### Database Setup for Tests

```bash
# Create test database
psql -U postgres -c "CREATE DATABASE wape_erp_test;"

# Run migrations on test database
DATABASE_URL=postgresql://test_user:test_password@localhost:5432/wape_erp_test pnpm typeorm migration:run
```

## Running Tests

### All Tests
```bash
pnpm test
```

### Watch Mode (Re-run on file changes)
```bash
pnpm test:watch
```

### Coverage Report
```bash
pnpm test:cov
```

View coverage report:
```bash
open coverage/index.html
```

### E2E Tests Only
```bash
pnpm test:e2e
```

### Specific Test File
```bash
pnpm test -- auth.service.spec.ts
pnpm test -- users.service.spec.ts
pnpm test -- tasks.service.spec.ts
```

## Writing Unit Tests

### Basic Service Test Template

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MyService } from '../src/modules/my-feature/my-feature.service';
import { MyEntity } from '../src/entities/my-entity.entity';
import { Repository } from 'typeorm';

describe('MyService', () => {
  let service: MyService;
  let repository: Repository<MyEntity>;

  const mockEntity = {
    id: '123',
    // ... entity properties
  };

  const mockRepository = {
    create: jest.fn(),
    save: jest.fn(),
    findOne: jest.fn(),
    findAndCount: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MyService,
        {
          provide: getRepositoryToken(MyEntity),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<MyService>(MyService);
    repository = module.get<Repository<MyEntity>>(
      getRepositoryToken(MyEntity),
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('create', () => {
    it('should create an entity', async () => {
      mockRepository.create.mockReturnValueOnce(mockEntity);
      mockRepository.save.mockResolvedValueOnce(mockEntity);

      const result = await service.create({} as any);

      expect(result).toEqual(mockEntity);
      expect(repository.save).toHaveBeenCalled();
    });
  });
});
```

## Writing E2E Tests

### Basic E2E Test Template

```typescript
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Feature E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /v1/feature', () => {
    it('should return data', () => {
      return request(app.getHttpServer())
        .get('/v1/feature')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('data');
        });
    });
  });

  describe('POST /v1/feature', () => {
    it('should create an entity', () => {
      return request(app.getHttpServer())
        .post('/v1/feature')
        .send({
          name: 'Test',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
        });
    });
  });
});
```

## Testing Best Practices

### 1. Arrange-Act-Assert Pattern
```typescript
it('should update user', async () => {
  // Arrange
  const updateDto = { firstName: 'Jane' };
  mockRepository.findOne.mockResolvedValueOnce(mockUser);
  mockRepository.save.mockResolvedValueOnce({ ...mockUser, ...updateDto });

  // Act
  const result = await service.update('123', updateDto);

  // Assert
  expect(result.firstName).toBe('Jane');
});
```

### 2. Mock External Dependencies
```typescript
const mockRepository = {
  create: jest.fn(),
  save: jest.fn(),
  findOne: jest.fn(),
  delete: jest.fn(),
};
```

### 3. Test Error Cases
```typescript
it('should throw error when user not found', async () => {
  mockRepository.findOne.mockResolvedValueOnce(null);

  await expect(service.findById('999')).rejects.toThrow(
    NotFoundException,
  );
});
```

### 4. Test Async Operations
```typescript
it('should handle async operations', async () => {
  mockService.asyncMethod.mockResolvedValueOnce(result);

  await expect(service.method()).resolves.toEqual(result);
});
```

### 5. Clean Up After Tests
```typescript
afterEach(() => {
  jest.clearAllMocks();
});
```

## Coverage Goals

- **Services**: 80%+ coverage
- **Controllers**: 70%+ coverage (focused on error handling)
- **Guards & Decorators**: 90%+ coverage
- **Overall**: 75%+ coverage

## Test Organization

### File Structure
- Unit tests: `test/*.spec.ts`
- E2E tests: `test/*.e2e-spec.ts`
- Integration tests: `test/integration/*.spec.ts`

### Test Naming
- Test file: `feature.service.spec.ts`
- Describe block: `MyService`
- Test case: `should [action] when [condition]`

## Debugging Tests

### Run Single Test
```bash
pnpm test -- --testNamePattern="should create a user"
```

### Debug Mode
```bash
node --inspect-brk -r tsconfig-paths/register -r ts-node/register node_modules/.bin/jest --runInBand
```

### Increase Timeout
```typescript
describe('MyService', () => {
  jest.setTimeout(10000); // 10 seconds

  it('should handle slow operation', async () => {
    // Test code
  });
});
```

## Continuous Integration

Tests run automatically on:
- Every commit
- Every pull request
- Before deployment

Ensure all tests pass before merging to main branch.

## Common Issues

### Database Connection Errors
- Ensure test database exists
- Check DATABASE_URL in .env.test
- Verify PostgreSQL is running

### Timeout Errors
- Increase timeout: `jest.setTimeout(10000)`
- Check for missing `await` statements
- Verify mock setup in `beforeEach`

### Module Not Found
- Check import paths
- Run `pnpm install`
- Clear node_modules and reinstall

## Performance Tips

- Run tests in parallel: `pnpm test --maxWorkers=4`
- Use watch mode during development
- Cache modules: already configured in jest.config.js
- Run E2E tests separately from unit tests

## Resources

- [Jest Documentation](https://jestjs.io)
- [NestJS Testing](https://docs.nestjs.com/fundamentals/testing)
- [TypeORM Testing](https://typeorm.io/best-practices#testing)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
