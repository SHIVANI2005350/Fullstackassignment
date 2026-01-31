# FounderDeals - Startup Benefits Platform

## Setup Complete ✅

A full-stack application that provides exclusive SaaS deals to startups.

---

## Quick Start

```bash
# Navigate to project directory
cd /home/claude/project/full_stack_assignment

# Make startup script executable and run
chmod +x start-app.sh
./start-app.sh
```

Or start servers individually:

```bash
# Terminal 1 - Backend
cd backend
npm install
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm install
npm run dev
```

---

## Access URLs

| Service | URL |
|---------|-----|
| Frontend (Landing) | http://localhost:3000 |
| Deals Page | http://localhost:3000/deals |
| Login | http://localhost:3000/login |
| Register | http://localhost:3000/register |
| Dashboard | http://localhost:3000/dashboard |
| Backend API | http://localhost:5000 |
| Health Check | http://localhost:5000/api/health |

---

## Tech Stack

### Frontend
- **Framework**: Next.js 16.1.6 (App Router with Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **State**: React Context (AuthContext)

### Backend
- **Runtime**: Node.js with Express 5.2.1
- **Language**: TypeScript
- **Database**: MongoDB (Mongoose 9.1.5) with in-memory fallback
- **Auth**: JWT (jsonwebtoken)
- **Password**: bcryptjs

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/me` | Get current user (protected) |

### Deals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/deals` | Get all deals |
| GET | `/api/deals/:slug` | Get single deal |

### Claims
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/claims` | Claim a deal (protected) |
| GET | `/api/claims/my` | Get user's claimed deals (protected) |

---

## Sample API Requests

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

### Get Deals
```bash
curl http://localhost:5000/api/deals
```

### Claim a Deal (requires token)
```bash
curl -X POST http://localhost:5000/api/claims \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"dealId":"DEAL_ID_HERE"}'
```

---

## Seeded Data

The application comes with 5 pre-seeded deals:

1. **AWS Activate** - $10,000 in AWS credits (Locked)
2. **Notion Plus** - 6 months free (Unlocked)
3. **HubSpot for Startups** - 90% off first year (Locked)
4. **Stripe Atlas** - 50% off incorporation (Unlocked)
5. **Mixpanel** - $50,000 in credits (Locked)

---

## User Verification System

- **isLocked** deals require user verification
- **isVerified** users can claim locked deals
- Non-verified users can only claim unlocked deals

---

## Project Structure

```
full_stack_assignment/
├── backend/
│   ├── src/
│   │   ├── config/db.ts          # MongoDB connection
│   │   ├── controllers/          # Request handlers
│   │   ├── middleware/           # Auth & error handling
│   │   ├── models/               # Mongoose schemas
│   │   ├── routes/               # API routes
│   │   ├── utils/                # Seeder & DB adapter
│   │   └── server.ts             # Entry point
│   ├── .env                      # Environment variables
│   └── package.json
│
├── frontend/
│   ├── app/
│   │   ├── (auth)/               # Login & Register pages
│   │   ├── (dashboard)/          # User dashboard
│   │   ├── deals/                # Deals listing & detail
│   │   ├── layout.tsx            # Root layout
│   │   └── page.tsx              # Landing page
│   ├── components/               # Shared components
│   ├── context/                  # Auth context
│   ├── lib/                      # API client
│   └── package.json
│
├── start-app.sh                  # Startup script
└── SETUP-GUIDE.md               # This file
```

---

## Environment Configuration

### Backend (.env)
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/startup-benefits
JWT_SECRET=your_secret_key_here
```

The backend includes an in-memory database fallback when MongoDB is unavailable, making it easy to run without a database server.

---

## Development Notes

1. **CORS**: Backend configured for `http://localhost:3000`
2. **Timeout**: MongoDB connection timeout set to 3 seconds
3. **In-Memory Mode**: Auto-seeds 5 deals when MongoDB unavailable
4. **Token Storage**: Frontend stores JWT in localStorage

---

## Verified Working Features ✅

- ✅ User registration with password hashing
- ✅ User login with JWT token generation
- ✅ Protected routes with middleware
- ✅ Deal listing with locked/unlocked status
- ✅ In-memory database fallback
- ✅ Auto-seeding of sample deals
- ✅ CORS configured for frontend-backend communication
- ✅ Responsive UI with Tailwind CSS
- ✅ Animated components with Framer Motion
