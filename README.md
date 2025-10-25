# Profile API Service

A simple REST API built with Node.js and Express that returns profile information based on ID.

## Features

- RESTful API endpoints for profile data
- Basic security middlewares (Helmet, CORS)
- Request logging with Morgan
- Error handling
- Runs on port 3005

## Installation

```bash
npm install
```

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

### Get Profile by ID
```
GET /api/profile/:id
```

**Example:**
```bash
curl http://localhost:3005/api/profile/1
```

**Response:**
```json
{
  "id": 1,
  "name": "John Doe",
  "role": "Software Engineer",
  "description": "Full-stack developer with 5 years of experience in building scalable web applications"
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

### Health Check
```
GET /
```

## Middlewares

- **Helmet**: Security headers
- **CORS**: Cross-Origin Resource Sharing
- **Express JSON**: Parse JSON request bodies
- **Express URLEncoded**: Parse URL-encoded request bodies
- **Morgan**: HTTP request logging

## Error Handling

The API includes proper error handling for:
- Invalid ID format (400)
- Profile not found (404)
- Invalid endpoints (404)
- Server errors (500)
