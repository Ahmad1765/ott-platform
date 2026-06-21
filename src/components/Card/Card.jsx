import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import './Card.css';

const Card = ({ movie }) => {
  return (
    <div className="card">
      <img src={movie.image} alt={movie.title} className="card-image" />
      
      {/* Netflix uses a wrapper for the expanded state to handle delays properly */}
      <div className="card-hover-wrapper">
        <img src={movie.image} alt={movie.title} className="card-hover-image" />
        <div className="card-info">
          <div className="card-actions">
            <div className="actions-left">
              <button className="icon-btn play-btn" aria-label="Play">
                <Play fill="currentColor" size={18} />
              </button>
              <button className="icon-btn" aria-label="Add to List">
                <Plus size={18} />
              </button>
              <button className="icon-btn" aria-label="Rate">
                <ThumbsUp size={18} />
              </button>
            </div>
            <button className="icon-btn" aria-label="More Info">
              <ChevronDown size={18} />
            </button>
          </div>
          
          <div className="card-meta">
            <span className="match">{movie.rating} Match</span>
            <span className="age-rating">18+</span>
            <span className="duration">2h 15m</span>
            <span className="quality">HD</span>
          </div>
          
          <p className="card-genres">
            {movie.category} &bull; Thriller &bull; Sci-Fi
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
