<div align="center">

# Node.js Projects

### Backend development and full-stack practice with Node.js, Express, MongoDB, and React.

[![Node.js](https://img.shields.io/badge/Node.js-JavaScript_Runtime-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express.js-Web_Framework-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

---

## About This Repository

This repository contains a collection of backend and full-stack projects built while learning and practicing the Node.js ecosystem. The projects cover Express APIs, MongoDB and Mongoose integration, authentication workflows, and React applications that communicate with backend services.

Each project is maintained in its own directory with a dedicated README containing its features, technology stack, setup instructions, and implementation notes.

## Projects

| Project | Overview | Main Technologies | Documentation |
|---|---|---|---|
| **Binkeyit** | Grocery-commerce application with user account workflows, API integration, and a React client | Node.js, Express, MongoDB, Mongoose, React, Redux Toolkit | [Open README](./binkeyit/README.md) |
| **Book Store** | Book and course browsing application with signup, login, and book-list APIs | Node.js, Express, MongoDB, Mongoose, React | [Open README](./bookStore/README.md) |
| **Login Project** | Small React login and dashboard interface using the Fetch API | React, Vite, JavaScript, CSS | [Open README](./loginproject/README.md) |

## Repository Structure

```text
Nodejs-Projects/
├── binkeyit/
│   ├── client/
│   ├── server/
│   └── README.md
│
├── bookStore/
│   ├── Backend/
│   ├── Frontend/
│   └── README.md
│
├── loginproject/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
│
└── README.md
```

## Technology Areas

- **Runtime and server:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Frontend:** React, React Router, Vite
- **State management:** Redux Toolkit, React Context
- **Authentication:** bcryptjs, JSON Web Tokens, cookies
- **HTTP communication:** Axios, Fetch API
- **Supporting services:** Cloudinary, Resend

The exact dependencies differ by project. Refer to each project's `package.json` and README rather than assuming one shared dependency set.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- [MongoDB](https://www.mongodb.com/) for the projects that use a database
- Git

Verify your local setup:

```bash
node --version
npm --version
git --version
```

### Clone the repository

```bash
git clone https://github.com/shubhamthakur9771/Nodejs-Projects.git
cd Nodejs-Projects
```

### Install and run a project

Each application has its own dependencies. Move into the relevant frontend or backend directory and follow that project's README.

For example, Binkeyit has separate client and server applications:

```bash
cd binkeyit/server
npm install
```

Open another terminal for its client:

```bash
cd binkeyit/client
npm install
npm run dev
```

Database connections, API credentials, and frontend/backend URLs must be configured locally as described in the individual project documentation.

## Learning Focus

- Structuring Node.js and Express applications
- Building REST endpoints with routes and controllers
- Connecting applications to MongoDB through Mongoose
- Implementing registration and login workflows
- Hashing passwords and handling authentication tokens
- Using middleware for request processing and authentication
- Connecting React interfaces to backend APIs
- Managing client-side routes and application state
- Configuring environment variables and local development services

## Important Notes

- These are independent projects, not a single monolithic application.
- Some projects require a separately running backend, MongoDB database, or third-party service credentials.
- The documentation describes the code present in this repository. A listed model or frontend API configuration does not necessarily mean the corresponding complete feature is implemented on the server.
- Do not commit `.env` files, passwords, API keys, database credentials, or generated secrets.
- Check each project's README for known configuration requirements and implementation limitations.

## Author

**Shubham Kumar**

[![GitHub](https://img.shields.io/badge/GitHub-shubhamthakur9771-181717?logo=github)](https://github.com/shubhamthakur9771)

---

<div align="center">

*Learning by building. Improving through practical development.*

</div>
