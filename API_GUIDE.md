# WAPE ERP API Guide

Complete guide for using the WAPE ERP Backend API.

## Authentication Flow

### 1. Register a New User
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

### 2. Login
```bash
curl -X POST http://localhost:3001/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### 3. Refresh Token
```bash
curl -X POST http://localhost:3001/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "your-refresh-token-here"
  }'
```

## Using the Access Token

Include the access token in the `Authorization` header for all authenticated requests:

```bash
curl -H "Authorization: Bearer your-access-token-here" \
  http://localhost:3001/v1/users
```

## User Management

### Get All Users
```bash
curl -H "Authorization: Bearer your-token" \
  "http://localhost:3001/v1/users?skip=0&take=10"
```

### Get User by ID
```bash
curl -H "Authorization: Bearer your-token" \
  http://localhost:3001/v1/users/550e8400-e29b-41d4-a716-446655440000
```

### Update User
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "phone": "+1234567890"
  }' \
  http://localhost:3001/v1/users/550e8400-e29b-41d4-a716-446655440000
```

## Project Management

### Create Project
```bash
curl -X POST -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Website Redesign",
    "description": "Complete website redesign project",
    "startDate": "2024-01-01",
    "endDate": "2024-03-31",
    "budget": 50000,
    "priority": "HIGH"
  }' \
  http://localhost:3001/v1/projects
```

### Get All Projects
```bash
curl -H "Authorization: Bearer your-token" \
  "http://localhost:3001/v1/projects?skip=0&take=10"
```

### Get Project Details
```bash
curl -H "Authorization: Bearer your-token" \
  http://localhost:3001/v1/projects/project-id
```

### Update Project
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "active",
    "budget": 55000
  }' \
  http://localhost:3001/v1/projects/project-id
```

### Get Project Statistics
```bash
curl -H "Authorization: Bearer your-token" \
  http://localhost:3001/v1/projects/project-id/stats
```

## Task Management

### Create Task
```bash
curl -X POST -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Setup Database",
    "description": "Setup PostgreSQL database",
    "projectId": "project-id",
    "priority": "high",
    "dueDate": "2024-02-01",
    "estimatedHours": 8
  }' \
  http://localhost:3001/v1/tasks
```

### Get Tasks by Project
```bash
curl -H "Authorization: Bearer your-token" \
  "http://localhost:3001/v1/tasks/by-project/project-id?skip=0"
```

### Update Task Status
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "in_progress"
  }' \
  http://localhost:3001/v1/tasks/task-id/status
```

### Update Task Progress
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "progress": 50
  }' \
  http://localhost:3001/v1/tasks/task-id/progress
```

## Financial Management

### Create Invoice
```bash
curl -X POST -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceNumber": "INV-2024-001",
    "issueDate": "2024-01-01",
    "dueDate": "2024-01-31",
    "customerName": "Acme Corp",
    "customerEmail": "billing@acme.com",
    "subtotal": 10000,
    "taxAmount": 1000,
    "total": 11000
  }' \
  http://localhost:3001/v1/finance/invoices
```

### Get Invoices by Status
```bash
curl -H "Authorization: Bearer your-token" \
  "http://localhost:3001/v1/finance/invoices/status/draft"
```

### Update Invoice Status
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "sent"
  }' \
  http://localhost:3001/v1/finance/invoices/invoice-id/status
```

### Get Financial Statistics
```bash
curl -H "Authorization: Bearer your-token" \
  http://localhost:3001/v1/finance/stats
```

## Stock Management

### Create Stock Item
```bash
curl -X POST -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "sku": "SKU-001",
    "name": "Laptop Dell XPS 13",
    "category": "Electronics",
    "quantity": 50,
    "minimumQuantity": 10,
    "unitPrice": 1200,
    "sellingPrice": 1500
  }' \
  http://localhost:3001/v1/stock
```

### Update Stock Quantity
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 10,
    "isAddition": true
  }' \
  http://localhost:3001/v1/stock/stock-id/quantity
```

### Get Low Stock Items
```bash
curl -H "Authorization: Bearer your-token" \
  "http://localhost:3001/v1/stock/low-stock?limit=10"
```

### Get Inventory Value
```bash
curl -H "Authorization: Bearer your-token" \
  http://localhost:3001/v1/stock/inventory-value
```

## Subscription Management

### Create Subscription
```bash
curl -X POST -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "subscriptionId": "SUB-123456",
    "planType": "professional",
    "startDate": "2024-01-01",
    "price": 99.99,
    "maxUsers": 50,
    "maxProjects": 100
  }' \
  http://localhost:3001/v1/subscriptions
```

### Get Subscriptions by Plan
```bash
curl -H "Authorization: Bearer your-token" \
  "http://localhost:3001/v1/subscriptions/by-plan/professional"
```

### Update Subscription Status
```bash
curl -X PUT -H "Authorization: Bearer your-token" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "active"
  }' \
  http://localhost:3001/v1/subscriptions/subscription-id/status
```

### Get Subscription Statistics
```bash
curl -H "Authorization: Bearer your-token" \
  http://localhost:3001/v1/subscriptions/stats
```

## Error Handling

The API returns standard error responses:

```json
{
  "statusCode": 400,
  "message": "Bad Request - Invalid input",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/v1/users",
  "method": "POST"
}
```

Common status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

## Rate Limiting

For production, implement rate limiting:
- 100 requests per minute for anonymous requests
- 1000 requests per minute for authenticated users

## Best Practices

1. **Always include authentication token** for protected endpoints
2. **Use pagination** for list endpoints to improve performance
3. **Handle refresh token expiration** gracefully
4. **Validate input data** on the client side before sending
5. **Use proper HTTP methods**: GET, POST, PUT, DELETE
6. **Check response status codes** for error handling
7. **Log API interactions** for debugging

## Useful Tools

- **Postman** - API testing and documentation
- **Insomnia** - REST client alternative
- **curl** - Command-line HTTP client
- **Swagger UI** - Auto-generated API docs at `/api/docs`
