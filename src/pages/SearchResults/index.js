import {useState, useEffect} from 'react'
import {useLocation} from 'react-router-dom'
import MovieGrid from '../../components/MovieGrid'
import Pagination from '../../components/Pagination'
import {fetchSearchResults} from '../../services/api'
import './index.css'

const SearchResults = () => {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const query = searchParams.get('query')
  const page = Number(searchParams.get('page')) || 1

  const [movies, setMovies] = useState([])
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getSearchResults = async () => {
      setIsLoading(true)
      try {
        const data = await fetchSearchResults(query, page)
        setMovies(data.results)
        setTotalPages(data.total_pages)
      } catch (error) {
        console.error('Error fetching search results:', error)
      } finally {
        setIsLoading(false)
      }
    }

    if (query) {
      getSearchResults()
    }
  }, [query, page])

  if (isLoading) {
    return <div className="loading-spinner">Loading...</div>
  }

  return (
    <div className="search-results-page">
      <h1>Search Results for &quot;{query}&quot;</h1>

      {movies.length > 0 ? (
        <>
          <MovieGrid movies={movies} />
          {totalPages > 1 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              query={query}
            />
          )}
        </>
      ) : (
        <p className="no-results">No movies found matching your search.</p>
      )}
    </div>
  )
}

export default SearchResults
