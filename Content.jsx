import { useState } from "react";
import "./Content.css";

function Content() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const API_KEY = "d17dcefaf32c226967e61a924705d43e"; // Buraya kendi OpenWeatherMap API key’ini ekle

  const fetchWeather = () => {
    if (!city) return;

    setLoading(true);
    setError(false);

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=tr`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Hata");
        return res.json();
      })
      .then((data) => setWeather(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  };

  const getBackground = () => {
    if (!weather) return "lightblue";
    const main = weather.weather[0].main.toLowerCase();
    if (main.includes("rain")) return "#a3c2c2";
    if (main.includes("cloud")) return "#d3d3d3";
    if (main.includes("snow")) return "#f0f8ff";
    if (main.includes("clear")) return "#87ceeb";
    return "lightblue";
  };

  return (
    <div className="content" style={{ background: getBackground() }}>
      <input
        type="text"
        placeholder="Şehir girin"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={fetchWeather}>Ara</button>

      {loading && <p>Yükleniyor...</p>}
      {error && <p>Bir hata oluştu!</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>{weather.main.temp} °C</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default Content;
