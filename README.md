# Course Management Application

A full-stack course management system built with Next.js, SQLite, and JWT authentication.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Backend**: Next.js API Routes, Node.js
- **Database**: SQLite with better-sqlite3
- **Authentication**: JWT (JSON Web Tokens) with bcryptjs password hashing
- **UI Components**: shadcn/ui with Tailwind CSS v4

## Features

- **User Authentication**
  - Secure user registration with email validation
  - Password hashing using bcryptjs
  - JWT-based authentication
  - Protected routes and API endpoints

- **Course Management (CRUD)**
  - Create new courses with name, description, and instructor
  - View all courses in a responsive grid layout
  - Edit existing course details
  - Delete courses with confirmation

- **Security**
  - Parameterized SQL queries to prevent SQL injection
  - Password strength validation (minimum 6 characters)
  - Unique email constraint in database
  - JWT token expiration (24 hours)
  - Authorization middleware for protected endpoints

## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd course-management-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   JWT_SECRET=your-secret-key-here-change-in-production
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Courses Table
```sql
CREATE TABLE courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  instructor TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token

### Courses (Protected)
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create a new course
- `GET /api/courses/[id]` - Get a specific course
- `PUT /api/courses/[id]` - Update a course
- `DELETE /api/courses/[id]` - Delete a course

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── register/route.ts
│   │   │   └── login/route.ts
│   │   └── courses/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── courses/page.tsx
│   ├── login/page.tsx
│   ├── register/page.tsx
│   └── page.tsx
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   └── middleware.ts
├── components/
│   └── ui/
└── scripts/
    └── 01-create-tables.sql
```

## Screenshots

### Home Page
The landing page with feature highlights and navigation to register, login, and courses.

### Register Page
User registration form with validation for name, email, and password.

### Login Page
User login form with JWT token generation on successful authentication.

### Courses Dashboard
Main dashboard displaying all courses in a grid layout with create, edit, and delete functionality.

## Deployment

This application can be deployed to:
- **Vercel** (Frontend + Serverless Functions)
- **Render** (Full-stack with SQLite)
- **Netlify** (Frontend + Serverless Functions)

For production deployment, ensure you:
1. Set strong JWT_SECRET environment variable
2. Configure proper CORS settings
3. Enable HTTPS
4. Set up database backups for SQLite

## License

MIT
