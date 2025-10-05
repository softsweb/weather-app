import { WeatherData } from '@/hooks/useWeather';
import { Droplets, Wind, Thermometer } from 'lucide-react';

interface WeatherDisplayProps {
  weather: WeatherData;
  isCelsius: boolean;
  onToggleUnit: () => void;
}

export const WeatherDisplay = ({ weather, isCelsius, onToggleUnit }: WeatherDisplayProps) => {
  const displayTemp = isCelsius ? weather.temp : Math.round(weather.temp * 9/5 + 32);
  const displayFeelsLike = isCelsius ? weather.feelsLike : Math.round(weather.feelsLike * 9/5 + 32);
  const unit = isCelsius ? '°C' : '°F';

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 animate-fade-in-scale">
      {/* Location */}
      <div className="text-center mb-8">
        <h1 className="text-white text-3xl font-bold mb-1">
          {weather.city}
        </h1>
        <p className="text-white/80 text-lg">{weather.country}</p>
      </div>

      {/* Main Temperature */}
      <div className="glass-card rounded-3xl p-8 mb-6 text-center">
        <button 
          onClick={onToggleUnit}
          className="text-white text-8xl font-bold mb-2 transition-transform hover:scale-105"
        >
          {displayTemp}{unit}
        </button>
        <p className="text-white/90 text-2xl capitalize mb-4">
          {weather.description}
        </p>
        <p className="text-white/70 text-lg">
          Feels like {displayFeelsLike}{unit}
        </p>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-3 gap-4 w-full max-w-md">
        <div className="glass-card rounded-2xl p-4 text-center">
          <Thermometer className="w-8 h-8 text-white/80 mx-auto mb-2" />
          <p className="text-white/70 text-sm mb-1">Feels Like</p>
          <p className="text-white text-xl font-semibold">
            {displayFeelsLike}{unit}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-4 text-center">
          <Droplets className="w-8 h-8 text-white/80 mx-auto mb-2" />
          <p className="text-white/70 text-sm mb-1">Humidity</p>
          <p className="text-white text-xl font-semibold">
            {weather.humidity}%
          </p>
        </div>

        <div className="glass-card rounded-2xl p-4 text-center">
          <Wind className="w-8 h-8 text-white/80 mx-auto mb-2" />
          <p className="text-white/70 text-sm mb-1">Wind</p>
          <p className="text-white text-xl font-semibold">
            {weather.windSpeed}km/h
          </p>
        </div>
      </div>

      {/* Tap to toggle hint */}
      <p className="text-white/50 text-sm mt-8">
        Tap temperature to toggle units
      </p>
    </div>
  );
};
