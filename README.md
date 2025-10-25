# Profile API Service

A professional REST API built with Node.js and Express that returns profile information based on ID. The application follows industry best practices with a modular architecture and separation of concerns.

## Features

- RESTful API endpoints for profile data
- Modular architecture (MVC pattern)
- Centralized error handling with custom error classes
- Environment-based configuration
- Security middlewares (Helmet, CORS)
- Request logging with Morgan
- Input validation
- Graceful server shutdown
- Runs on port 3005

## Project Structure

```
profile-api-service/
├── src/
│   ├── config/           # Configuration files
│   │   ├── constants.js  # Application constants
│   │   └── env.js        # Environment configuration
│   ├── controllers/      # Business logic
│   │   └── profileController.js
│   ├── middleware/       # Custom middleware
│   │   ├── errorHandler.js
│   │   └── validator.js
│   ├── models/          # Data models
│   │   └── profileModel.js
│   ├── routes/          # Route definitions
│   │   ├── index.js
│   │   └── profileRoutes.js
│   ├── utils/           # Utility functions
│   │   └── ApiError.js
│   └── app.js           # Express app setup
├── server.js            # Server entry point
├── .env.example         # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and configure your environment variables:

```bash
cp .env.example .env
```

Available environment variables:
- `PORT` - Server port (default: 3005)
- `NODE_ENV` - Environment (development/production)
- `API_VERSION` - API version

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:3005`

## API Endpoints

### Health Check
```
GET /api
```

Returns API information and available endpoints.

**Example:**
```bash
curl http://localhost:3005/api
```

**Response:**
```json
{
  "message": "Profile API Service",
  "version": "1.0.0",
  "status": "running",
  "endpoints": {
    "profile": "/api/profile/:id",
    "allProfiles": "/api/profiles"
  }
}
```

### Get Profile by ID
```
GET /api/profile/:id
```

**Parameters:**
- `id` (number, required) - Profile ID

**Example:**
```bash
curl http://localhost:3005/api/profile/1
```

**Success Response (200):**
```json
{
  "id": 1,
  "name": "John Doe",
  "role": "Software Engineer",
  "description": "Full-stack developer with 5 years of experience in building scalable web applications"
}
```

**Error Response (400):**
```json
{
  "error": true,
  "statusCode": 400,
  "message": "Invalid ID format. ID must be a number"
}
```

**Error Response (404):**
```json
{
  "error": true,
  "statusCode": 404,
  "message": "Profile not found with ID 99"
}
```

### Get All Profiles
```
GET /api/profiles
```

**Example:**
```bash
curl http://localhost:3005/api/profiles
```

**Response:**
```json
{
  "count": 4,
  "profiles": [
    {
      "id": 1,
      "name": "John Doe",
      "role": "Software Engineer",
      "description": "Full-stack developer with 5 years of experience in building scalable web applications"
    },
    ...
  ]
}
```

## Architecture

### Layers

1. **Routes** (`src/routes/`) - Define API endpoints and map them to controllers
2. **Controllers** (`src/controllers/`) - Handle business logic and coordinate between models and responses
3. **Models** (`src/models/`) - Data access layer (currently in-memory, easily replaceable with database)
4. **Middleware** (`src/middleware/`) - Request processing, validation, and error handling
5. **Config** (`src/config/`) - Application configuration and constants
6. **Utils** (`src/utils/`) - Utility classes and helper functions

### Best Practices Implemented

- **Separation of Concerns**: Each layer has a single responsibility
- **Error Handling**: Centralized error handling with custom ApiError class
- **Configuration Management**: Environment-based configuration
- **Code Organization**: Modular structure with clear file organization
- **Validation**: Input validation middleware
- **Security**: Helmet for security headers, CORS enabled
- **Logging**: Morgan for HTTP request logging
- **Documentation**: JSDoc comments throughout the codebase

## Middlewares

- **Helmet**: Security headers
- **CORS**: Cross-Origin Resource Sharing
- **Express JSON**: Parse JSON request bodies
- **Express URLEncoded**: Parse URL-encoded request bodies
- **Morgan**: HTTP request logging
- **Custom Error Handler**: Centralized error handling
- **Not Found Handler**: 404 route handling

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Invalid input (e.g., invalid ID format)
- **404 Not Found**: Resource not found (profile or endpoint)
- **500 Internal Server Error**: Server errors

All errors return a consistent JSON format:
```json
{
  "error": true,
  "statusCode": 400,
  "message": "Error message here"
}
```

In development mode, error responses include stack traces for debugging.

## Development

The project uses:
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Nodemon** - Auto-restart during development
- **ESLint** (optional) - Code linting
- **Prettier** (optional) - Code formatting

## Future Enhancements

- Database integration (MongoDB, PostgreSQL, etc.)
- Authentication and authorization
- Request rate limiting
- API documentation (Swagger/OpenAPI)
- Unit and integration tests
- Docker containerization
- CI/CD pipeline
