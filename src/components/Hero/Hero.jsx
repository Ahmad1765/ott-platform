import { Play, Info } from 'lucide-react';
import './Hero.css';

const Hero = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="hero">
      <div className="hero-background">
        <img src={movie.image} alt={movie.title} />
        <div className="hero-vignette"></div>
      </div>
      
      <div className="hero-content container">
        <h1 className="hero-title">{movie.title}</h1>
        <div className="hero-meta">
          <span className="match">{movie.rating} Rating</span>
          <span className="year">{movie.year}</span>
          <span className="duration">{movie.duration}</span>
        </div>
        <p className="hero-description">{movie.description}</p>
        
        <div className="hero-buttons">
          <button className="btn btn-primary">
            <Play fill="currentColor" size={20} />
            Play
          </button>
          <button className="btn btn-secondary">
            <Info size={20} />
            More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
