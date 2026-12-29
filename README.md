# RECIPEBOX — Your Personal Recipe Manager

Modern MERN recipe management app for discovering, saving, organizing, meal planning, and grocery shopping — designed for Pakistani home cooks.

## Stack

- **Client:** React (Vite), Tailwind CSS, React Router, Framer Motion, Lucide, Axios
- **Server:** Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Cloudinary

## Setup

### 1. Database

Run MongoDB locally or set an Atlas URI in `server/.env`.

### 2. Server

```bash
cd server
cp .env.example .env
# edit MONGODB_URI, JWT_SECRET, and optional Cloudinary keys
npm install
npm run seed
npm run dev
```

API: `http://localhost:5000`

### 3. Client

```bash
cd client
npm install
npm run dev
```

App: `http://localhost:5173`

## Scripts

| Location | Command | Purpose |
|----------|---------|---------|
| server | `npm run dev` | Start API with nodemon |
| server | `npm run seed` | Seed recipe categories |
| client | `npm run dev` | Start Vite dev server |
| client | `npm run build` | Production build |

## Features

- Auth (register / login / JWT protected routes)
- Recipe CRUD with optional Cloudinary images
- Discovery, search, filters, categories
- Favorites
- Weekly meal planner
- Shopping lists (manual + from recipes)

## Environment

See [server/.env.example](server/.env.example). Never commit real secrets.
