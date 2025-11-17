# Full Stack Todo List Application

A complete full-stack Todo List application built with React (TypeScript) frontend and Node.js (TypeScript) backend, featuring user authentication, JWT tokens, and MongoDB database.

## Features

### User Management
- ✅ User Registration
- ✅ User Login
- ✅ Forgot Password (with email reset)
- ✅ Reset Password
- ✅ JWT Authentication

### Todo Management
- ✅ Create Todo
- ✅ Update Todo
- ✅ List Todos
- ✅ Delete Todo
- ✅ Mark Todo as Complete/Incomplete

## Tech Stack

### Backend
- **Node.js** with TypeScript
- **Express.js** for API routes
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **nodemailer** for email functionality
- **express-validator** for input validation
- **cors** for cross-origin requests

### Frontend
- **React** with TypeScript
- **Vite** for build tooling
- **React Router** for routing
- **Zustand** for global state management
- **React Query** for API data fetching
- **React Hook Form** with Zod schemas for form handling
- **Tailwind CSS** for styling

## Project Structure

```
/
├── backend/
│   ├── src/
│   │   ├── controller/
│   │   │   ├── authController.ts
│   │   │   └── todoController.ts
│   │   ├── middleware/
│   │   │   └── auth.ts
│   │   ├── models/
│   │   │   ├── user.ts
│   │   │   ├── todo.ts
│   │   │   └── log.ts
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   └── todo.ts
│   │   ├── utils/
│   │   │   ├── apiError.ts
│   │   │   ├── apiResponse.ts
│   │   │   ├── asyncHandler.ts
│   │   │   └── jwt.ts
│   │   ├── app.ts
│   │   ├── db/
│   │   │   └── index.ts
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── auth.ts
│   │   │   ├── todo.ts
│   │   │   └── index.ts
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.tsx
│   │   │   │   ├── Register.tsx
│   │   │   │   ├── ForgotPassword.tsx
│   │   │   │   └── ResetPassword.tsx
│   │   │   ├── todos/
│   │   │   │   ├── TodoList.tsx
│   │   │   │   ├── TodoItem.tsx
│   │   │   │   └── AddTodo.tsx
│   │   │   └── Layout.tsx
│   │   ├── store/
│   │   │   └── authStore.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account (free tier)
- Gmail account for email functionality

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory with the following variables:
   ```
   PORT=4000
   MONGO_URI=your-mongodb-atlas-connection-string
   ACCESS_TOKEN_SECRET=your-access-token-secret
   REFRESH_TOKEN_SECRET=your-refresh-token-secret
   EMAIL_USER=your-gmail@gmail.com
   EMAIL_PASS=your-gmail-app-password
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Todos (Protected Routes)
- `GET /api/todos` - Get all todos for authenticated user
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion status

## Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  resetToken: String,
  resetTokenExpiry: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Todo Model
```javascript
{
  title: String (required),
  description: String,
  completed: Boolean (default: false),
  user: ObjectId (ref: 'User', required),
  createdAt: Date,
  updatedAt: Date
}
```

### Log Model
```javascript
{
  message: String (required),
  level: String (enum: ['error', 'warn', 'info']),
  user: ObjectId (ref: 'User'),
  timestamp: Date,
  stack: String
}
```

## Assumptions Made

1. **Email Service**: Used Gmail SMTP for password reset emails. In production, consider using services like SendGrid or AWS SES.
2. **Token Expiry**: Access tokens expire in 40 minutes, refresh tokens in 7 days.
3. **Password Reset**: Reset tokens are valid for 10 minutes.
4. **Database**: Using MongoDB Atlas free tier. Collections are created automatically.
5. **Frontend State**: Using Zustand for state management with localStorage persistence.
6. **Error Handling**: Backend logs errors to MongoDB, frontend shows user-friendly messages.
7. **Validation**: Input validation on both frontend (Zod) and backend (express-validator).

## Running the Application

1. Start the backend server (runs on port 4000)
2. Start the frontend server (runs on port 5173 by default)
3. Open http://localhost:5173 in your browser
4. Register a new account or login
5. Start managing your todos!

## Demo Video

[Include link to Google Drive demo video here]

The demo video shows:
- User registration
- User login
- Adding a new todo
- Updating a todo
- Marking todo as complete/incomplete
- Deleting a todo

## Future Enhancements

- Add todo categories/tags
- Implement todo sharing between users
- Add due dates and reminders
- Implement real-time updates with WebSockets
- Add user profile management
- Implement pagination for large todo lists
- Add search and filtering functionality