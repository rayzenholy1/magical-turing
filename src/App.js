import React, { Fragment } from "react";
import "./styles.css";

// --- ЗАВДАННЯ 1: Розклад кінотеатру ---
const CinemaSchedule = () => {
  const movie = {
    title: "Інтерстеллар",
    description: "Команда дослідників вирушає в подорож крізь червоточину...",
    poster: "https://via.placeholder.com/150/000000/FFFFFF/?text=Interstellar",
    showtimes: ["10:00", "13:30", "17:00", "21:00"],
  };

  return (
    <div className="card">
      {/* Використання Fragment для групування заголовка та контенту без зайвого div */}
      <Fragment>
        <h2>🎬 Розклад кінотеатру</h2>
        <div className="movie-container">
          <img src={movie.poster} alt={movie.title} className="poster" />
          <div className="info">
            <h3>{movie.title}</h3>
            <p>{movie.description}</p>
            <h4>Сеанси:</h4>
            <div className="times">
              {movie.showtimes.map((time, index) => (
                // Fragment тут дозволяє повертати елементи без обгортки, якщо це потрібно
                <span key={index} className="time-badge">
                  {time}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Fragment>
    </div>
  );
};

// --- ЗАВДАННЯ 2: Блог ---
const BlogPosts = () => {
  const post = {
    title: "Основи React Fragments",
    text: "Fragments дозволяють додавати список дочірніх елементів без зайвих вузлів у DOM...",
    date: "24.10.2023",
    tags: ["React", "Frontend", "JavaScript"],
  };

  return (
    <div className="card">
      {/* Скорочений синтаксис для Fragment (<>...</>) */}
      <>
        <h2>📝 Блог</h2>
        <article className="blog-post">
          <h3>{post.title}</h3>
          <small className="date">Опубліковано: {post.date}</small>
          <p>{post.text}</p>
          <div className="tags">
            {post.tags.map((tag, idx) => (
              <Fragment key={idx}>
                <span className="tag">#{tag}</span>{" "}
              </Fragment>
            ))}
          </div>
        </article>
      </>
    </div>
  );
};

// --- ЗАВДАННЯ 3: Інформація про місто ---
const CityInfo = () => {
  const city = {
    country: "Україна",
    name: "Львів",
    description: "Місто лева, кави та дощу. Культурна столиця України.",
    coatOfArms: "https://via.placeholder.com/100/FFD700/000000/?text=Lviv",
    population: 717000,
    area: 182,
  };

  return (
    <div className="card">
      <Fragment>
        <h2>🌍 Міста країни</h2>
        <div className="city-container">
          <div className="city-header">
            <img src={city.coatOfArms} alt="Герб" className="coat-of-arms" />
            <div>
              <h3>{city.name}</h3>
              <span className="country">{city.country}</span>
            </div>
          </div>
          <p className="city-desc">{city.description}</p>

          {/* Використовуємо таблицю, де Fragment може бути корисним для групування рядків */}
          <table className="city-stats">
            <tbody>
              <tr>
                <td>Населення:</td>
                <td>{city.population.toLocaleString()} ос.</td>
              </tr>
              <tr>
                <td>Площа:</td>
                <td>{city.area} км²</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Fragment>
    </div>
  );
};

// Головний компонент
export default function App() {
  return (
    <div className="App">
      <h1>Модуль 8: Fragments</h1>
      <CinemaSchedule />
      <BlogPosts />
      <CityInfo />
    </div>
  );
}
