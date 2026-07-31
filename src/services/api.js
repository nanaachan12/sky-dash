import axios from 'axios';

export const fetchWeatherData = async (lat, long) => {
  const res = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat, longitude: long,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,surface_pressure',
      hourly: 'temperature_2m,weather_code,precipitation_probability',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum',
      timezone: 'auto'
    }
  });
  return res.data;
};

export const searchLocation = async (query) => {
  const res = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: query, count: 5, language: 'id', format: 'json' }
  });
  return res.data.results || [];
};
