import {Link} from 'react-router-dom'
import SearchBar from '../SearchBar'
import './index.css'

const Header = () => (
  <header className="header">
    <div className="header-container">
      <Link to="/" className="logo">
        <h1>movieDB</h1>
      </Link>

      <nav className="nav-links">
        <Link to="/" className="nav-link">
          Popular
        </Link>
        <Link to="/top-rated" className="nav-link">
          Top Rated
        </Link>
        <Link to="/upcoming" className="nav-link">
          Upcoming
        </Link>
      </nav>

      <SearchBar />
    </div>
  </header>
)

export default Header
