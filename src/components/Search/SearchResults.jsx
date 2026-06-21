import Card from '../Card/Card';
import './SearchResults.css';

const SearchResults = ({ query, movies }) => {
  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(query.toLowerCase()) ||
    movie.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="search-results-container">
      <div className="search-header">
        <h2>Search results for "{query}"</h2>
        <p>Found {filteredMovies.length} results</p>
      </div>
      
      {filteredMovies.length > 0 ? (
        <div className="search-grid">
          {filteredMovies.map(movie => (
            <Card key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>Your search for "{query}" did not have any matches.</p>
          <p>Suggestions:</p>
          <ul>
            <li>Try different keywords</li>
            <li>Looking for a movie or TV show?</li>
            <li>Try using a movie, TV show title, an actor or director</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
