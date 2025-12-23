# Job Platform

A modern job platform built with TanStack Start (React) and Node.js, featuring job listings, applications, and an admin area.

## Tech Stack

- **Frontend:** React with TanStack Start
- **Backend:** Node.js with TypeScript
- **Database:** PostgreSQL with DrizzleORM

## Features

- Browse open positions with filtering by department
- View detailed job descriptions
- Apply to specific positions or apply spontaneously
- Admin area for managing positions and viewing applications
- PDF resume upload support

## Setup

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up environment variables:

Create a `.env` file in the `server` directory:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/jobplatform
PORT=3001
UPLOAD_DIR=./uploads
```

3. Set up the database:

```bash
# Generate migration files
npm run db:generate

# Run migrations
npm run db:migrate

# Seed sample data (optional)
npm run db:seed --workspace=server
```

4. Start the development servers:

```bash
npm run dev
```

This will start:
- Frontend server on `http://localhost:3000`
- Backend API server on `http://localhost:3002`

### Running Individual Services

To run services separately:

```bash
# Frontend only
npm run dev --workspace=app

# Backend only
npm run dev --workspace=server
```

## Project Structure

```
├── app/              # TanStack Start frontend
├── server/           # Node.js backend API
│   ├── src/
│   │   ├── db/      # Database schema and migrations
│   │   └── routes/  # API routes
└── package.json      # Root workspace configuration
```

## Architecture

- **Monorepo structure** using npm workspaces
- **RESTful API** for backend communication
- **Type-safe** database queries with DrizzleORM
- **Server-side rendering** with TanStack Start
- **File upload** handling for PDF resumes

## Key Decisions

- Used TanStack Start for modern React SSR capabilities
- DrizzleORM for type-safe database operations
- Separate frontend and backend for clear separation of concerns
- Simple admin area without authentication (can be added later)

