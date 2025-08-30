import {BrowserRouter as Router, Switch, Route} from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import TopRated from './pages/TopRated'
import Upcoming from './pages/Upcoming'
import MovieDetail from './pages/MovieDetail'
import SearchResults from './pages/SearchResults'
import './App.css'

const App = () => (
  <Router>
    <Header />
    <main className="main-content">
      <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/top-rated" component={TopRated} />
        <Route exact path="/upcoming" component={Upcoming} />
        <Route exact path="/movie/:id" component={MovieDetail} />
        <Route exact path="/search" component={SearchResults} />
        <Route component={Home} /> {/* Fallback for 404 */}
      </Switch>
    </main>
  </Router>
)

export default App
