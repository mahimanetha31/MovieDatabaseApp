import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import CastCard from '../../components/CastCard'
import {fetchMovieDetails, fetchMovieCredits} from '../../services/api'
import './index.css'

const MovieDetail = () => {
  const {id} = useParams()
  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getMovieData = async () => {
      setIsLoading(true)
      try {
        const [details, credits] = await Promise.all([
          fetchMovieDetails(id),
          fetchMovieCredits(id),
        ])
        setMovie(details)
        setCast(credits.cast)
      } catch (error) {
        console.error('Error fetching movie details:', error)
      } finally {
        setIsLoading(false)
      }
    }

    getMovieData()
  }, [id])

  if (isLoading) {
    return <div className="loading-spinner">Loading...</div>
  }

  if (!movie) {
    return <div className="error-message">Movie not found</div>
  }

  return (
    <div className="movie-detail-page">
      <div className="movie-backdrop">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
        />
        <div className="backdrop-overlay" />
      </div>

      <div className="movie-content">
        <div className="movie-poster">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={`${movie.title} Poster`}
          />
        </div>

        <div className="movie-info">
          <h1>{movie.title}</h1>
          <p className="tagline">{movie.tagline}</p>

          <div className="movie-meta">
            <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
            <span>{movie.runtime} min</span>
            <span>{movie.release_date}</span>
          </div>

          <div className="genres">
            {movie.genres.map(genre => (
              <span key={genre.id} className="genre">
                {genre.name}
              </span>
            ))}
          </div>

          <div className="overview">
            <h2>Overview</h2>
            <p>{movie.overview}</p>
          </div>
        </div>
      </div>

      <div className="cast-section">
        <h2>Cast</h2>
        <div className="cast-grid">
          {cast.map(actor => (
            <CastCard key={actor.id} cast={actor} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default MovieDetail
