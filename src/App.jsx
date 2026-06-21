import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Row from './components/Row/Row';
import SearchResults from './components/Search/SearchResults';
import { movies, heroMovie, categories } from './data';
import './index.css';

const Home = ({ appMovies }) => (
  <>
    <Hero movie={heroMovie} />
    <div className="rows-container" style={{ marginTop: '-10vh', position: 'relative', zIndex: 10 }}>
      {categories.map((category, index) => (
        <Row 
          key={index} 
          title={category} 
          movies={appMovies.filter(movie => movie.category === category)} 
        />
      ))}
    </div>
  </>
);

const FilteredPage = ({ appMovies, categoryTitle }) => {
  // Use deterministic slicing to avoid impure functions and array mutation during render
  const categoryMovies = appMovies.slice(0, 8);
  const trendingMovies = appMovies.slice(7, 15);

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <h2 style={{ padding: '0 4%', marginBottom: '2rem', fontSize: '2rem' }}>{categoryTitle}</h2>
      <div className="rows-container">
        <Row 
          title={`All ${categoryTitle}`} 
          movies={categoryMovies} 
        />
        <Row 
          title="Trending" 
          movies={trendingMovies} 
        />
      </div>
    </div>
  );
};

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [appMovies] = useState(movies);

  return (
    <Router>
      <div className="app">
        <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        
        {searchQuery.length > 0 ? (
          <SearchResults query={searchQuery} movies={appMovies} />
        ) : (
          <Routes>
            <Route path="/" element={<Home appMovies={appMovies} />} />
            <Route path="/tvshows" element={<FilteredPage appMovies={appMovies} categoryTitle="TV Shows" />} />
            <Route path="/movies" element={<FilteredPage appMovies={appMovies} categoryTitle="Movies" />} />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;
