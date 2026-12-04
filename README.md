# Movie Watchlist App (React)

Movie watchlist built with React 18, hooks and Axios (Assignment 4 — Week 10, Session 30).

## Features
- `MovieCard` component receives `title`, `genre`, `year` and `rating` as props and shows all four
- Movies fetched from `public/movies.json` with **Axios inside `useEffect`**, with a loading spinner
- Watchlist kept in `useState`; **Add to Watchlist** adds a movie, **Remove** takes it out
- Duplicate prevention: a movie already in the watchlist shows a disabled **Added** button
- Genre filter buttons (All, Action, Comedy, Drama, Sci-Fi, Thriller, Animation, Horror)
- **No movies found** message (conditional rendering) when a genre has no movies (try Horror)
- State is never mutated directly; new arrays are created with spread / `filter`

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Structure
```
src/
  App.jsx                    state, data fetching, add/remove logic
  components/MovieCard.jsx   one movie card (props)
  components/MovieList.jsx   grid + "No movies found"
  components/Watchlist.jsx   watchlist panel with Remove buttons
  components/GenreFilter.jsx genre buttons
  components/Spinner.jsx     loading spinner
public/movies.json           movie data
```
