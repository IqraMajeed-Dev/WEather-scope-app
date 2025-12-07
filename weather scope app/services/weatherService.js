
export const getWeatherData = async (city) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Random main weather values
  const temp = Math.floor(Math.random() * 35) + 5;
  const humidity = Math.floor(Math.random() * 80) + 10;
  const windSpeed = (Math.random() * 10).toFixed(1);

  // Weather types & icons
  const weatherOptions = [
    { description: "clear sky", type: "clear", iconDay: "01d", iconNight: "01n" },
    { description: "few clouds", type: "clouds", iconDay: "02d", iconNight: "02n" },
    { description: "scattered clouds", type: "clouds", iconDay: "03d", iconNight: "03n" },
    { description: "broken clouds", type: "clouds", iconDay: "04d", iconNight: "04n" },
    { description: "shower rain", type: "rain", iconDay: "09d", iconNight: "09n" },
    { description: "rain", type: "rain", iconDay: "10d", iconNight: "10n" },
    { description: "thunderstorm", type: "thunderstorm", iconDay: "11d", iconNight: "11n" },
    { description: "snow", type: "snow", iconDay: "13d", iconNight: "13n" },
    { description: "mist", type: "mist", iconDay: "50d", iconNight: "50n" },
  ];

  // Pick current weather randomly
  const currentWeather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];

  // 7-day forecast
  const forecast = Array.from({ length: 7 }).map((_, i) => {
    const tempDay = Math.floor(Math.random() * 35) + 5;
    const tempNight = tempDay - Math.floor(Math.random() * 5);
    const weather = weatherOptions[Math.floor(Math.random() * weatherOptions.length)];
    return {
      day: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { weekday: "short" }),
      tempDay,
      tempNight,
      weather,
    };
  });

  // Determine day/night for icon
  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 18;

  // Return data for any city dynamically
  return {
    name: city || "Unknown",
    sys: { country: "N/A" },
    main: { temp, humidity },
    wind: { speed: parseFloat(windSpeed) },
    weather: [{ ...currentWeather, icon: isDay ? currentWeather.iconDay : currentWeather.iconNight }],
    forecast,
    isDay,
  };
};
