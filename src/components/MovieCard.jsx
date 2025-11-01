import '../index.css'
import { Link } from "react-router-dom";
function MovieCard({movie}){
     const imgUrl = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
     return(
          <div className="movie">
            <Link to={`/movie/${movie.id}`}>
      
            <img src={imgUrl} alt={movie.title} className="movie-pic" />
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.vote_average}</p>
            </div>
        </Link></div>

     )
     
}
export default MovieCard;