# LearnUp

Full-stack E-Learning platform built with MERN stack, real-time chat, payments, authentication, and role-based dashboards for students, instructors, and admins.

---

# Tech Stack

## Frontend

* React 19
* Vite 7
* Redux Toolkit
* React Router
* Axios
* Socket.IO Client
* Bootstrap / React-Bootstrap
* Stripe JS

## Backend

* Node.js
* Express 5
* MongoDB + Mongoose
* JWT Authentication
* Socket.IO
* Stripe
* Nodemailer

---

# Project Structure

```text
LearnUp/
│
├── FrontEnd/     # React frontend application
├── BackEnd/      # Express backend API
│
└── README.md
```

---

# Prerequisites

Make sure you have installed:

* Node.js 18+
* npm 9+
* MongoDB (local or cloud)

---

# Frontend Setup

## Frontend Environment Variables

Create:

```text
FrontEnd/.env
```

Add:

```env
VITE_BASE_URL=http://localhost:3000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

### Notes

* `VITE_BASE_URL` is used for API requests.
* `VITE_GOOGLE_CLIENT_ID` is used for Google OAuth authentication.

---

## Install Frontend Dependencies

```bash
cd FrontEnd
npm install
```

---

## Run Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Frontend Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm start
```

---

## Frontend Structure

```text
src/
├── api/            # Axios instance and interceptors
├── apps/           # Admin, instructor, and web apps
├── assets/         # Images, icons, styles, videos
├── router/         # Routing setup
├── rtk/            # Redux store and slices
└── shared/         # Shared components, hooks, pages, utils
```

---

# Backend Setup

## Backend Environment Variables

Create:

```text
BackEnd/.env
```

Add:

```env
PORT=3000
MONGO_URL=mongodb://127.0.0.1:27017/learnup

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
ACCESS_TOKEN_EXPIRATION=15m
REFRESH_TOKEN_EXPIRATION=7d
COOKIE_AGE=604800000

GOOGLE_CLIENT_ID=your_google_client_id

COMPANY_EMAIL=your_email@gmail.com
EMAIL_PASS=your_email_app_password

STRIPE_SECRET=your_stripe_secret_key

BASE_URL=http://localhost:3000
```

---

## Backend Notes

* `COOKIE_AGE` is in milliseconds.
* `BASE_URL` is used for uploaded asset URLs.
* For Gmail SMTP, use an App Password instead of your normal password.

---

## Install Backend Dependencies

```bash
cd BackEnd
npm install
```

---

## Run Backend

```bash
npm start
```

Backend runs on:

```text
http://localhost:3000
```

Static uploads:

```text
/uploads
```

---

## Backend API Routes

```text
/api/auth
/api/users
/api/2fa
/api/profile
/api/courses
/api/chapters
/api/lectures
/api/reviews
/api/payment
/api/student
/api/cart
/api/enrollment
/api/categories
/api/blogs
/api/comments
/api/contact
/api/subscribe
/api/instructor
/api/admin
/api/chat
```

---

## Backend Structure

```text
config/       # DB, CORS, allowed origins
Controllers/  # Business logic
middleware/   # Auth and utility middleware
Models/       # Mongoose schemas
Routes/       # API routes
Sockets/      # Socket handlers
Utils/        # Shared helpers
uploads/      # Uploaded static files
```

---

# Authentication

* JWT access token authentication
* Refresh token flow
* Google OAuth login
* Role-based authorization
* Protected routes

---

# Payments

Stripe integration is used for:

* Course purchases
* Secure checkout flow
* Payment verification

---

# Real-Time Features

Socket.IO powers:

* Real-time chat
* Live messaging
* Instant notifications

---

# Development Workflow

## Start Backend

```bash
cd BackEnd
npm start
```

## Start Frontend

```bash
cd FrontEnd
npm run dev
```

---

# Features

## Student

* Browse courses
* Purchase courses
* Watch lectures
* Leave reviews
* Chat system
* Cart and enrollment

## Instructor

* Create and manage courses
* Upload lectures
* Manage students
* Instructor dashboard

## Admin

* Manage users
* Manage instructors
* Manage courses
* Blog management
* Analytics dashboard

---

# Deployment Notes

Before deployment:

* Update environment variables
* Configure production MongoDB
* Configure Stripe production keys
* Configure CORS allowed origins
* Build frontend:

```bash
npm run build
```

---

# License

This project is for educational and portfolio purposes.
