import { useState, useRef } from 'react';
import Card from '../Card/Card';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Row.css';

const Row = ({ title, movies }) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const rowRef = useRef(null);

  const handleScroll = (direction) => {
    if (rowRef.current) {
      const containerWidth = rowRef.current.parentElement.clientWidth;
      const maxScroll = -(rowRef.current.scrollWidth - containerWidth);
      const slideAmount = containerWidth * 0.75; // Slide 75% of the container width
      
      let newPosition;
      if (direction === 'left') {
        newPosition = scrollPosition + slideAmount;
        if (newPosition > 0) newPosition = 0;
      } else {
        newPosition = scrollPosition - slideAmount;
        // Don't scroll past the end of the row
        if (newPosition < maxScroll) newPosition = maxScroll;
      }
      setScrollPosition(newPosition);
    }
  };

  return (
    <div className="row">
      <h2 className="row-title">{title}</h2>
      <div className="row-container">
        {scrollPosition < 0 && (
          <button className="slider-arrow left" onClick={() => handleScroll('left')}>
            <ChevronLeft size={40} />
          </button>
        )}
        
        <div className="row-posters-wrapper">
          <div 
            className="row-posters" 
            ref={rowRef}
            style={{ transform: `translateX(${scrollPosition}px)` }}
          >
            {movies.map((movie) => (
              <Card key={movie.id} movie={movie} />
            ))}
          </div>
        </div>

        <button className="slider-arrow right" onClick={() => handleScroll('right')}>
          <ChevronRight size={40} />
        </button>
      </div>
    </div>
  );
};

export default Row;
