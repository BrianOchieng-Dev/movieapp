//import Movie from './components/MovieCard'
import './index.css'
import Home from './pages/Home'
import { Routes, Route } from "react-router-dom";
import MovieDetails from "./pages/MovieDetails";
import Hero from './components/HeroSection'
function App(){
  return(
    <>
     <Hero/>
     <div className="hero">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </div>
    </>
  )
}
export default App;