📽️ Movie Watchlist App (Full Stack)

A full-stack web application that allows users to:

🔍 Search for movies using TMDb API

🔐 Register & log in securely with JWT

💾 Save favorite movies to a personal watchlist

🗑️ Remove movies from the watchlist

🎬 Click any movie to view a detailed page with dynamic route

🧰 Tech Stack
Frontend

React

TypeScript

Tailwind CSS

DaisyUI

React Router

Axios

Framer Motion

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT (jsonwebtoken)

bcrypt

📂 Project Structure
root/
├── backend/ # Node.js + Express + MongoDB
│ ├── controllers/ # Auth and watchlist logic
│ ├── models/ # Mongoose schemas
│ ├── routes/ # Auth and watchlist APIs
│ └── server.js # Entry point
│
├── frontend/ # React + TypeScript
│ ├── components/ # Reusable UI components
│ ├── pages/ # Pages like Login, Register, Watchlist, Search, MovieDetail
│ ├── App.tsx
│ └── main.tsx

🔐 Features
✅ Authentication (JWT + bcrypt)

User registration

Secure login with JWT token

Protected routes (e.g., Watchlist)

🎬 Movie Search

Search movies from TMDb

Live suggestions (debounced)

Paginated results using DaisyUI

⭐ Watchlist

Save movies to your personal watchlist

Remove movies anytime

Only accessible when logged in

📄 Movie Details Page

Dynamic route: /movie/:id

Displays poster, title, overview, genres, rating, release date, etc.

🛠️ Setup Instructions
Backend
cd backend
npm install
npm run dev

Environment Variables (.env)
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

Frontend
cd frontend
npm install
npm run dev

Environment Variables (.env)
VITE_TMDB_API_KEY=your_tmdb_api_key

🚧 Upcoming Tasks

Implement full backend with user and watchlist routes

Create full authentication flow on frontend

Protect frontend routes (Watchlist)

Finish dynamic /movie/:id detail page

Deploy frontend (Vercel/Netlify) and backend (Render/Railway)

🌐 API Reference
TMDb

https://api.themoviedb.org/3/search/movie?query=batman&page=1&api_key=...

https://api.themoviedb.org/3/movie/{movie_id}?api_key=...

Backend (WIP)
Route Method Description
/api/register POST Register a new user
/api/login POST Login and receive JWT
/api/watchlist GET Get user’s watchlist (auth required)
/api/watchlist POST Add movie to watchlist
/api/watchlist/:id DELETE Remove movie from watchlist
📸 Screenshots (Coming Soon)
