import { useEffect, useState } from 'react';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useWeather } from '@/hooks/useWeather';
import { WeatherBackground } from '@/components/WeatherBackground';
import { WeatherDisplay } from '@/components/WeatherDisplay';
import { SearchBar } from '@/components/SearchBar';
import { Loader2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const { position, error: geoError, loading: geoLoading } = useGeolocation();
  const { weather, loading: weatherLoading, fetchWeatherByCoords, fetchWeatherByCity } = useWeather();
  const [isCelsius, setIsCelsius] = useState(true);
  const [showLocationError, setShowLocationError] = useState(false);

  useEffect(() => {
    if (position) {
      fetchWeatherByCoords(position.latitude, position.longitude);
    } else if (geoError) {
      setShowLocationError(true);
    }
  }, [position, geoError]);

  const handleSearch = (city: string) => {
    fetchWeatherByCity(city);
  };

  const handleRefresh = () => {
    if (position) {
      fetchWeatherByCoords(position.latitude, position.longitude);
    }
  };

  if (geoLoading || weatherLoading) {
    return (
      <div className="fixed inset-0 bg-weather-sunny flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-white animate-spin mx-auto mb-4" />
          <p className="text-white text-xl font-semibold">
            {geoLoading ? 'Getting your location...' : 'Fetching weather...'}
          </p>
        </div>
      </div>
    );
  }

  if (showLocationError && !weather) {
    return (
      <div className="fixed inset-0 bg-weather-cloudy flex items-center justify-center p-6">
        <div className="glass-card rounded-3xl p-8 text-center max-w-md">
          <MapPin className="w-16 h-16 text-white/80 mx-auto mb-4" />
          <h2 className="text-white text-2xl font-bold mb-4">
            Location Access Needed
          </h2>
          <p className="text-white/80 mb-6">
            We need your location to show weather for your area. Please enable location access or search for a city manually.
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {weather && (
        <>
          <WeatherBackground weatherId={weather.weatherId} icon={weather.icon} />
          
          <div className="relative z-10">
            <SearchBar onSearch={handleSearch} />
            
            {position && (
              <div className="fixed top-20 right-4 z-20">
                <Button
                  onClick={handleRefresh}
                  size="icon"
                  className="glass-card rounded-full hover:bg-white/30"
                >
                  <MapPin className="w-5 h-5 text-white" />
                </Button>
              </div>
            )}
            
            <WeatherDisplay 
              weather={weather} 
              isCelsius={isCelsius}
              onToggleUnit={() => setIsCelsius(!isCelsius)}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Index;
