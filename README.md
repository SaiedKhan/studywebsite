# TutorConnect — Tutor Marketplace

A production-ready tutor marketplace platform built with Next.js, Express, PostgreSQL, and Prisma.

## Architecture

```
studywebsite/
├── backend/                # Express REST API
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Mock data seeder
│   └── src/
│       ├── config/         # Environment, database, logger
│       ├── middleware/     # Auth, validation, error handling
│       ├── modules/        # Feature modules
│       │   ├── auth/       # JWT authentication
│       │   ├── tutors/     # Tutor listing & search
│       │   ├── leads/      # Student contact system
│       │   └── subjects/   # Subject management
│       ├── utils/          # Shared helpers
│       └── server.ts       # Express entry point
├── frontend/               # Next.js App Router
│   └── src/
│       ├── app/            # SSR pages
│       │   ├── tutors/
│       │   │   ├── home/           # /tutors/home
│       │   │   ├── [slug]/         # /tutors/math, /tutors/in-delhi
│       │   │   └── profile/[id]/   # /tutors/profile/:id
│       │   ├── subjects/           # /subjects
│       │   ├── login/              # /login
│       │   └── register/           # /register
│       ├── components/
│       │   ├── layout/     # Header, Footer
│       │   ├── tutors/     # TutorCard, FilterSidebar, etc.
│       │   └── ui/         # StarRating, Pagination
│       ├── lib/            # API client, utilities
│       └── types/          # TypeScript types
```

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | Next.js 14, React 18, TypeScript    |
| Styling   | Tailwind CSS                        |
| Backend   | Node.js, Express, TypeScript        |
| Database  | PostgreSQL + Prisma ORM             |
| Auth      | JWT (jsonwebtoken)                  |
| Validation| Zod                                 |
| Logging   | Winston                             |

## Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- npm or yarn

### 1. Setup Database

Create a PostgreSQL database:
```sql
CREATE DATABASE tutor_marketplace;
```

### 2. Backend Setup

```bash
cd backend
npm install

# Configure environment
# Edit .env with your PostgreSQL credentials

# Generate Prisma client & run migrations
npx prisma generate
npx prisma migrate dev --name init

# Seed the database with mock data
npx prisma db seed

# Start the API server
npm run dev
```

The API will be running at `http://localhost:4000`.

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be running at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint           | Description                    | Auth     |
|--------|--------------------|--------------------------------|----------|
| GET    | /api/health        | Health check                   | No       |
| POST   | /api/auth/register | Register new user              | No       |
| POST   | /api/auth/login    | Login                          | No       |
| GET    | /api/tutors        | List/search tutors (paginated) | No       |
| GET    | /api/tutors/cities | Available cities               | No       |
| GET    | /api/tutors/:id    | Single tutor profile           | No       |
| GET    | /api/subjects      | All subjects with counts       | No       |
| POST   | /api/leads         | Contact a tutor (create lead)  | Required |
| GET    | /api/leads         | Get my leads                   | Required |
| GET    | /api/leads/credits | Credit balance                 | Required |

### Tutor Search Query Parameters

| Parameter | Description              | Example           |
|-----------|--------------------------|-------------------|
| page      | Page number              | `1`               |
| limit     | Results per page (max 50)| `12`              |
| subject   | Filter by subject slug   | `math`            |
| city      | Filter by city name      | `Delhi`           |
| minRate   | Minimum hourly rate      | `500`             |
| maxRate   | Maximum hourly rate      | `1200`            |
| mode      | ONLINE, OFFLINE, or BOTH | `ONLINE`          |
| sort      | rating, price_asc, etc.  | `price_asc`       |
| search    | Free-text search         | `physics`         |

## Demo Credentials

| Role    | Email                    | Password    |
|---------|--------------------------|-------------|
| Admin   | admin@tutormarket.com    | admin123    |
| Student | student@example.com      | student123  |
| Tutor   | (any tutor email)        | tutor123    |

## SEO Routes

- `/tutors/home` — All tutors listing
- `/tutors/math` — Tutors by subject (any subject slug)
- `/tutors/in-delhi` — Tutors by city (prefix: `in-`)
- `/tutors/profile/:id` — Individual tutor profile
- `/subjects` — Browse all subjects

## Key Features

- **Server-Side Rendering** — All listing pages are SSR for SEO
- **Dynamic Filtering** — Subject, city, price, mode, search, sort
- **Pagination** — API + UI with SEO-friendly links
- **JWT Authentication** — Register, login, protected routes
- **Lead System** — Credit-based tutor contact with deduction
- **Responsive Design** — Mobile-first with Tailwind CSS
- **Error Handling** — Global error middleware + typed errors
- **Input Validation** — Zod schemas on all endpoints
- **Rate Limiting** — 100 requests/minute per IP
- **Structured Logging** — Winston with env-based formatting
