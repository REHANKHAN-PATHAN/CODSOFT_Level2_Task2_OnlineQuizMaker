# QuizMaster - Online Quiz Maker

A full-stack MERN application for creating, sharing, and taking interactive quizzes.

## Tech Stack

- **Frontend:** React.js + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT + bcryptjs

## Features

- User registration & login with JWT
- Create, edit, publish quizzes with multiple questions
- Quiz taking with timer, progress bar, and question navigation
- Detailed results with answer review
- User dashboard with stats and activity
- Admin dashboard for managing quizzes
- Dark mode support
- Responsive design
- Search, filter, and pagination for quizzes

## Project Structure

```
quiz-master/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── common/     # Shared UI components
│   │   │   ├── layout/     # Layout components
│   │   │   └── quiz/       # Quiz-specific components
│   │   ├── context/        # React Context providers
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── utils/          # Helper functions
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── server/                 # Express backend
│   ├── config/             # Database config
│   ├── controllers/        # Route handlers
│   ├── middleware/          # Auth & error middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── seeds/              # Seed data script
│   ├── package.json
│   └── server.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd quiz-master
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

4. **Seed Database (Optional)**
   ```bash
   cd ../server
   npm run seed
   ```
   This creates sample users, quizzes, and results for testing.

5. **Start Development Servers**

   In one terminal:
   ```bash
   cd server
   npm run dev
   ```

   In another terminal:
   ```bash
   cd client
   npm run dev
   ```

6. **Open in Browser**
   ```
   http://localhost:5173
   ```

## Environment Variables

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/quizmaster
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=30d
```

## Default Seed Data

After running `npm run seed`:

| Role    | Email              | Password   |
|---------|-------------------|------------|
| Admin   | admin@admin.com   | password123|
| User    | alice@example.com | password123|
| User    | bob@example.com   | password123|
| User    | charlie@example.com | password123|

## API Endpoints

### Auth
| Method | Endpoint                | Description         |
|--------|------------------------|---------------------|
| POST   | /api/auth/register     | Register user       |
| POST   | /api/auth/login        | Login user          |
| GET    | /api/auth/profile      | Get profile         |
| PUT    | /api/auth/profile      | Update profile      |
| PUT    | /api/auth/change-password | Change password  |
| DELETE | /api/auth/account      | Delete account      |

### Quizzes
| Method | Endpoint                    | Description         |
|--------|----------------------------|---------------------|
| GET    | /api/quizzes               | Get all quizzes     |
| GET    | /api/quizzes/popular       | Popular quizzes     |
| GET    | /api/quizzes/my-quizzes    | My quizzes          |
| GET    | /api/quizzes/:id           | Get quiz by ID      |
| POST   | /api/quizzes               | Create quiz         |
| PUT    | /api/quizzes/:id           | Update quiz         |
| DELETE | /api/quizzes/:id           | Delete quiz         |
| PUT    | /api/quizzes/:id/publish   | Publish quiz        |
| PUT    | /api/quizzes/:id/unpublish | Unpublish quiz      |

### Results
| Method | Endpoint                         | Description         |
|--------|---------------------------------|---------------------|
| POST   | /api/results                    | Submit result       |
| GET    | /api/results                    | Get my results      |
| GET    | /api/results/recently-played    | Recently played     |
| GET    | /api/results/dashboard-stats    | Dashboard stats     |
| GET    | /api/results/quiz/:quizId       | Quiz results        |
| GET    | /api/results/:id                | Result detail       |
