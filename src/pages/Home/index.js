import {useState, useEffect} from 'react'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import {fetchPopularMovies} from '../../services/api'
import './index.css'

const Home = () => {
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getPopularMovies = async () => {
      setIsLoading(true)
      try {
        const data = await fetchPopularMovies(currentPage)
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Error fetching popular movies:', error)
      } finally {
        setIsLoading(false)
      }
    }

    getPopularMovies()
  }, [currentPage])

  if (isLoading) {
    return <div className="loading-spinner">Loading...</div>
  }

  return (
    <div className="home-page">
      <h1>Popular Movies</h1>
      <MovieGrid movies={movies} />
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  )
}

export default Home
