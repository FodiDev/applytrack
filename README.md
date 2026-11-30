# ApplyTrack — Job Application Tracker

ApplyTrack is a full-stack job application management platform designed to help job seekers organize applications, track recruitment progress, manage interviews and monitor their job search.

## Features

- User authentication and authorization
- Job application management (CRUD)
- Application status tracking
- Dashboard with application statistics
- Search and filtering
- Interview notes and reminders
- Application analytics
- CSV export

## Technology Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- React Router
- Axios
- Recharts
- Framer Motion

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
applytrack/
├── frontend/
└── backend/
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    └── utils/
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd applytrack
```

### 2. Install frontend dependencies

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

```bash
cd ../backend
npm install
```

### 4. Configure environment variables

Create `.env` files in the frontend and backend directories.

Configure the required API URL, MongoDB connection string and JWT secret.

### 5. Start the backend

```bash
cd backend
npm run dev
```

### 6. Start the frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

## Project Objective

ApplyTrack is being developed as a portfolio project to demonstrate practical full-stack software development skills, including REST API development, database management, authentication, frontend architecture and deployment.

## Status

Currently in active development.

## Author

Software Developer Portfolio Project.
