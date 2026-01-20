# GetYoPhysique Backend

Backend API for the GetYoPhysique fitness app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

3. Make sure MongoDB is running on your system (or update `MONGODB_URI` in `.env` to point to your MongoDB instance).

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000` (or the PORT specified in your `.env`).

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user (requires auth)

### User
- `GET /api/user/profile` - Get user profile (requires auth)
- `PUT /api/user/profile` - Update user profile (requires auth)

### Progress
- `GET /api/progress` - Get progress entries (requires auth)
- `POST /api/progress` - Create new progress entry (requires auth)

### Plans
- `GET /api/plans/workout` - Get workout plan (requires auth)
- `GET /api/plans/diet` - Get diet plan (requires auth)

### Health
- `GET /api/health` - Health check endpoint

