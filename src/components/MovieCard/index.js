import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movie}) => (
  <div className="movie-card">
    <img
      src={
        movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : 'https://placehold.co/500x750?text=No+Poster'
      }
      alt={movie.title}
    />
    <h3>{movie.title}</h3>
    <div className="movie-info">
      <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
      <span className="year">{movie.release_date.substring(0, 4)}</span>
    </div>
    <Link to={`/movie/${movie.id}`}>
      <button className="view-details-button" type="button">
        View Details
      </button>
    </Link>
  </div>
)

export default MovieCard
