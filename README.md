# Palm Mind AI - Real-Time Chat Application

A full-stack real-time chat application developed as a technical assignment for Palm Mind AI.

The application provides user authentication, authorization, user management, real-time messaging using Socket.IO, MongoDB chat history, and an admin dashboard for displaying total users and total messages.

---

## Features

### Authentication

- User Registration
- User Login
- User Logout
- JWT-based authentication
- JWT stored in HTTP-only cookie
- Password hashing using bcrypt
- Protected routes

### Authorization

The application supports two roles:

- `USER`
- `ADMIN`

Normal users can access the chat application.

Admins can access:

- Dashboard
- User management
- Chat

Authorization is implemented on the backend as well as the frontend.

---

## User Management

- Create/Register users
- Get all users
- Get total number of users
- Delete users
- Display user name, email and role
- Password is never returned in API responses

---

## Real-Time Chat

The chat application uses Socket.IO for real-time communication.

Features include:

- Send messages in real time
- Receive messages instantly
- `message` Socket.IO event
- `user_join` Socket.IO event
- Display Socket.IO connection status
- Save messages in MongoDB


---

## Dashboard

The admin dashboard displays:

- Total Users
- Total Messages

Example:

```text
Total Users: 10
Total Messages: 125

Frontend
-React
-Vite
-JavaScript
-Tailwind CSS
-React Router
-Axios
-Socket.IO Client



Backend
-Node.js
-Express.js
-JavaScript
-MongoDB
-Mongoose
-JWT
-bcrypt
-Socket.IO
-Zod
-CORS
-dotenv


