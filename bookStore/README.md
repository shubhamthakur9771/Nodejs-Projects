<div align="center">

# Book Store

### A book and course browsing application with React frontend and Express / MongoDB backend.

[![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-API-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)](https://react.dev/)

</div>

---

## Overview

Book Store is a MERN-style application with a React frontend and a Node.js / Express backend. The frontend contains pages and components for browsing books/courses, account signup and login, and general site navigation. The backend exposes user signup/login and book-list routes backed by MongoDB.

## Features Present in the Source

### Frontend

- Home page and navigation
- Course and book listing components
- Signup and login interfaces
- About and Contact pages
- Authentication context
- React Router navigation
- Form handling with React Hook Form
- Axios requests and toast notifications
- Carousel-related dependencies and UI components

### Backend

- Express application
- MongoDB connection through Mongoose
- User signup endpoint
- User login endpoint
- Password hashing and comparison with bcryptjs
- Book-list endpoint
- Mongoose models for users and books

**API routes in the supplied backend:**

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/user/signup` | Register a user |
| `POST` | `/user/login` | Authenticate a user |
| `GET` | `/book/` | Retrieve the book collection |

## Technology Stack

| Area | Technologies |
|---|---|
| Runtime | Node.js |
| Backend | Express 4 |
| Database | MongoDB, Mongoose |
| Password handling | bcryptjs |
| Frontend | React, Vite |
| Routing | React Router |
| HTTP client | Axios |
| Forms and notifications | React Hook Form, React Hot Toast, SweetAlert2 |
| UI | Tailwind CSS, DaisyUI, React Slick |

## Project Structure

```text
bookStore/
├── Backend/
│   ├── controller/
│   ├── model/
│   ├── route/
│   ├── index.js
│   └── package.json
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── courses/
│   │   └── home/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB connection string

### 1. Start the backend

```bash
cd Backend
npm install
```

Create `Backend/.env`:

```env
PORT=4000
MongoDBURI=your_mongodb_connection_string
```

Start the backend:

```bash
npm start
```

The backend defaults to port `4000` if `PORT` is not supplied.

### 2. Start the frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

**API URL configuration:** The supplied frontend source currently uses `http://localhost:4001` for its book and user requests, while the backend defaults to port `4000`. Align the frontend API URLs and backend `PORT` before testing the integrated application. For example, either configure the backend to use port `4001` or update the frontend requests to use the backend's actual port.

## Available Scripts

### Backend

| Command | Purpose |
|---|---|
| `npm start` | Start the Express server through Nodemon |

### Frontend

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Learning Focus

- Creating Express routes and controllers
- Connecting Express to MongoDB with Mongoose
- Defining user and book models
- Hashing and checking passwords
- Building signup and login flows
- Connecting React forms to REST endpoints
- Managing frontend routes and authentication context
- Organizing a frontend/backend project

## Notes and Limitations

- The backend currently exposes signup, login, and book-list routes in the supplied source.
- The frontend contains additional UI pages and components; their presence does not imply a matching backend feature is implemented.
- The login controller should be reviewed for missing-user handling before production use, because the current source attempts to compare the password after looking up the user.
- Configure the frontend API port to match the backend port.
- Never commit database credentials or `.env` files.

## Author

**Shubham Kumar** · [GitHub](https://github.com/shubhamthakur9771)

[Back to repository overview](../README.md)
