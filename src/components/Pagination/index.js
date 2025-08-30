import {useHistory, useLocation} from 'react-router-dom'
import './index.css'

const Pagination = ({currentPage, totalPages, onPageChange}) => {
  const history = useHistory()
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const query = searchParams.get('query') || ''

  const handlePageChange = page => {
    if (page < 1 || page > totalPages) return

    // Build URL with query parameters if they exist
    let url = `${location.pathname}?page=${page}`
    if (query) {
      url += `&query=${query}`
    }

    history.push(url)
    if (onPageChange) {
      onPageChange(page)
    }
  }

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5
    let startPage = 1
    let endPage = totalPages

    if (totalPages > maxVisiblePages) {
      const maxPagesBeforeCurrent = Math.floor(maxVisiblePages / 2)
      const maxPagesAfterCurrent = Math.ceil(maxVisiblePages / 2) - 1

      if (currentPage <= maxPagesBeforeCurrent) {
        startPage = 1
        endPage = maxVisiblePages
      } else if (currentPage + maxPagesAfterCurrent >= totalPages) {
        startPage = totalPages - maxVisiblePages + 1
        endPage = totalPages
      } else {
        startPage = currentPage - maxPagesBeforeCurrent
        endPage = currentPage + maxPagesAfterCurrent
      }
    }

    // Add first page and ellipsis if needed
    if (startPage > 1) {
      pages.push(1)
      if (startPage > 2) {
        pages.push('left-ellipsis')
      }
    }

    // Add page numbers
    for (let page = startPage; page <= endPage; page += 1) {
      pages.push(page)
    }

    // Add last page and ellipsis if needed
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        pages.push('right-ellipsis')
      }
      pages.push(totalPages)
    }

    return pages
  }

  return (
    <div className="pagination-container">
      <button
        type="button"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="pagination-button"
      >
        &laquo; Prev
      </button>

      {getPageNumbers().map(page => {
        if (typeof page === 'string') {
          return (
            <span key={page} className="pagination-ellipsis">
              ...
            </span>
          )
        }

        return (
          <button
            type="button"
            key={`page-${page}`}
            onClick={() => handlePageChange(page)}
            className={`pagination-button ${
              currentPage === page ? 'active' : ''
            }`}
          >
            {page}
          </button>
        )
      })}

      <button
        type="button"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="pagination-button"
      >
        Next &raquo;
      </button>
    </div>
  )
}

export default Pagination
