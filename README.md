# CineVault 

CineVault is a fullstack movie discovery and personal watchlist web app built with React, Node.js, Express, MongoDB, and the TMDB API.

Users can create an account, log in securely, browse movie categories, search for movies, view detailed movie information, watch trailer links, save movies to a personal list, remove saved movies, and delete their profile.

This project was built as a portfolio fullstack application to practice authentication, protected routes, external API integration, database persistence, global frontend state, and cinematic UI design.

---

## Features

- User signup and login
- JWT authentication with HTTP-only cookies
- Protected frontend and backend routes
- Persistent login using `/auth/me`
- Browse movie categories:
  - Trending
  - Popular
  - Top Rated
  - Upcoming
  - Now Playing
- Search movies using the TMDB API
- View movie details in a modal
- Trailer link support
- Add movies to My List
- Remove movies from My List
- Saved movies persist after refresh
- Delete account and automatically remove saved list items
- Responsive dark cinematic interface
- Global auth state with React Context
- Global saved-list state with React Context

---

## Tech Stack

### Frontend

- React
- React Router
- Axios
- Context API
- CSS

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- bcrypt
- cookie-parser
- CORS
- TMDB API

---

## Project Structure

```txt
cinevault/
  backend/
    controllers/
    db/
    middleware/
    models/
    routes/
    services/
    utils/
    server.js

  frontend/
    src/
      api/
      components/
      context/
      pages/
      styles/
      utils/
      App.jsx
      main.jsx

  README.md                   