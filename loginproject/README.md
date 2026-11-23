<div align="center">

# Login Project

### A minimal React login and dashboard interface built with Vite.

[![React](https://img.shields.io/badge/React-UI-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-Development_Server-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

---

## Overview

Login Project is a small React application created with Vite. It presents a username/password login form and displays a dashboard after the login request succeeds.

The project demonstrates React component composition, state management with `useState`, form submission, and communication with an HTTP API using the browser Fetch API.

## Functionality

- Username input
- Password input
- Form submission handler
- POST request to a login API
- Basic error message display
- Dashboard view after a successful response
- Username passed from the login component to the dashboard

## Technology Stack

| Area | Technologies |
|---|---|
| UI library | React 19 |
| Build and development | Vite |
| Language | JavaScript (ES modules) |
| Styling | CSS |
| HTTP communication | Browser Fetch API |

## Project Structure

```text
loginproject/
├── public/
├── src/
│   ├── assets/
│   │   └── styles.css
│   ├── App.jsx
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Vite prints the local development URL in the terminal after startup.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Backend Integration Requirement

The login form sends a request to:

```text
POST http://localhost:8080/api/login
```

It sends a JSON body containing:

```json
{
  "username": "your_username",
  "password": "your_password"
}
```

For a successful login, the frontend expects a JSON response containing a `username` property, which it passes to the dashboard.

**Important:** The supplied `loginproject` directory contains the React/Vite frontend only. It does not include the backend implementation for `/api/login`. A compatible backend must be created and started separately for the login flow to work end-to-end.

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Learning Focus

- React functional components
- `useState` for local component state
- Controlled form inputs
- Handling form submission
- Calling APIs with Fetch
- Conditional rendering
- Passing data through component props
- Running and building a Vite application

## Notes

- This directory is a frontend-only demonstration in the supplied source.
- The login API URL is currently hardcoded to `localhost:8080`.
- The API response shape must match what the frontend expects.
- Do not use this sample as production authentication without implementing server-side authentication, validation, secure session/token handling, and appropriate error handling.

## Author

**Shubham Kumar** · [GitHub](https://github.com/shubhamthakur9771)

[Back to repository overview](../README.md)
