# API Documentation - WAPE ERP Backend

## Authentication & Authorization

### Base URL
```
Development: http://localhost:3001
Production: https://api.example.com
```

### Authentication Header
```
Authorization: Bearer <access-token>
```

### Response Format
```json
{
  "statusCode": 200,
  "message": "Success",
  "data": {},
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## Authentication Endpoints

### Register User
```
POST /v1/auth/register
Content-Type: application/json

Request:
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "password": "TestPassword123",
  "confirmPassword": "TestPassword123"
}

Response: 201 Created
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "tokenType": "Bearer",
  "expiresIn": 86400,
  "user": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "employee"
  }
}
```

### Login
```
POST /v1/auth/login
Content-Type: application/json

Request:
{
  "email": "john@example.com",
  "password": "TestPassword123"
}

Response: 200 OK
{
  "accessToken": "...",
  "refreshToken": "...",
  "tokenType": "Bearer",
  "expiresIn": 86400,
  "user": { ... }
}
```

### Refresh Token
```
POST /v1/auth/refresh
Content-Type: application/json
Authorization: Bearer <refresh-token>

Request:
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}

Response: 200 OK
{
  "accessToken": "...",
  "refreshToken": "...",
  ...
}
```

### Validate Token
```
GET /v1/auth/validate
Authorization: Bearer <access-token>

Response: 200 OK
{
  "valid": true,
  "user": {
    "userId": "550e8400-e29b-41d4-a716-446655440000",
    "email": "john@example.com",
    "role": "employee"
  }
}
```

---

## Users Endpoints

### Get All Users
```
GET /v1/users?skip=0&take=10&search=john
Authorization: Bearer <access-token>

Response: 200 OK
{
  "data": [ { ...user objects... } ],
  "total": 25,
  "skip": 0,
  "take": 10
}
```

### Get User by ID
```
GET /v1/users/:id
Authorization: Bearer <access-token>

Response: 200 OK
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "role": "employee",
  "phone": "+1234567890",
  "status": "active",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Update User
```
PATCH /v1/users/:id
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "firstName": "Jane",
  "phone": "+9876543210"
}

Response: 200 OK
{ ...updated user... }
```

### Delete User
```
DELETE /v1/users/:id
Authorization: Bearer <access-token>
Role: admin

Response: 204 No Content
```

### Get Current User Profile
```
GET /v1/users/profile/me
Authorization: Bearer <access-token>

Response: 200 OK
{ ...current user... }
```

---

## Projects Endpoints

### Get All Projects
```
GET /v1/projects?skip=0&take=10&status=in_progress
Authorization: Bearer <access-token>

Response: 200 OK
{
  "data": [ { ...project objects... } ],
  "total": 15
}
```

### Create Project
```
POST /v1/projects
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "name": "Website Redesign",
  "description": "Complete redesign of company website",
  "status": "planning",
  "startDate": "2024-01-01",
  "endDate": "2024-06-30",
  "budget": 50000
}

Response: 201 Created
{ ...project object... }
```

### Get Project by ID
```
GET /v1/projects/:id
Authorization: Bearer <access-token>

Response: 200 OK
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Website Redesign",
  "description": "...",
  "status": "in_progress",
  "progress": 65,
  "budget": 50000,
  "spent": 32500,
  "tasks": [ ... ],
  "createdBy": { ...user... },
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### Update Project
```
PUT /v1/projects/:id
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "status": "completed",
  "endDate": "2024-05-15"
}

Response: 200 OK
{ ...updated project... }
```

### Update Project Progress
```
PATCH /v1/projects/:id/progress
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "progress": 85
}

Response: 200 OK
{ ...updated project... }
```

---

## Tasks Endpoints

### Get All Tasks
```
GET /v1/tasks?skip=0&take=10&status=in_progress&projectId=550e8400...
Authorization: Bearer <access-token>

Response: 200 OK
{
  "data": [ { ...task objects... } ],
  "total": 42
}
```

### Create Task
```
POST /v1/tasks
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "title": "Design homepage",
  "description": "Create mockups for homepage",
  "projectId": "550e8400-e29b-41d4-a716-446655440000",
  "assignedToId": "550e8400-e29b-41d4-a716-446655440001",
  "status": "todo",
  "priority": "high",
  "dueDate": "2024-02-01",
  "estimatedHours": 40
}

