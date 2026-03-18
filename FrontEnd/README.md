# LearnUp Frontend

Frontend application for LearnUp, built with React and Vite.

## Tech Stack

- React 19
- Vite 7
- Redux Toolkit
- React Router
- Axios
- Socket.IO Client
- Bootstrap / React-Bootstrap
- Stripe JS

## Prerequisites

- Node.js 18+
- npm 9+

## Environment Variables

Create a `.env` file in the `FrontEnd` folder:

```env
VITE_BASE_URL=http://localhost:3000/api
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Notes:

- `VITE_BASE_URL` is used by `src/api/axios.js` for API requests.
- `VITE_GOOGLE_CLIENT_ID` is used by Google OAuth provider in the router.

## Installation

```bash
npm install
```

## Available Scripts

- `npm run dev`: start development server
- `npm run build`: create production build
- `npm run preview`: preview production build
- `npm run lint`: run ESLint
- `npm start`: alias for `npm run dev`

## Run In Development

```bash
npm run dev
```

By default, Vite runs on:

- `http://localhost:5173`

Make sure the backend server is running and CORS allows the frontend origin.

## Project Structure

```text
src/
	api/            # Axios instance and interceptors
	apps/           # Feature apps: admin, instructor, web
	assets/         # Images, icons, styles, videos
	router/         # Main routing setup
	rtk/            # Redux store and slices
	shared/         # Shared components, hooks, pages, utils
```

## Authentication Notes

- Access token is read from cookies and sent as `Authorization: Bearer <token>`.
- On `401` refresh-token responses, frontend calls `/auth/refresh` and retries the request.

## Related

- Backend service is in `../BackEnd`.
