import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useParams } from 'react-router-dom';
import './App.css';

const movies = [
  {
    id: 1,
    title: 'Shaytanat',
    genre: 'Kriminal, Drama',
    year: '1999',
    country: "O'zbekiston",
    overview: 'Tohir Malikning "Shaytanat" asari asosida suratga olingan teleserial. Mafiya olami, jinoyatlar va qasos haqida hikoya.',
    actors: "Yodgor Sa'diyev, Jahongir Qosimov, Abduraim Abdurvakhabov, Rixsi Ibrohimova",
    runtime: '20 qism, har biri ~45 daqiqa'
  },
  {
    id: 2,
    title: 'Abdullajon',
    genre: 'Ilmiy-fantastik, Komediya',
    year: '1991',
    country: "O'zbekiston",
    overview: '"Abdullajon, yoki Steven Spielbergga bag‘ishlanadi" - Zulfiqor Musoqovning filmi. O‘zga sayyoralik bola Abdullajonning qishloqda mo‘jizalar ko‘rsatishi haqida kulgili hikoya.',
    actors: "Bozorboy roli - aktyor nomi (umumiy aktyorlar: o‘zbek aktyorlari)",
    runtime: 'Taxminan 90 daqiqa'
  },
  {
    id: 3,
    title: 'Baxt uchun million',
    genre: 'Komediya',
    year: '2009',
    country: "O'zbekiston",
    overview: "Zamonaviy o‘zbek komediyasi bo‘lib, boylik va baxt o‘rtasidagi kulgili voqealarni tasvirlaydi.",
    actors: "Murad Rajabov, Saida Rametova, o‘zbek komediya aktyorlari",
    runtime: 'Taxminan 100 daqiqa'
  },
  {
    id: 4,
    title: 'Baron',
    genre: 'Kriminal, Aksiya',
    year: '2016',
    country: "O'zbekiston",
    overview: 'Jinoyat olamiga qarshi kurashuvchi yigit haqida hikoya qiluvchi mashhur film.',
    actors: 'Ulug‘bek Qodirov, Jasur Umirov, Sitora Farmonova',
    runtime: 'Taxminan 130 daqiqa'
  },
  {
    id: 5,
    title: 'Erkatoy',
    genre: 'Komediya, Drama',
    year: '2020',
    country: "O'zbekiston",
    overview: 'Oddiy hayotdagi kulgili voqealar va mehr-muhabbat haqida hikoya qiluvchi o‘zbek filmi.',
    actors: 'Shahzoda Matchanova, Ulug‘bek Qodirov, boshqa aktyorlar',
    runtime: 'Taxminan 95 daqiqa'
  }
];

function MovieList() {
  return (
    <div className="movie-list">
      <h1>Movies</h1>
      <div className="cards-container">
        {movies.map(movie => (
          <div className="movie-card" key={movie.id}>
            <Link to={`/movie/${movie.id}`} className="card-link">
              <div className="card-content">
                <h3>{movie.title}</h3>
                <p><strong>Yil:</strong> {movie.year}</p>
                <p><strong>Janr:</strong> {movie.genre}</p>
                <p><strong>Davlat:</strong> {movie.country}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) return <div>Yuklanmoqda...</div>;

  return (
    <div className="movie-details">
      <h1>{movie.title}</h1>
      <p><strong>Yil:</strong> {movie.year}</p>
      <p><strong>Janr:</strong> {movie.genre}</p>
      <p><strong>Davlat:</strong> {movie.country}</p>
      <p><strong>Syujet:</strong> {movie.overview}</p>
      <p><strong>Aktyorlar:</strong> {movie.actors}</p>
      <p><strong>Vaqt:</strong> {movie.runtime}</p>
      <Link to="/">Orqaga</Link>
    </div>
  );
}

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <h1> Yuklanmoqda...</h1>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
