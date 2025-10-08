

import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const defaultWeather = {
  location: 'Los Angeles, CA, USA',
  temp: 12,
  icon: '🌤️',
  condition: 'Partly Cloudy',
  date: 'Monday, 07:43 AM',
  highlights: [
    { label: 'Precipitation', value: '2%' },
    { label: 'Humidity', value: '87%' },
    { label: 'Wind', value: '0 km/h' },
    { label: 'Sunrise', value: '6:18 am' },
    { label: 'Sunset', value: '7:27 pm' },
  ],
  hourly: [10, 14, 18, 22, 19, 14, 12, 10],
  hourlyLabels: ['6 am', '9 am', '12 pm', '3 pm', '6 pm', '9 pm', '12 am', '3 am'],
  rainChance: [10, 20, 40, 60, 50, 30, 10],
  rainLabels: ['09 am', '12 pm', '03 pm', '06 pm', '09 pm', '12 am', '03 am'],
  rainTypes: ['Sunny', 'Rainy', 'Heavy Rain'],
  forecast: [
    { day: 'Tuesday', temp: '26° / 11°', icon: '⛅', desc: 'Cloudy' },
    { day: 'Wednesday', temp: '26° / 11°', icon: '🌧️', desc: 'Rainy' },
    { day: 'Thursday', temp: '26° / 11°', icon: '❄️', desc: 'Snowfall' },
  ],
};

