
import React from "react";
import "./WeatherCard.css";

const WeatherCard = ({ weather, theme }) => {
  const { description, icon, type } = weather.weather[0];
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
  const bgClass = `${type}-${weather.isDay ? "day" : "night"}`;

  const createDrops = (count, className) => {
    return Array.from({ length: count }).map((_, i) => (
      <div key={i} className={className}></div>
    ));
  };

  return (
    <div className={`weather-card ${theme} ${bgClass}`}>
      <div className="weather-animation">
        {type === "clear" && <div className="sun"></div>}
        {type === "clouds" && (
          <>
            <div className="cloud cloud1"></div>
            <div className="cloud cloud2"></div>
          </>
        )}
        {type === "rain" && createDrops(50, "rain-drop")}
        {type === "snow" && createDrops(50, "snow-flake")}
        {type === "thunderstorm" && <div className="lightning"></div>}
      </div>

      <h2>{weather.name}, {weather.sys.country}</h2>
      <img src={iconUrl} alt={description} />
      <h3>{Math.round(weather.main.temp)}°C</h3>
      <p className="desc">{description}</p>
      <div className="details">
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Wind: {weather.wind.speed} m/s</p>
      </div>
    </div>
  );
};

export default WeatherCard;
