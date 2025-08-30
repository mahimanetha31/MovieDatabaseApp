import {useState} from 'react'
import {useHistory} from 'react-router-dom'
import './index.css'

const SearchBar = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const history = useHistory() // Correct hook usage for v5

  const handleSearch = e => {
    e.preventDefault()
    if (searchQuery.trim()) {
      history.push(`/search?query=${searchQuery}`)
      setSearchQuery('')
    }
  }

  return (
    <form className="search-bar" onSubmit={handleSearch}>
      <input
        type="text"
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        placeholder="Search movies..."
        className="search-input"
      />
      <button type="submit" className="search-button">
        Search
      </button>
    </form>
  )
}

export default SearchBar
