import "./App.css";

function App() {
  return (
    <div className="app">
      <div className="sidebar">
        <h2>🌤 Weather App</h2>

        <ul>
          <li>🏠 Current Weather</li>
          <li>📅 5 Day Forecast</li>
          <li>⏰ Hourly Forecast</li>
          <li>❤️ Favorites</li>
        </ul>
      </div>

      <div className="main">
        <div className="search">
          <input type="text" placeholder="Search City..." />
          <button>Search</button>
        </div>

        <div className="hero-card">
          <div>
            <h1>Chennai</h1>
            <p>Monday, 23 June 2026</p>
            <h2>32°C</h2>
            <h3>☁ Partly Cloudy</h3>
          </div>
        </div>

        <div className="stats">
          <div className="card">
            <h3>Humidity</h3>
            <p>70%</p>
          </div>

          <div className="card">
            <h3>Wind Speed</h3>
            <p>14 km/h</p>
          </div>

          <div className="card">
            <h3>Pressure</h3>
            <p>1012 hPa</p>
          </div>

          <div className="card">
            <h3>Visibility</h3>
            <p>10 km</p>
          </div>
        </div>

        <h2 className="title">5 Day Forecast</h2>

        <div className="forecast">
          <div className="forecast-card">Mon 🌤 33°C</div>
          <div className="forecast-card">Tue ☀ 34°C</div>
          <div className="forecast-card">Wed 🌧 30°C</div>
          <div className="forecast-card">Thu ☁ 31°C</div>
          <div className="forecast-card">Fri ☀ 35°C</div>
        </div>
      </div>
    </div>
  );
}

export default App;