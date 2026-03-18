# LearnUp Backend

Backend API for LearnUp, built with Express, MongoDB, and Socket.IO.

## Tech Stack

- Node.js
- Express 5
- MongoDB + Mongoose
- JWT Authentication
- Socket.IO
- Stripe
- Nodemailer

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB instance (local or cloud)

## Environment Variables

Create a `.env` file in the `BackEnd` folder:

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

Notes:

- `COOKIE_AGE` is in milliseconds.
- `BASE_URL` is used when building absolute URLs for uploaded assets.
- For Gmail SMTP, use an app password, not your normal account password.

## Installation

```bash
npm install
```

## Available Scripts

- `npm start`: runs server with nodemon (`server.js`)

## Run In Development

```bash
npm start
```

Server defaults:

- API server: `http://localhost:3000`
- Static uploads served from: `/uploads`

## API Prefixes

The server mounts routes under `/api/*`, including:

- `/api/auth`
- `/api/users`
- `/api/2fa`
- `/api/profile`
- `/api/courses`
- `/api/chapters`
- `/api/lectures`
- `/api/reviews`
- `/api/payment`
- `/api/student`
- `/api/cart`
- `/api/enrollment`
- `/api/categories`
- `/api/blogs`
- `/api/comments`
- `/api/contact`
- `/api/subscribe`
- `/api/instructor`
- `/api/admin`
- `/api/chat`

## Socket.IO

Socket server runs on the same HTTP server and uses configured allowed origins from `config/allowedOrigins.js`.

## Project Structure

```text
config/       # DB, CORS, and allowed origins
Controllers/  # Business logic handlers
middleware/   # Auth and utility middleware
Models/       # Mongoose schemas
Routes/       # API route definitions
Sockets/      # Socket handlers
Utils/        # Shared helper utilities
uploads/      # Uploaded static files
```

## Related

- Frontend app is in `../FrontEnd`.