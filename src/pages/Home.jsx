import {useEffect, useState} from "react"
import axios from "axios"
import MovieCard from "../components/MovieCard";
import '../index.css'
import Footer from "../components/Footer";
function Home(){
    const[movies, setMovies] = useState([]);

    useEffect(()=>{
        const fetchMovie = async () =>{
            try{
                const res = await axios.get( `https://api.themoviedb.org/3/movie/popular?api_key=2779522510f2c35dee9bab0a2bea2401`)
                setMovies(res.data.results);
            }
            catch(err){
                console.error("Error fetching the data", err)
            }
        }
        fetchMovie();
    }, [])
    return(
      <>
    <div className="m-container">
      <h1>Popular Movies</h1>
      <div className="c-container">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie}/>
        ))}
      </div>
    </div>
    <Footer/></>
    )

}

export default Home;