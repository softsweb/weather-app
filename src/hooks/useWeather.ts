import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  condition: string;
  description: string;
  city: string;
  country: string;
  icon: string;
  weatherId: number;
}

// Using Open-Meteo - free weather API with no key required
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1/search';

// Weather code mapping to conditions
const getWeatherCondition = (code: number, isDay: boolean): { condition: string; description: string; weatherId: number } => {
  if (code === 0) return { condition: 'Clear', description: isDay ? 'sunny' : 'clear night', weatherId: isDay ? 800 : 800 };
  if (code <= 3) return { condition: 'Clouds', description: 'partly cloudy', weatherId: 802 };
  if (code <= 48) return { condition: 'Clouds', description: 'foggy', weatherId: 741 };
  if (code <= 67) return { condition: 'Rain', description: 'rainy', weatherId: 500 };
  if (code <= 77) return { condition: 'Snow', description: 'snowy', weatherId: 600 };
  if (code <= 82) return { condition: 'Rain', description: 'rain showers', weatherId: 521 };
  if (code <= 86) return { condition: 'Snow', description: 'snow showers', weatherId: 621 };
  if (code <= 99) return { condition: 'Thunderstorm', description: 'thunderstorm', weatherId: 211 };
  return { condition: 'Clear', description: 'clear', weatherId: 800 };
};

export const useWeather = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetchWeatherByCoords = async (lat: number, lon: number, cityName?: string) => {
    setLoading(true);
    try {
      const response = await fetch(
        `${WEATHER_API}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&timezone=auto`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }

      const data = await response.json();
      const current = data.current;
      const weatherInfo = getWeatherCondition(current.weather_code, current.is_day === 1);

      // If no city name provided, try to get it via reverse geocoding
      let city = cityName || 'Current Location';
      if (!cityName) {
        try {
          const geoResponse = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
          );
          const geoData = await geoResponse.json();
          city = geoData.city || geoData.locality || geoData.principalSubdivision || 'Current Location';
        } catch (error) {
          console.log('Could not fetch city name');
        }
      }

      setWeather({
        temp: Math.round(current.temperature_2m),
        feelsLike: Math.round(current.apparent_temperature),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m),
        condition: weatherInfo.condition,
        description: weatherInfo.description,
        city: city,
        country: '',
        icon: current.is_day === 1 ? '01d' : '01n',
        weatherId: weatherInfo.weatherId,
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to fetch weather data. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city: string) => {
    setLoading(true);
    try {
      // First, geocode the city name
      const geoResponse = await fetch(
        `${GEOCODING_API}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );
      
      if (!geoResponse.ok) {
        throw new Error('City not found');
      }

      const geoData = await geoResponse.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found');
      }

      const location = geoData.results[0];
      await fetchWeatherByCoords(location.latitude, location.longitude, location.name);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'City not found. Please try another location.',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return { weather, loading, fetchWeatherByCoords, fetchWeatherByCity };
};
