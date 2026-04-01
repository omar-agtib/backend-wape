import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('App (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health Check (GET /)', () => {
    it('should return health check status', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('message');
          expect(res.body).toHaveProperty('timestamp');
        });
    });
  });

  describe('Auth Endpoints', () => {
    const testUser = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      password: 'TestPassword123',
      confirmPassword: 'TestPassword123',
    };

    describe('POST /v1/auth/register', () => {
      it('should register a new user', () => {
        return request(app.getHttpServer())
          .post('/v1/auth/register')
          .send(testUser)
          .expect(201)
          .expect((res) => {
            expect(res.body).toHaveProperty('accessToken');
            expect(res.body).toHaveProperty('user');
            expect(res.body.user.email).toBe(testUser.email);
          });
      });

      it('should fail with invalid email', () => {
        return request(app.getHttpServer())
          .post('/v1/auth/register')
          .send({
            ...testUser,
            email: 'invalid-email',
          })
          .expect(400);
      });

      it('should fail with mismatched passwords', () => {
        return request(app.getHttpServer())
          .post('/v1/auth/register')
          .send({
            ...testUser,
            confirmPassword: 'DifferentPassword',
          })
          .expect(400);
      });
    });

    describe('POST /v1/auth/login', () => {
      it('should login with valid credentials', () => {
        return request(app.getHttpServer())
          .post('/v1/auth/login')
          .send({
            email: testUser.email,
            password: testUser.password,
          })
          .expect(200)
          .expect((res) => {
            expect(res.body).toHaveProperty('accessToken');
            expect(res.body).toHaveProperty('refreshToken');
            expect(res.body.user.email).toBe(testUser.email);
          });
      });

      it('should fail with invalid email', () => {
        return request(app.getHttpServer())
          .post('/v1/auth/login')
          .send({
            email: 'nonexistent@example.com',
            password: testUser.password,
          })
          .expect(401);
      });

      it('should fail with incorrect password', () => {
        return request(app.getHttpServer())
          .post('/v1/auth/login')
          .send({
            email: testUser.email,
            password: 'WrongPassword',
          })
          .expect(401);
      });
    });
  });

  describe('API Documentation', () => {
    it('should return Swagger documentation', () => {
      return request(app.getHttpServer())
        .get('/api/docs')
        .expect(200);
    });
  });
});