Response: 201 Created
{ ...task object... }
```

### Update Task Status
```
PATCH /v1/tasks/:id/status
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "status": "completed"
}

Response: 200 OK
{ ...updated task... }
```

### Update Task Progress
```
PATCH /v1/tasks/:id/progress
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "progress": 100
}

Response: 200 OK
{ ...updated task... }
```

### Get Tasks by Project
```
GET /v1/tasks/project/:projectId?skip=0&take=10
Authorization: Bearer <access-token>

Response: 200 OK
{
  "data": [ { ...task objects... } ],
  "total": 20
}
```

### Get Overdue Tasks
```
GET /v1/tasks/overdue
Authorization: Bearer <access-token>

Response: 200 OK
{
  "data": [ { ...task objects... } ],
  "total": 5
}
```

---

## Finance Endpoints

### Create Invoice
```
POST /v1/finance/invoices
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "invoiceNumber": "INV-2024-001",
  "projectId": "550e8400-e29b-41d4-a716-446655440000",
  "createdById": "550e8400-e29b-41d4-a716-446655440001",
  "invoiceDate": "2024-01-15",
  "dueDate": "2024-02-15",
  "items": [
    {
      "description": "Development Services",
      "quantity": 40,
      "unitPrice": 150.00,
      "total": 6000.00
    }
  ],
  "taxRate": 10,
  "notes": "Payment due within 30 days"
}

Response: 201 Created
{ ...invoice object... }
```

### Get All Invoices
```
GET /v1/finance/invoices?skip=0&take=10&status=paid
Authorization: Bearer <access-token>

Response: 200 OK
{
  "data": [ { ...invoice objects... } ],
  "total": 45
}
```

### Record Payment
```
POST /v1/finance/invoices/:id/payment
Authorization: Bearer <access-token>
Content-Type: application/json

Request:
{
  "amount": 3300.00
}

Response: 200 OK
{
  ...invoice with updated paid amount...
}
```

### Calculate Revenue
```
GET /v1/finance/revenue?startDate=2024-01-01&endDate=2024-12-31
Authorization: Bearer <access-token>

Response: 200 OK
{
  "revenue": 250000.00,
  "period": {
    "start": "2024-01-01",
    "end": "2024-12-31"
  }
}
```

---

## Error Handling

### Error Response Format
```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "email",
      "message": "must be an email"
    }
  ],
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Common Error Codes

| Code | Message | Resolution |
|------|---------|-----------|
| 400 | Bad Request | Check request format and required fields |
| 401 | Unauthorized | Provide valid JWT token |
| 403 | Forbidden | You don't have permission for this resource |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Resource already exists (e.g., duplicate email) |
| 422 | Unprocessable Entity | Data validation failed |
| 500 | Internal Server Error | Server error, check logs |

---

## Rate Limiting

Not yet implemented in development. For production:
- 100 requests per minute per IP
- 1000 requests per hour per user
- 10 requests per second per endpoint

---

## API Versioning

Current version: **v1**

All endpoints use `/v1/` prefix.

---

## Pagination

All list endpoints support pagination:

```
?skip=0&take=10
```

Response includes:
- `data` - Array of items
- `total` - Total count of items
- `skip` - Offset used
- `take` - Limit used

---

## Sorting

Supported on most endpoints:

```
?orderBy=createdAt&order=DESC
```

---

## Filtering

Example:
```
GET /v1/tasks?status=in_progress&priority=high&projectId=...
```

---

## Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:3001/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "password": "TestPassword123",
    "confirmPassword": "TestPassword123"
  }'

# Login
curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "TestPassword123"
  }'

# Get projects with token
curl -H "Authorization: Bearer <token>" \
  http://localhost:3001/v1/projects
```

### Using Postman

1. Import the Swagger JSON from `/api/docs`
2. Set `{{token}}` variable after login
3. Test all endpoints

---

## WebSocket Events (Future)

Real-time updates will be available via WebSocket:

```javascript
const ws = new WebSocket('ws://localhost:3001');
ws.on('project:updated', (data) => {
  console.log('Project updated:', data);
});
```

---

For full interactive documentation, visit `/api/docs` when the server is running.
