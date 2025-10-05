import { useEffect, useState } from 'react';

interface WeatherBackgroundProps {
  weatherId: number;
  icon: string;
}

export const WeatherBackground = ({ weatherId, icon }: WeatherBackgroundProps) => {
  const [backgroundClass, setBackgroundClass] = useState('bg-weather-sunny');
  const isNight = icon.includes('n');

  useEffect(() => {
    // Determine background based on weather ID
    if (isNight) {
      setBackgroundClass('bg-weather-night');
    } else if (weatherId >= 200 && weatherId < 300) {
      setBackgroundClass('bg-weather-stormy'); // Thunderstorm
    } else if (weatherId >= 300 && weatherId < 600) {
      setBackgroundClass('bg-weather-rainy'); // Drizzle and Rain
    } else if (weatherId >= 600 && weatherId < 700) {
      setBackgroundClass('bg-weather-snowy'); // Snow
    } else if (weatherId >= 801 && weatherId < 900) {
      setBackgroundClass('bg-weather-cloudy'); // Clouds
    } else {
      setBackgroundClass('bg-weather-sunny'); // Clear
    }
  }, [weatherId, isNight]);

  // Render weather-specific animations
  const renderAnimations = () => {
    if (isNight) {
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (weatherId >= 200 && weatherId < 300) {
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-white/10 animate-lightning" />
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-12 bg-blue-300/60 animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${0.5 + Math.random() * 0.5}s`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (weatherId >= 300 && weatherId < 600) {
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-8 bg-blue-200/40 animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${0.8 + Math.random() * 0.5}s`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (weatherId >= 600 && weatherId < 700) {
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full animate-fall"
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${3 + Math.random() * 2}s`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
      );
    }

    if (weatherId >= 801) {
      return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="absolute w-32 h-20 bg-white/20 rounded-full blur-xl animate-float"
              style={{
                left: `${20 + i * 30}%`,
                top: `${10 + i * 20}%`,
                animationDelay: `${i * 2}s`,
              }}
            />
          ))}
        </div>
      );
    }

    // Sunny/Clear
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-yellow-200/30 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute top-32 right-20 w-40 h-40 bg-orange-200/20 rounded-full blur-3xl animate-pulse-glow" />
      </div>
    );
  };

  return (
    <div className={`fixed inset-0 transition-all duration-1000 ${backgroundClass}`}>
      {renderAnimations()}
    </div>
  );
};
