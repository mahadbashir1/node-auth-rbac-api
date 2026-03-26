# 🔐 Node.js Authentication & Authorization API

A secure RESTful API built with **Node.js**, **Express**, and **MongoDB** that provides complete user authentication and role-based authorization. Features JWT token management, bcrypt password hashing, and cookie-based session handling.

---

## ✨ Features

- **User Signup** — Register new users with name, email, password, and role
- **User Login** — Authenticate users and receive JWT tokens
- **Password Hashing** — Secure password storage using bcrypt with salt rounds
- **JWT Authentication** — Stateless token-based authentication with 2-hour expiry
- **Cookie-Based Tokens** — HTTP-only cookies for secure token storage
- **Role-Based Access Control (RBAC)** — Three distinct roles: `Admin`, `Student`, `Visitor`
- **Protected Routes** — Middleware-guarded endpoints based on user roles
- **Duplicate Email Prevention** — Checks for existing users before registration
- **Clean MVC Architecture** — Organized into Controllers, Middlewares, Models, Routes, and Config

---

## 🏗️ Project Structure

```
├── index.js                # Entry point — Express server setup
├── config/
│   └── database.js         # MongoDB connection using Mongoose
├── models/
│   └── User.js             # User schema (name, email, password, role)
├── Controllers/
│   └── auth.js             # Signup & Login logic
├── Middlewares/
│   └── auth.js             # JWT verification & role-based middleware
├── routes/
│   └── user.js             # API route definitions
├── .env                    # Environment variables (not tracked in git)
├── .gitignore
└── package.json
```

---

## 🔧 Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **MongoDB Atlas** | Cloud database |
| **Mongoose** | MongoDB ODM |
| **JSON Web Tokens** | Authentication tokens |
| **bcrypt** | Password hashing |
| **cookie-parser** | Cookie handling |
| **dotenv** | Environment variable management |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (or a local MongoDB instance)

### 1. Clone the Repository

```bash
git clone https://github.com/MahadBashir/node-auth-rbac-api.git
cd node-auth-rbac-api
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
PORT=4000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

### 4. Start the Server

```bash
# Production
npm start

# Development (with auto-reload)
npm run dev
```

The server will start at `http://localhost:4000`.

---

## 📡 API Endpoints

All routes are prefixed with `/api/v1`.

### Public Routes

| Method | Endpoint | Description | Body Parameters |
|---|---|---|---|
| `POST` | `/api/v1/signup` | Register a new user | `name`, `email`, `password`, `role` |
| `POST` | `/api/v1/login` | Login & get JWT token | `email`, `password` |

### Protected Routes (Require JWT Token)

| Method | Endpoint | Required Role | Description |
|---|---|---|---|
| `GET` | `/api/v1/test` | Any authenticated user | General protected route |
| `GET` | `/api/v1/student` | `Student` | Student-only route |
| `GET` | `/api/v1/admin` | `Admin` | Admin-only route |

---

## 📝 API Usage Examples

### Signup

```bash
curl -X POST http://localhost:4000/api/v1/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword",
    "role": "Student"
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "user created successfully"
}
```

### Login

```bash
curl -X POST http://localhost:4000/api/v1/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword"
  }'
```

**Response:**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1...",
  "user": {
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Student"
  },
  "message": "User logged in successfully"
}
```

### Access a Protected Route

```bash
curl -X GET http://localhost:4000/api/v1/student \
  -H "Content-Type: application/json" \
  -d '{ "token": "your_jwt_token_here" }'
```

---

## 🔒 How Authentication Works

1. **Signup** — User submits credentials → password is hashed with bcrypt → user is saved to MongoDB
2. **Login** — User submits email & password → bcrypt verifies the password → JWT is generated with user's email, ID, and role → token is sent as an HTTP-only cookie and in the response body
3. **Protected Routes** — Client sends JWT token → middleware verifies it → role-based middleware checks user role → access is granted or denied

---

## 🛡️ User Roles

| Role | Access Level |
|---|---|
| `Admin` | Full access to admin-only routes |
| `Student` | Access to student-specific routes |
| `Visitor` | Basic authenticated access only |

---

## 📄 License

This project is licensed under the ISC License.
