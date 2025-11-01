// simplified enhanced version (replace YOUR_API_KEY)
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
//import logo from './logo.svg';
import './Detail.css'

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchMovie = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=2779522510f2c35dee9bab0a2bea2401`
        );
        setMovie(res.data);
      } catch (err) {
        setError("Failed to load movie. Try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!movie) return null;

  const bg = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "/fallback-bg.jpg"; // put a local fallback in /public

  return (
    <div className="d-hero" style={{ backgroundImage: `url(${bg})` }} >
      <div className="d-overlay">
      <div className="d-tag">
        <h1 >{movie.title}</h1>
        <p >{movie.tagline}</p></div>
        <div className="d-detail">
         <img
            src={movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : "/fallback-poster.jpg"}
            alt={`${movie.title} poster`}
            className="movie-logo"
          />
          <div>
            <p className="d-d-detail">{movie.overview}</p>
            <p>Release: {movie.release_date}</p>
            <p>Rating: {movie.vote_average}</p>
            <div className="back-link"><Link to="/" className="back">Back</Link></div>
          </div>
        </div>
        </div>
      </div>
  );
}
