import { useState, useCallback, useEffect } from 'react';
import { fetchWeatherData } from '../services/api';

export const useWeather = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [location, setLocation] = useState({ 
    name: 'Jakarta', 
    lat: -6.2088, 
    long: 106.8456, 
    country: 'Indonesia', 
    admin1: 'DKI Jakarta' 
  });
  const [error, setError] = useState(null);

  const fetchData = useCallback(async (lat, long) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await fetchWeatherData(lat, long);
      setData(weatherData);
    } catch (err) { 
      console.error("API Error:", err); 
      setError("Gagal mengambil data cuaca. Periksa koneksi internet.");
    } finally { 
      setLoading(false); 
    }
  }, []);

  useEffect(() => { 
    fetchData(location.lat, location.long); 
  }, [location.lat, location.long, fetchData]);

  return {
    data,
    loading,
    error,
    location,
    setLocation,
    fetchData
  };
};
