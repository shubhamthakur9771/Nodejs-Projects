<div align="center">

# Binkeyit

### Grocery-commerce application with a React client and Node.js / Express backend.

[![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-API-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-State_Management-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)

</div>

---

## Overview

Binkeyit is a grocery-commerce application project organized as two separate applications: a React frontend and a Node.js / Express backend. The repository contains user-account workflows, client-side API integration, MongoDB models, and supporting utilities for email delivery and image uploads.

## Features and Code Areas

### Backend

The Express server currently includes user-related API routes for:

- User registration
- Email verification
- Login and logout
- Access-token refresh
- Retrieving user details
- Updating user details
- Avatar upload
- Forgot-password and OTP verification
- Password reset

The backend also contains:

- Mongoose models for users, categories, subcategories, products, addresses, cart products, and orders
- Authentication middleware
- Multer upload middleware
- MongoDB connection utility
- Resend-based email utility and email templates
- Cloudinary image-upload utility
- Access-token, refresh-token, and OTP helper functions

**Implementation note:** The client API configuration lists additional category, product, cart, address, and order endpoints. In the supplied server source, the registered router is the user router; do not assume all those additional endpoints are implemented or mounted.

### Frontend

The React client includes:

- Registration and login pages
- Email verification and OTP verification pages
- Forgot-password and reset-password pages
- Home and search pages
- User menu and shared layout components
- Axios API utility
- Redux Toolkit store and user slice
- React Router navigation
- Toast notifications

## Technology Stack

| Area | Technologies |
|---|---|
| Runtime | Node.js |
| Backend | Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token, bcryptjs, cookie-parser |
| Middleware and security | CORS, Helmet, Morgan, Multer |
| Email | Resend |
| Image hosting | Cloudinary |
| Frontend | React, Vite, React Router |
| State management | Redux Toolkit, React Redux |
| HTTP client | Axios |
| Styling and UI | Tailwind CSS, React Icons, React Hot Toast |

## Project Structure

```text
binkeyit/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── common/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── route/
│   │   ├── store/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── route/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- A MongoDB database
- Resend API credentials for email workflows
- Cloudinary credentials for avatar/image uploads

### 1. Configure the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=8080
FRONTEND_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string

SECRET_KEY_ACCESS_TOKEN=your_access_token_secret
SECRET_KEY_REFRESH_TOKEN=your_refresh_token_secret

RESEND_API=your_resend_api_key

CLODINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLODINARY_API_KEY=your_cloudinary_api_key
CLODINARY_API_SECRET_KEY=your_cloudinary_api_secret
```

Use your own credentials. Never commit this file.

Start the backend:

```bash
npm run dev
```

The current server code listens on port `8080`. Its root endpoint is:

```text
http://localhost:8080/
```

### 2. Configure and run the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

The frontend API utility currently points to:

```text
http://localhost:8080
```

Make sure the frontend origin in `FRONTEND_URL` matches the local Vite origin you use.

## Available Scripts

### Server

| Command | Purpose |
|---|---|
| `npm run dev` | Start the server with Nodemon |
| `npm start` | Start the server with Node.js |

### Client

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Authentication Flow Areas

The source includes the following account-related flow:

1. Registration and password hashing
2. Email verification
3. Login and token generation
4. Authenticated user-detail and profile operations
5. Forgot-password OTP verification
6. Password reset
7. Refresh-token handling and logout

Actual behavior depends on valid MongoDB, Resend, Cloudinary, and token-secret configuration.

## Notes

- The frontend and backend have separate `package.json` files; install dependencies in both directories.
- MongoDB and third-party credentials are required for the corresponding server workflows.
- The source contains data models and frontend API definitions beyond the user routes currently mounted by the Express server. Treat those as project structure/configuration, not proof of complete end-to-end functionality.
- Keep credentials out of source control.

## Author

**Shubham Kumar** · [GitHub](https://github.com/shubhamthakur9771)

[Back to repository overview](../README.md)
