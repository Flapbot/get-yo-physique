# GetYoPhysique

A clean, minimal MVP fitness companion app.

## Project Structure

```
getyophysique/
├── backend/          # Node.js + Express API
├── frontend/         # React SPA
└── README.md         # This file
```

## Quick Start

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

4. Make sure MongoDB is running (or update `MONGODB_URI` in `.env`).

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`.

### Frontend Setup

1. Open a new terminal and navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## Features

- User authentication (register/login with JWT)
- Profile management (name, age, gender, height, weight, goal)
- Personalized workout plans (based on goal)
- Personalized diet plans (based on goal and gender)
- Progress tracking (weight logging, workout completion)
- Clean, minimal dashboard

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication
- bcryptjs for password hashing

**Frontend:**
- React
- React Router
- Fetch API for HTTP requests

## API Endpoints

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `GET /api/user/profile` - Get profile
- `PUT /api/user/profile` - Update profile
- `GET /api/progress` - Get progress entries
- `POST /api/progress` - Create progress entry
- `GET /api/plans/workout` - Get workout plan
- `GET /api/plans/diet` - Get diet plan
- `GET /api/health` - Health check

## Notes

- This is an MVP - keep it simple and extend as needed
- Make sure MongoDB is running before starting the backend
- All API endpoints except `/api/auth/register` and `/api/auth/login` require authentication
- JWT tokens are stored in localStorage on the frontend

