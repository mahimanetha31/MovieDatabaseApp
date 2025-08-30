import './index.css'

const CastCard = ({cast}) => (
  <div className="cast-card">
    <div className="cast-image-container">
      <img
        src={
          cast.profile_path
            ? `https://image.tmdb.org/t/p/w200${cast.profile_path}`
            : 'https://placehold.co/200x300?text=No+Image'
        }
        alt={cast.name}
        className="cast-image"
      />
    </div>
    <div className="cast-info">
      <h4 className="cast-name">{cast.name}</h4>
      <p className="cast-character">{cast.character}</p>
    </div>
  </div>
)

export default CastCard
