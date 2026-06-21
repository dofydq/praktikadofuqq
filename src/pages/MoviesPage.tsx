import React, { useEffect, useState } from 'react';

// Ваш токен доступа (v4 auth) от TMDB
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3N2VlZmI4NWU5NzE5YzQwZjNkNzk4ZGNlN2MxMzhiYSIsIm5iZiI6MTc4MjA3Mjg4NC4xMTIsInN1YiI6IjZhMzg0NjM0ZTE5MjJkZWE1NjgzZWY2MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.f-JnTW5mOyS4Qlrc4NqXC1fYVE6ceExPDQouCotS1Uc';
const TMDB_URL = `https://api.themoviedb.org/3/movie/popular?language=ru-RU`;

interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
}

const MoviesPage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Делаем запрос к TMDB с использованием токена авторизации
    fetch(TMDB_URL, {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${ACCESS_TOKEN}`
      }
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Ошибка при загрузке фильмов. Проверьте API ключ.');
        }
        return res.json();
      })
      .then(data => {
        if (data.results) {
          setMovies(data.results);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Ошибка загрузки:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Загрузка фильмов...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div>
      <h1>Популярные фильмы (TMDB)</h1>
      <div className="movies-list">
        {movies.map(movie => (
          <div key={movie.id} className="movie-card">
            {movie.poster_path ? (
              <img 
                className="movie-poster" 
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
                alt={movie.title} 
              />
            ) : (
              <div style={{ height: '330px', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                Нет постера
              </div>
            )}
            <div className="movie-info">
              <h3>{movie.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviesPage;
