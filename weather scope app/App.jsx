
import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import TemperatureChart from "./components/TemperatureChart";
import Loader from "./components/Loader";
import ThemeToggle from "./components/ThemeToggle";
import { getWeatherData } from "./services/weatherService";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => { document.body.className = theme; }, [theme]);

  const handleSearch = async () => {
    if (!city) return;
    setLoading(true);
    const data = await getWeatherData(city);
    setWeather(data);
    setLoading(false);
  };

  return (
    <div className={`app ${theme}`}>
      <div className="header">
        <h1>WeatherScope</h1>
        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>

      <SearchBar city={city} setCity={setCity} handleSearch={handleSearch} />
      {loading && <Loader />}

      {weather && (
        <>
          <WeatherCard weather={weather} theme={theme} />

          <div className="forecast">
            {weather?.forecast?.map((day, idx) => (
              <ForecastCard key={idx} day={day} />
            ))}
          </div>

          <TemperatureChart forecast={weather.forecast} />
        </>
      )}
    </div>
  );
};

export default App;
