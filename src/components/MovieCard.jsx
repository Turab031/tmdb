import { useMovie } from "../contexts/Movie"
import "../css/MovieCard.css"

function MovieCard({movie}){
    const {isFvrt,add,remove}= useMovie()
    function onlike(){
        alert("clicked")
    }
    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                <div className="movie-overlay">
                    <button className="favorite-btn" onClick={onlike}>like!</button>
                </div>

            </div>

            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_date?.split("-")[0]}</p>

            </div>

        </div>
    )


}

export default MovieCard