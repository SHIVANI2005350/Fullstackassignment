# Startup Benefits Platform

A full-stack application providing exclusive SaaS deals to startups. Built with Next.js, Express, and MongoDB.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT Auth.
- **Design**: "Premium" aesthetic with glassmorphism, gradients, and smooth animations.

## End-to-End Application Flow

1.  **Landing Page**: Users arrive at a high-conversion landing page showcasing the value proposition.
2.  **Registration**: Users sign up via `/register`. Passwords are hashed.
3.  **Explore Deals**: Users browse `/deals`.
    - Public deals are visible to everyone.
    - **Locked deals** (high value) are visible but cannot be claimed without verification.
4.  **Verification**: In this demo, users are "verified" manually or via admin flows (database flag `isVerified`). Non-verified users logging in can see their status in the dashboard.
    - *Note: For testing purposes, you can manually set `isVerified: true` in the MongoDB `users` collection for a user.*
5.  **Claiming**:
    - User clicks "Claim".
    - Backend checks if deal is locked and user is verified.
    - If eligible, a `Claim` record is created.
6.  **Dashboard**: User views their claimed deals and status.

## Interaction between Frontend and Backend

- The Frontend uses a centralized API client (`lib/api.ts`) to communicate with the Backend API running on port 5000.
- JWT tokens are stored in `localStorage` and sent via the `Authorization` header (`Bearer <token>`).
- `AuthContext` manages the global user state.

## Setup & Running

### Prerequisites
- Node.js (v18+)
- MongoDB (running locally or accessible via URI)

### Backend
1.  Navigate to `backend`:
    ```bash
    cd backend
    npm install
    ```
2.  Set up `.env`:
    ```
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/startup-benefits
    JWT_SECRET=your_secret
    ```
3.  Seed the database:
    ```bash
    npm run seed
    ```
4.  Start the server:
    ```bash
    npm run dev
    ```

### Frontend
1.  Navigate to `frontend`:
    ```bash
    cd frontend
    npm install
    ```
2.  Start the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:3000](http://localhost:3000).

## UI/UX Considerations
-   **Animations**: Used `framer-motion` for page transitions and micro-interactions (hover states, card entry).
-   **Design**: Clean, whitespace-heavy layout with purposeful use of color (Indigo/Purple gradients) to denote "Premium".
-   **Performance**: Server Components used where possible (though `useAuth` requirement pushed many to Client), but optimized with `Suspense` logic where applicable.

## Known Limitations & Improvements
-   **Verification Flow**: Currently, verification is a simple boolean flag. In a real app, this would involve document upload or email domain verification.
-   **Admin Panel**: No UI for admins to add deals or verify users (database access required).
-   **MongoDB Dependency**: Requires a running MongoDB instance.

## Author
Aniket
