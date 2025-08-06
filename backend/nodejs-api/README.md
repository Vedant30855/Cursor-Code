# Node.js Express API

A robust REST API built with Express.js, featuring user and todo management.

## Features

- 🚀 Express.js server with modern middleware
- 🛡️ Security with Helmet and CORS
- 📝 RESTful API endpoints for users and todos
- 🔄 Hot reload with Nodemon
- 📊 Request logging with Morgan
- 🧪 Testing setup with Jest and Supertest

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start

# Run tests
npm test
```

## API Endpoints

### Base URL: http://localhost:3001

### General
- `GET /` - API information
- `GET /api/health` - Health check

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user

### Todos
- `GET /api/todos` - Get all todos (filter by ?userId=X)
- `POST /api/todos` - Create new todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo

## Example Requests

### Create User
```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

### Create Todo
```bash
curl -X POST http://localhost:3001/api/todos \
  -H "Content-Type: application/json" \
  -d '{"userId": 1, "title": "Learn Node.js"}'
```

## Environment Variables

Create a `.env` file:

```env
NODE_ENV=development
PORT=3001
JWT_SECRET=your-secret-key
```

## Technologies Used

- Express.js
- Helmet (Security)
- CORS
- Morgan (Logging)
- Dotenv (Environment variables)
- Nodemon (Development)
- Jest & Supertest (Testing)

Happy coding! 🚀