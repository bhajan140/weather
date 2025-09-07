import React, { useState } from 'react';
import './Weather.css'
import Search_icon from '../assets/search.png'
import Clear_icon from '../assets/clear.png'
import Cloud_icon from '../assets/cloud.png'
import Drizzle_icon from '../assets/drizzle.png'
import Rain_icon from '../assets/rain.png'
import Snow_icon from '../assets/snow.png'
import Wind_icon from '../assets/wind.png'
import Humidity_icon from '../assets/humidity.png'



 
const Weather = () => {
  const [City, SetCity]= useState("");
  const [WeatherData, setWeatherData] = useState(null);

  const FetchWeather = async (cityName) => {
    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("City not found!");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,relative_humidity_2m,windspeed_10m&timezone=auto`
      );
     const weatherJson = await weatherRes.json();
     const Now = new Date();
     const CurrentHour = Now.toISOString().slice(0, 13); // e.g. "2025-09-07T09"
     const Index = weatherJson.hourly.time.findIndex((t) => t.startsWith(CurrentHour));

    // Step 4: Pick correct values
    const Temperature = Index !== -1 ? weatherJson.hourly.temperature_2m[Index] : "N/A";
    const Humidity = Index !== -1 ? weatherJson.hourly.relative_humidity_2m[Index] : "N/A";
    const Windspeed = Index !== -1 ? weatherJson.hourly.windspeed_10m[Index] : "N/A";

      setWeatherData({
       City:`${name}, ${country}`,
        Temperature,
        Humidity,
        Windspeed,
        
        
      });
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  const handleSearch = () => {
    if (City.trim() !== '') {
      FetchWeather(City);
    }
  };

  // function to handle Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search city..."
          value={City}
          onChange={(e) => SetCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <img
          src={Search_icon}
          alt="Search"
          onClick={handleSearch}
          style={{ cursor: 'pointer' }}
        />
      </div>

      {WeatherData && (
        <>
          <img src={Clear_icon} alt="Weather Icon" className="weather-icon" />
          <p className="temperature">{WeatherData.Temperature}°C</p>
          <p className="location">{WeatherData.City}</p>

          <div className="weather-data">
            <div className="col">
              <img src={Humidity_icon} alt="" />
              <div>
                <p>{WeatherData.Humidity}%</p>
                <span>Humidity</span>
              </div>
            </div>

            <div className="col">
              <img src={Wind_icon} alt="" />
              <div>
                <p>{WeatherData.Windspeed} km/h</p>
                <span>Wind Speed</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Weather;