const Weather: React.FC = () => {
  const [city, setCity] = useState('');
  const [inputCity, setInputCity] = useState('');
  const [weather, setWeather] = useState(defaultWeather);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  // Mock weather update for city
  const fetchWeather = (cityName: string) => {
    setLoading(true);
    setError('');
    // Generate random mock data for demo
    const temp = Math.floor(Math.random() * 8) + 25; // 25 to 32
    const icons = ['☀️', '🌤️', '⛅', '🌧️', '❄️'];
    const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Snowfall'];
    const idx = Math.floor(Math.random() * icons.length);
    setWeather({
      ...weather,
      location: cityName,
      temp,
      icon: icons[idx],
      condition: conditions[idx],
      highlights: [
        { label: 'Precipitation', value: `${Math.floor(Math.random() * 10)}%` },
        { label: 'Humidity', value: `${Math.floor(Math.random() * 60) + 30}%` },
        { label: 'Wind', value: `${Math.floor(Math.random() * 10)} km/h` },
        { label: 'Sunrise', value: '6:18 am' },
        { label: 'Sunset', value: '7:27 pm' },
      ],
    });
    setCity(cityName);
    setTimeout(() => setLoading(false), 500);
  };

  // Optionally, fetch weather for geolocation on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        // You could use reverse geocoding here to get city name
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100 p-6">
      {/* Search and Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <input
          type="text"
          placeholder="Search here..."
          className="w-72 px-4 py-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow"
        />
      </div>

      {/* Main Weather Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row items-center gap-6">
            {/* Weather Image & Info */}
            <div className="flex-shrink-0 w-full md:w-96 h-56 rounded-xl overflow-hidden bg-purple-100 flex items-center justify-center relative">
              <img src="/public/Hero.png" alt="Weather" className="object-cover w-full h-full absolute top-0 left-0 opacity-90" />
              <div className="absolute top-4 left-4 text-5xl text-white font-bold drop-shadow-lg flex items-center gap-2">
                <span>{weather.temp}</span>
                <span className="text-2xl">°C</span>
              </div>
              <div className="absolute top-4 right-4 text-white text-lg flex items-center gap-2">
                <span>{weather.icon}</span>
              </div>
              <div className="absolute bottom-4 left-4 text-white text-lg font-semibold drop-shadow flex items-center gap-2">
                <span>{weather.condition}</span>
              </div>
              <div className="absolute bottom-4 right-4 text-white text-sm font-medium drop-shadow flex flex-col items-end">
                <span>{weather.date}</span>
              </div>
            </div>
            {/* Add City Card */}
            <div className="flex-1 flex flex-col gap-4 justify-center items-center">
              <div className="text-gray-500 font-semibold text-base w-full text-left">
                Current Location
                <span className="block text-gray-900 text-lg font-bold mt-1">{weather.location}</span>
              </div>
              <form
                className="w-full flex flex-col gap-2"
                onSubmit={e => {
                  e.preventDefault();
                  if (inputCity.trim()) fetchWeather(inputCity.trim());
                }}
              >
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white shadow"
                  placeholder="Enter city name..."
                  value={inputCity}
                  onChange={e => setInputCity(e.target.value)}
                  disabled={loading}
                />
                <button
                  type="submit"
                  className="w-full bg-purple-500 text-white rounded-xl py-2 font-semibold hover:bg-purple-600 transition disabled:opacity-50"
                  disabled={loading || !inputCity.trim()}
                >
                  {loading ? 'Loading...' : 'Add City'}
                </button>
                {error && <div className="text-red-500 text-sm mt-1">{error}</div>}
              </form>
            </div>
          </div>

          {/* Today's Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {weather.highlights.map((h, i) => (
              <div key={i} className="bg-white rounded-xl p-4 flex flex-col items-center shadow border border-purple-100">
                <div className="text-purple-700 font-bold text-xl mb-1">{h.value}</div>
                <div className="text-purple-800 text-sm font-medium">{h.label}</div>
              </div>
            ))}
          </div>

          {/* Hourly Area Chart (Chart.js) */}
          <div className="bg-white rounded-2xl shadow p-6 mt-2">
            <div className="text-purple-800 font-semibold mb-2">Today</div>
            <Line
              data={{
                labels: weather.hourlyLabels,
                datasets: [
                  {
                    label: 'Temperature (°C)',
                    data: weather.hourly,
                    fill: true,
                    backgroundColor: 'rgba(167, 139, 250, 0.2)',
                    borderColor: '#a78bfa',
                    pointBackgroundColor: '#a78bfa',
                    tension: 0.4,
                  },
                ],
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false },
                  tooltip: { enabled: true },
                },
                scales: {
                  x: {
                    grid: { display: false },
                    ticks: { color: '#7c3aed', font: { weight: 'bold' } },
                  },
                  y: {
                    grid: { color: '#ede9fe' },
                    ticks: { color: '#a78bfa' },
                    beginAtZero: true,
                  },
                },
              }}
              height={80}
            />
            {/* Area under the curve calculation */}
            <div className="mt-2 text-purple-700 text-sm font-semibold">
              Area under curve: {(() => {
                // Approximate area using trapezoidal rule
                const y = weather.hourly;
                let area = 0;
                for (let i = 1; i < y.length; i++) {
                  area += (y[i - 1] + y[i]) / 2;
                }
                return area;
              })()} (arbitrary units)
            </div>
          </div>
        </div>

        {/* Right: Rain Chance & Forecast */}
        <div className="flex flex-col gap-6">
          {/* Chance of Rain (static for demo) */}
          <div className="bg-purple-50 rounded-2xl shadow p-6">
            <div className="text-purple-800 font-semibold mb-4 flex items-center justify-between">
              Chance of Rain
              <span className="material-icons text-purple-300">tune</span>
            </div>
            <div className="flex flex-col gap-2">
              {weather.rainLabels.map((label, i) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-16 text-purple-700 text-sm">{label}</div>
                  <div className="flex-1 bg-purple-100 rounded-full h-3 relative">
                    <div
                      className="bg-purple-500 h-3 rounded-full"
                      style={{ width: `${weather.rainChance[i]}%` }}
                    ></div>
                  </div>
                  <div className="w-10 text-purple-800 text-sm font-bold text-right">{weather.rainChance[i]}%</div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-purple-600 text-xs">
              {weather.rainTypes.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>

          {/* 3 Days Forecast (static for demo) */}
          <div className="bg-white rounded-2xl shadow p-6">
            <div className="text-purple-800 font-semibold mb-4">3 Days Forecast</div>
            <div className="flex flex-col gap-3">
              {weather.forecast.map((f, i) => (
                <div key={i} className="flex items-center justify-between bg-purple-50 rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{f.icon}</span>
                    <div>
                      <div className="text-purple-900 font-bold">{f.temp}</div>
                      <div className="text-purple-700 text-xs">{f.desc}</div>
                    </div>
                  </div>
                  <div className="text-purple-800 font-semibold">{f.day}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
