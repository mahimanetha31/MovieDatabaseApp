import {useState, useEffect} from 'react'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import {fetchUpcomingMovies} from '../../services/api'
import './index.css'

const Upcoming = () => {
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getUpcomingMovies = async () => {
      setIsLoading(true)
      try {
        const data = await fetchUpcomingMovies(currentPage)
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Error fetching upcoming movies:', error)
      } finally {
        setIsLoading(false)
      }
    }

    getUpcomingMovies()
  }, [currentPage])

  if (isLoading) {
    return <div className="loading-spinner">Loading...</div>
  }

  return (
    <div className="upcoming-page">
      <h1>Upcoming Movies</h1>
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

export default Upcoming
