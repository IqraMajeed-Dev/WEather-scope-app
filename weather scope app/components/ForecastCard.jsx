
import React from "react";
import "./ForecastCard.css";

const ForecastCard = ({ day }) => {
  const icon = day.weather.iconDay || "01d";

  return (
    <div className="forecast-card">
      <p className="day">{day.day}</p>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={day.weather.description}
      />
      <p className="temp">Day: {day.tempDay}°C</p>
      <p className="temp">Night: {day.tempNight}°C</p>
      <p className="desc">{day.weather.description}</p>
    </div>
  );
};

export default ForecastCard;
