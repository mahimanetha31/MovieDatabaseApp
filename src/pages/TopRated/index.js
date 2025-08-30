import {useState, useEffect} from 'react'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import {fetchTopRatedMovies} from '../../services/api'
import './index.css'

const TopRated = () => {
  const [movies, setMovies] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getTopRatedMovies = async () => {
      setIsLoading(true)
      try {
        const data = await fetchTopRatedMovies(currentPage)
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Error fetching top rated movies:', error)
      } finally {
        setIsLoading(false)
      }
    }

    getTopRatedMovies()
  }, [currentPage])

  if (isLoading) {
    return <div className="loading-spinner">Loading...</div>
  }

  return (
    <div className="top-rated-page">
      <h1>Top Rated Movies</h1>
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

export default TopRated
