# MERN Appliance Manager

## Overview
Full-stack MERN application:
- **MongoDB** (Mongoose) for data storage
- **Express/Node.js** backend (API + auth)
- **React** frontend (SPA) with charts

Features:
- Login/logout with JWT
- CRUD for appliances (add, update, delete, list)
- Search/filter by make and type
- Analytics dashboard with charts and date filters
- Modern responsive UI

## Setup

### Backend
1. Install Node dependencies
```bash
cd backend
npm install
```
2. Start MongoDB (e.g., `mongod` locally or use MongoDB Atlas) and set `MONGO_URI` in `backend/.env` (copy from `.env.example`).
3. Create an initial user (register endpoint) or insert directly into DB:
```bash
# Example using curl to create admin
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d '{"username":"admin","password":"admin123"}'
```
4. Start backend:
```bash
npm run dev   # or npm start
```

### Frontend
1. Install frontend dependencies
```bash
cd frontend
npm install
npm start
```
2. Open `http://localhost:3000`

## Notes
- JWT secret is in `.env`; change for production.
- This is a starter app; consider production hardening: input validation, rate-limiting, HTTPS, RBAC, etc.