import { useState } from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';

function App() {
  const [movies, setMovies] = useState([
    { title: "Inception", year: 2010 },
  ]);

  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');

  const addMovie = () => {
    if(title && year) {
      setMovies([...movies, { title, year }]);
      setTitle('');
      setYear('');
    }
  }

  return (
    <div>
      <Header />

      <input 
        placeholder="Titre du film" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
      />
      <input 
        placeholder="Année" 
        value={year} 
        onChange={(e) => setYear(e.target.value)} 
      />
      <button onClick={addMovie}>Ajouter</button>

      {movies.map((movie, index) => (
        <MovieCard key={index} title={movie.title} year={movie.year} onDelete={() => setMovies(movies.filter((_, i) => i !== index))} />
      ))}
    </div>
  );
}

export default App;
