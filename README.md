# CRM System

A full-stack Customer Relationship Management system built with Spring Boot 3.x and React, featuring JWT authentication, role-based access control, and comprehensive customer management capabilities.

## Features

### Authentication & Authorization
- Basic Authentication with secure credential handling
- Role-based access control (ADMIN, SALES_REP, ANALYST)
- BCrypt password hashing with configurable strength (≥10)
- Stateless authentication for API access

### Customer Management
- Full CRUD operations for customer records
- Advanced search and filtering capabilities
- Pagination and sorting for large datasets
- Customer interaction history tracking
- Order history integration (mock service with interface for external API)

### Interaction Logging
- Support for multiple interaction types (CALL, EMAIL, MEETING, TICKET)
- Automatic timestamp recording
- User association for audit trails
- Real-time interaction updates

### Analytics Dashboard
- Customer growth analytics
- Interaction volume by agent
- Average order value reporting
- Customizable date range filtering
- Interactive charts and visualizations

### User Management (Admin Only)
- User creation and management
- Role assignment and permissions
- User activity tracking

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Java Version**: 17+
- **Database**: MySQL 8.x
- **Security**: Spring Security with JWT
- **Documentation**: OpenAPI 3.0 with Swagger UI
- **Build Tool**: Maven

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4
- **State Management**: React Query
- **Routing**: React Router v6
- **Charts**: Recharts
- **Forms**: React Hook Form

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Database**: MySQL 8.x
- **Reverse Proxy**: Nginx (for frontend)

## Prerequisites

- Java 17 or higher
- Node.js 18 or higher
- Docker and Docker Compose (for containerized deployment)
- MySQL 8.x (if running locally without Docker)

## Quick Start

### Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd crm-system
```

2. Start all services:
```bash
docker-compose up -d
```

3. Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- Swagger UI: http://localhost:8080/api/swagger-ui.html

### Manual Setup

#### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Set environment variables:
```bash
export DB_HOST=localhost
export DB_PORT=3306
export DB_NAME=crm_db
export DB_USERNAME=crm_user
export DB_PASSWORD=crm_password
# No JWT secret needed for Basic Auth
```

3. Build and run:
```bash
./mvnw clean install
./mvnw spring-boot:run
```

#### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

## Test Credentials

The system comes with pre-seeded test users:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| Admin | admin@crm.com | admin123 | Full system access |
| Sales Rep | sales@crm.com | sales123 | Customer management, interactions |
| Analyst | analyst@crm.com | analyst123 | Analytics, reporting |

## API Documentation

### Authentication
- `GET /api/auth/me` - Get current authenticated user (requires Basic Auth)

### Users (Admin Only)
- `GET /api/users` - List all users
- `POST /api/users` - Create new user
- `GET /api/users/{id}` - Get user by ID

### Customers
- `GET /api/customers` - List customers with search/filter/pagination
- `GET /api/customers/{id}` - Get customer details
- `PUT /api/customers/{id}` - Update customer
- `POST /api/customers` - Create new customer

### Interactions
- `GET /api/customers/{id}/interactions` - Get customer interactions
- `POST /api/customers/{id}/interactions` - Log new interaction

### Orders
- `GET /api/customers/{id}/orders` - Get customer order history

### Analytics
- `GET /api/analytics/kpis` - Get analytics data

## Performance Targets

- GET customer < 500ms
- Search over 10k customers < 2s
- Analytics generation < 5s
- Log interaction < 1s
- Support 1,000 concurrent users

## Security Features

- HTTPS-ready configuration
- CORS protection
- Basic Authentication with secure credential encoding
- Input validation and sanitization
- SQL injection prevention through JPA
- XSS protection
- CSRF protection for state-changing operations

## Compliance & Accessibility

- WCAG 2.1 AA compliant UI components
- GDPR-aligned data privacy practices
- Responsive design for mobile and desktop
- Keyboard navigation support
- Screen reader compatibility

## External Integration

The system includes a mock order service that can be easily replaced with a real external API:

1. Implement the `OrderService` interface
2. Configure the new service in `application.yml`
3. Update dependency injection in controllers

Example configuration for external API:
```yaml
external:
  order-service:
    url: https://api.external-ecommerce.com
    api-key: ${EXTERNAL_API_KEY}
    timeout: 5000
```

## Monitoring & Logging

- Structured logging with configurable levels
- Health check endpoints
- Performance metrics collection
- Error tracking and alerting

## Development

### Code Quality
- ESLint and Prettier for frontend
- Checkstyle and SpotBugs for backend
- Unit test coverage target: ≥85%
- Integration tests for critical paths

### Testing
```bash
# Backend tests
cd backend
./mvnw test

# Frontend tests
cd frontend
npm test
```

## Deployment

### Production Deployment

1. Build production images:
```bash
docker-compose -f docker-compose.prod.yml build
```

2. Deploy with environment-specific configuration:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 3306 |
| `DB_NAME` | Database name | crm_db |
| `DB_USERNAME` | Database username | crm_user |
| `DB_PASSWORD` | Database password | crm_password |

| `BCRYPT_STRENGTH` | Password hashing strength | 12 |
| `CORS_ORIGINS` | Allowed CORS origins | http://localhost:3000 |

## Smoke Test Checklist

- [ ] Application starts successfully
- [ ] Database connection established
- [ ] Login with test credentials works
- [ ] Customer list loads and displays data
- [ ] Customer search functionality works
- [ ] Customer detail page loads
- [ ] Interaction logging works
- [ ] Analytics dashboard displays charts
- [ ] User management (Admin only) functions
- [ ] Role-based access control enforced
- [ ] API documentation accessible
- [ ] Responsive design works on mobile

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Verify MySQL is running
   - Check connection credentials
   - Ensure database exists

2. **Authentication Issues**
   - Verify user credentials are correct
   - Check Basic Auth header format
   - Clear browser localStorage

3. **CORS Errors**
   - Verify CORS_ORIGINS configuration
   - Check frontend proxy settings

4. **Build Failures**
   - Ensure Java 17+ and Node 18+ are installed
   - Clear Maven/npm caches
   - Check for port conflicts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes with tests
4. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.