# NagarSeva — Citizen Service Portal

A full-stack civic complaint management system built with **Next.js 15**, **NestJS**, **Prisma**, and **PostgreSQL**.

## Tech Stack

**Frontend:** Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, TanStack Query, Zustand

**Backend:** NestJS, Passport JWT, Prisma ORM, PostgreSQL, class-validator

**Tooling:** Turborepo, Docker Compose, Swagger/OpenAPI

## Project Structure

```
├── apps/
│   ├── web/          → Next.js frontend (port 3000)
│   └── api/          → NestJS backend (port 3001)
├── packages/
│   ├── database/     → Prisma schema & client
│   └── shared/       → Types, constants, Zod schemas
├── docker-compose.yml
└── turbo.json
```

## Getting Started

### Prerequisites
- Node.js 20+
- Docker (for PostgreSQL & Redis)

### Setup

```bash
# Install dependencies
npm install

# Start PostgreSQL & Redis
docker compose up -d

# Copy env
cp .env.example .env

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Start development
npm run dev
```

The frontend runs at `http://localhost:3000` and the API at `http://localhost:3001`.

API docs available at `http://localhost:3001/docs`.

## Features

- Citizen complaint submission with categories and priority levels
- Real-time complaint status tracking
- Ward-wise analytics dashboard
- Role-based access (Citizen, Official, Admin)
- Comment threads on complaints
- JWT authentication

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login |
| GET | /api/users/me | Current user profile |
| GET | /api/complaints | List complaints |
| POST | /api/complaints | Create complaint |
| GET | /api/complaints/:id | Complaint detail |
| PATCH | /api/complaints/:id | Update status/priority |
| POST | /api/complaints/:id/comments | Add comment |
| GET | /api/complaints/stats | Dashboard stats |
| GET | /api/wards | List wards |
