import React, { useEffect, useState } from 'react';
import { X, CloudRain, Thermometer, Wind, MapPin, RefreshCw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { WEATHER_THRESHOLDS } from '../constants/routes';
import type { WeatherData, WeatherAlertData } from '../types';

// Mock weather generator for demo
const generateMockWeather = (): WeatherData => {
  const conditions: WeatherData['condition'][] = ['clear', 'cloudy', 'rain', 'storm'];
  const condition = conditions[Math.floor(Math.random() * conditions.length)];
  const labels: Record<WeatherData['condition'], string> = {
    clear: 'Açık', cloudy: 'Bulutlu', rain: 'Yağmurlu', storm: 'Fırtına', snow: 'Karlı',
  };
  const icons: Record<WeatherData['condition'], string> = {
    clear: '☀️', cloudy: '⛅', rain: '🌧️', storm: '⛈️', snow: '❄️',
  };
  return {
    temperature: Math.floor(Math.random() * 20) + 18,
    feelsLike: Math.floor(Math.random() * 20) + 16,
    humidity: Math.floor(Math.random() * 40) + 40,
    windSpeed: Math.floor(Math.random() * 60) + 5,
    rainProbability: condition === 'rain' || condition === 'storm' ? Math.floor(Math.random() * 30) + 65 : Math.floor(Math.random() * 40),
    condition,
    conditionLabel: labels[condition],
    icon: icons[condition],
  };
};

const generateMockAlert = (weather: WeatherData): WeatherAlertData | null => {
  const isCritical = weather.rainProbability > WEATHER_THRESHOLDS.rain_probability
    || weather.windSpeed > WEATHER_THRESHOLDS.wind_kmh;
  const isHeat = weather.temperature > WEATHER_THRESHOLDS.heat_celsius;

  if (isHeat) return {
    alertId: `alert_${Date.now()}`,
    severity: 'CRITICAL',
    title: '🌡️ Aşırı Sıcak Uyarısı',
    description: `Sıcaklık ${weather.temperature}°C — Bol su için ve gölge ara. Yürüyüşü kıs veya durdur.`,
    nearestShelterDistanceMeters: 1200,
    nearestShelterCoords: [37.05, 27.45],
    triggeredAt: Date.now(),
    expiresAt: Date.now() + 3600000,
  };

  if (isCritical) return {
    alertId: `alert_${Date.now()}`,
    severity: weather.windSpeed > WEATHER_THRESHOLDS.wind_kmh ? 'CRITICAL' : 'WARNING',
    title: weather.windSpeed > WEATHER_THRESHOLDS.wind_kmh ? '💨 Şiddetli Rüzgar Uyarısı' : '🌧️ Yağış Uyarısı',
    description: `Yağış: %${weather.rainProbability} · Rüzgar: ${weather.windSpeed} km/h — En yakın sığınağa yönlenin.`,
    nearestShelterDistanceMeters: 850,
    nearestShelterCoords: [36.86, 28.28],
    triggeredAt: Date.now(),
    expiresAt: Date.now() + 1800000,
  };

  return null;
};

export const WeatherWidget: React.FC = () => {
  const { weather, weatherAlert, setWeather, setWeatherAlert } = useAppStore();
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!weather) fetchWeather();
    const interval = setInterval(fetchWeather, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchWeather = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const w = generateMockWeather();
    const alert = generateMockAlert(w);
    setWeather(w);
    setWeatherAlert(alert);
    setLoading(false);
  };

  if (!weather) return null;

  const alertColor = weatherAlert?.severity === 'CRITICAL' ? '#E63946' : '#F4A261';

  return (
    <div className="space-y-2">
      {/* Alert Banner */}
      {weatherAlert && (
        <div
          className="rounded-xl p-3 flex items-start gap-3 fade-in"
          style={{ background: alertColor + '18', borderLeft: `3px solid ${alertColor}` }}
        >
          <div className="flex-1">
            <p className="text-sm font-bold" style={{ color: alertColor }}>{weatherAlert.title}</p>
            <p className="text-xs mt-0.5" style={{ color: '#374151' }}>{weatherAlert.description}</p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <MapPin size={11} style={{ color: alertColor }} />
              <span className="text-xs" style={{ color: alertColor }}>
                En yakın sığınak: {(weatherAlert.nearestShelterDistanceMeters / 1000).toFixed(1)} km
              </span>
            </div>
          </div>
          <button onClick={() => setWeatherAlert(null)} className="mt-0.5">
            <X size={14} className="text-gray-400" />
          </button>
        </div>
      )}

      {/* Weather Card */}
      <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-3 flex-1 cursor-pointer"
            onClick={() => setExpanded(!expanded)}
          >
            <span className="text-3xl">{weather.icon}</span>
            <div>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-bold" style={{ color: '#111827' }}>{weather.temperature}°C</span>
                <span className="text-sm text-gray-400 mb-0.5">/ {weather.feelsLike}°C hissedilen</span>
              </div>
              <p className="text-xs text-gray-500">{weather.conditionLabel} · Muğla Bölgesi</p>
            </div>
          </div>
          <button
            onClick={() => fetchWeather()}
            className={`p-2 rounded-lg min-h-[36px] min-w-[36px] flex items-center justify-center ${loading ? 'opacity-50' : ''}`}
          >
            <RefreshCw size={14} className={`text-gray-400 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {expanded && (
          <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-gray-50">
            <MetricCard icon={<Wind size={14} />} label="Rüzgar" value={`${weather.windSpeed} km/h`} warn={weather.windSpeed > WEATHER_THRESHOLDS.wind_kmh} />
            <MetricCard icon={<CloudRain size={14} />} label="Yağış" value={`%${weather.rainProbability}`} warn={weather.rainProbability > WEATHER_THRESHOLDS.rain_probability} />
            <MetricCard icon={<Thermometer size={14} />} label="Nem" value={`%${weather.humidity}`} />
          </div>
        )}
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ icon: React.ReactNode; label: string; value: string; warn?: boolean }> = ({
  icon, label, value, warn
}) => (
  <div
    className="flex flex-col items-center gap-1 p-2 rounded-xl"
    style={{ background: warn ? '#FEF2F2' : '#F9FAFB' }}
  >
    <span style={{ color: warn ? '#E63946' : '#6B7280' }}>{icon}</span>
    <span className="text-xs" style={{ color: warn ? '#E63946' : '#6B7280' }}>{label}</span>
    <span className="text-sm font-bold" style={{ color: warn ? '#E63946' : '#111827' }}>{value}</span>
  </div>
);
