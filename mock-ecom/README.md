# Mock E-Com Cart — Starter Repo

**Stack:** React (Vite) frontend, Node + Express backend, MongoDB (mongoose).  
This starter implements the required APIs and a Vite React frontend with cart flow and mock checkout.

## Contents
- `/backend` — Express API + MongoDB (mongoose). Routes:
  - `GET /api/products`
  - `POST /api/cart`
  - `DELETE /api/cart/:id`
  - `GET /api/cart`
  - `POST /api/checkout`
- `/frontend` — Vite + React app (Products grid, Cart view, Checkout form)
- `README.md` — this file

## Quick setup (local)

### Prerequisites
- Node 18+
- npm or yarn
- MongoDB URI (local or Atlas)

### Backend
```bash
cd backend
cp .env.example .env      # set MONGODB_URI
npm install
npm run seed              # seed sample products
npm run dev               # starts at http://localhost:4000
```

### Frontend
```bash
cd frontend
npm install
npm run dev               # starts at http://localhost:5173
```

Open the frontend and use the UI to add/remove items and perform a mock checkout.

## Project highlights
- Simple REST API with MongoDB persistence (cart & products)
- Frontend built with React + Vite; fetches backend APIs
- Responsive layout (mobile-first)
- Error handling and basic validation
- Demo instructions: record a 1-2 minute Loom/YouTube showing adding items, updating quantity, removing items, and submitting checkout.

## Notes
- This is a starter template — feel free to expand (authentication, user persistence, better UI/UX).
- If you want a GitHub-ready project, initialize git and push this folder to your repo root.

