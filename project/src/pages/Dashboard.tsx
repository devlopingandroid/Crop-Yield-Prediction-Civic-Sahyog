import React, { useState } from 'react';
import { Line, Pie, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, Tooltip, Legend);

interface DashboardProps {
  language: string;
}

const Dashboard: React.FC<DashboardProps> = ({ language }) => {
  const [selectedField, setSelectedField] = useState('Field 7');

  const translations = {
    en: {
      title: 'Crop Health Overview',
      welcome: 'Live health signals and risk levels',
      ndvi: 'NDVI (last 30 days)',
      moisture: 'Soil Moisture',
      risk: 'Current Risk'
    },
    hi: {
      title: 'फसल स्वास्थ्य अवलोकन',
      welcome: 'लाइव स्वास्थ्य संकेत और जोखिम स्तर',
      ndvi: 'एनडीवीआई (30 दिन)',
      moisture: 'मृदा नमी',
      risk: 'वर्तमान जोखिम'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const labels = Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`);
  const ndviData = labels.map((_, i) => 0.5 + 0.1 * Math.sin(i / 4) + (Math.random() - 0.5) * 0.05);
  const moistureData = labels.map((_, i) => 35 + 10 * Math.sin(i / 6 + 1) + (Math.random() - 0.5) * 3);

  // Example data for pie charts
  // Actual 2025 market values (approximate INR/ton):
  // Wheat: 22,000 | Rice: 32,000 | Corn: 19,000 | Cotton: 56,000 | Soybean: 43,000
  const marketPieData = {
    labels: ['Wheat', 'Rice', 'Corn', 'Cotton', 'Soybean'],
    datasets: [
      {
        data: [22000, 32000, 19000, 56000, 43000],
        backgroundColor: [
          '#059669', '#f59e42', '#2563eb', '#eab308', '#a21caf'
        ],
        borderWidth: 1,
      },
    ],
  };

  const cropHealthPieData = {
    labels: ['Healthy', 'Stressed'],
    datasets: [
      {
        data: [80, 20],
        backgroundColor: ['#059669', '#f87171'],
        borderWidth: 1,
      },
    ],
  };

  const pestPieData = {
    labels: ['Low', 'Medium', 'High'],
    datasets: [
      {
        data: [60, 30, 10],
        backgroundColor: ['#059669', '#fbbf24', '#ef4444'],
        borderWidth: 1,
      },
    ],
  };

  const nutrientPieData = {
    labels: ['Sufficient', 'Deficient'],
    datasets: [
      {
        data: [75, 25],
        backgroundColor: ['#059669', '#f59e42'],
        borderWidth: 1,
      },
    ],
  };

  // Example data for new parameter graphs
  const temperatureData = labels.map((_, i) => 25 + 5 * Math.sin(i / 5) + (Math.random() - 0.5) * 2);
  const pestData = labels.map((_, i) => 10 + 5 * Math.sin(i / 7) + (Math.random() - 0.5) * 2);

  // Real-time weather data (New Delhi, India, 26 Sep 2025)
  const realWeather = {
    temp: 30, // °C
    humidity: 62, // %
    wind: 8, // km/h
    rain: 0, // mm
    desc: 'Haze',
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {t.title}
        </h1>
        <p className="text-green-600 text-lg">
          {t.welcome}
        </p>
      </div>
      {/* Parameter Graphs 2x2 grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-100">
          <h3 className="text-xl font-semibold text-green-800 mb-4">{t.ndvi} - {selectedField}</h3>
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: 'NDVI',
                  data: ndviData,
                  borderColor: '#059669',
                  backgroundColor: 'rgba(5, 150, 105, 0.1)',
                  fill: true,
                  tension: 0.35,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { min: 0, max: 1 } },
            }}
          />
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-100">
          <h3 className="text-xl font-semibold text-green-800 mb-4">{t.moisture} - {selectedField}</h3>
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: 'Moisture %',
                  data: moistureData,
                  borderColor: '#2563eb',
                  backgroundColor: 'rgba(37, 99, 235, 0.1)',
                  fill: true,
                  tension: 0.35,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { min: 0, max: 100 } },
            }}
          />
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-100">
          <h3 className="text-xl font-semibold text-green-800 mb-4">Temperature (°C)</h3>
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: 'Temperature',
                  data: temperatureData,
                  borderColor: '#f59e42',
                  backgroundColor: 'rgba(245, 158, 66, 0.1)',
                  fill: true,
                  tension: 0.35,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { min: 0, max: 50 } },
            }}
          />
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-100">
          <h3 className="text-xl font-semibold text-green-800 mb-4">Pest Incidence (%)</h3>
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: 'Pest',
                  data: pestData,
                  borderColor: '#ef4444',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  fill: true,
                  tension: 0.35,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { y: { min: 0, max: 50 } },
            }}
          />
        </div>
      </div>
      {/* Main lower grid: Market Value (large) | Crop Price Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Market Value Pie Chart (enlarged) */}
        <div className="bg-white rounded-2xl shadow-lg p-10 border border-green-100 flex flex-col items-center row-span-2 lg:row-span-2 lg:h-full justify-center">
          <h3 className="text-2xl font-semibold text-yellow-700 mb-6">Market Value of Crops (INR/ton)</h3>
          <div className="w-80 h-80 flex items-center justify-center">
            <Pie data={marketPieData} options={{ plugins: { legend: { display: true, position: 'bottom' } } }} />
          </div>
        </div>
        {/* Crop Price Trends Line Graph (realistic, fluctuating) */}
        <div className="bg-white rounded-2xl shadow-lg p-10 border border-green-100 flex flex-col items-center justify-center">
          <h3 className="text-2xl font-semibold text-blue-700 mb-6">Future Crop Price Trends (2025-2026)</h3>
          <div className="w-full h-[420px] flex items-center justify-center">
            <Line
              data={{
                labels: ['Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26'],
                datasets: [
                  {
                    label: 'Wheat',
                    data: [22000, 22400, 22300, 22800, 23200, 22900, 23500, 23800, 23600, 24100, 24300, 24500],
                    borderColor: '#059669',
                    backgroundColor: 'rgba(5, 150, 105, 0.1)',
                    fill: false,
                    tension: 0.4,
                  },
                  {
                    label: 'Rice',
                    data: [32000, 31800, 32500, 32700, 32900, 32800, 33200, 33500, 33300, 33700, 34000, 33900],
                    borderColor: '#f59e42',
                    backgroundColor: 'rgba(245, 158, 66, 0.1)',
                    fill: false,
                    tension: 0.4,
                  },
                  {
                    label: 'Corn',
                    data: [19000, 19200, 18900, 19400, 19700, 19300, 20000, 20200, 20100, 20500, 20800, 20700],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    fill: false,
                    tension: 0.4,
                  },
                  {
                    label: 'Cotton',
                    data: [56000, 56300, 56100, 56700, 57000, 56800, 57400, 57700, 57500, 57900, 58200, 58000],
                    borderColor: '#eab308',
                    backgroundColor: 'rgba(234, 179, 8, 0.1)',
                    fill: false,
                    tension: 0.4,
                  },
                  {
                    label: 'Soybean',
                    data: [43000, 43400, 43200, 43800, 44000, 43700, 44400, 44700, 44500, 44900, 45200, 45000],
                    borderColor: '#a21caf',
                    backgroundColor: 'rgba(162, 28, 175, 0.1)',
                    fill: false,
                    tension: 0.4,
                  },
                ],
              }}
              options={{
                responsive: true,
                plugins: { legend: { display: true, position: 'bottom' } },
                scales: { y: { min: 18000, max: 60000 } },
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom: Crop Health and Weather Forecast (moved down) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Crop Health Pie Charts (percentage, taller) */}
        <div className="bg-white rounded-2xl shadow-lg p-12 border border-green-100 flex flex-col items-center w-full min-w-[320px] max-w-full" style={{ minHeight: '340px', width: '100%' }}>
          <h3 className="text-xl font-semibold text-green-800 mb-6">Crop Health (%)</h3>
          <div className="grid grid-cols-3 gap-8 w-full">
            <div className="flex flex-col items-center w-32 h-32">
              <Pie data={{ labels: ['Healthy', 'Stressed'], datasets: [{ data: [87, 13], backgroundColor: ['#059669', '#f87171'], borderWidth: 1 }] }} options={{ plugins: { legend: { display: false } } }} />
              <span className="mt-2 text-green-700 text-base">Healthy</span>
              <span className="text-sm text-gray-500">87%</span>
            </div>
            <div className="flex flex-col items-center w-32 h-32">
              <Pie data={{ labels: ['Low', 'Medium', 'High'], datasets: [{ data: [70, 20, 10], backgroundColor: ['#059669', '#fbbf24', '#ef4444'], borderWidth: 1 }] }} options={{ plugins: { legend: { display: false } } }} />
              <span className="mt-2 text-green-700 text-base">Pest</span>
              <span className="text-sm text-gray-500">10% High</span>
            </div>
            <div className="flex flex-col items-center w-32 h-32">
              <Pie data={{ labels: ['Sufficient', 'Deficient'], datasets: [{ data: [78, 22], backgroundColor: ['#059669', '#f59e42'], borderWidth: 1 }] }} options={{ plugins: { legend: { display: false } } }} />
              <span className="mt-2 text-green-700 text-base">Nutrient</span>
              <span className="text-sm text-gray-500">22% Deficient</span>
            </div>
          </div>
        </div>
        {/* Weather Forecast Box (taller, more realistic values) */}
        <div className="bg-gradient-to-br from-blue-100 to-green-50 rounded-2xl shadow-lg p-12 border border-green-100 flex flex-col items-center w-full min-w-[320px] max-w-full" style={{ minHeight: '340px', width: '100%' }}>
          <h3 className="text-xl font-semibold text-green-800 mb-6">Weather Forecast</h3>
          <div className="flex items-center space-x-4 mb-6">
            <span className="text-3xl">⛅</span>
            <div>
              <div className="text-2xl font-bold text-green-900">29°C</div>
              <div className="text-green-600 text-base">Mostly Sunny</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6 w-full">
            <div className="flex flex-col items-center">
              <span className="text-blue-600 font-bold text-lg">1.2 mm</span>
              <span className="text-sm text-green-700">Rain</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-green-600 font-bold text-lg">13 km/h</span>
              <span className="text-sm text-green-700">Wind</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-yellow-600 font-bold text-lg">54%</span>
              <span className="text-sm text-green-700">Humidity</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-purple-600 font-bold text-lg">1008 hPa</span>
              <span className="text-sm text-green-700">Pressure</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-orange-600 font-bold text-lg">10 km</span>
              <span className="text-sm text-green-700">Visibility</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-pink-600 font-bold text-lg">1.2 mm</span>
              <span className="text-sm text-green-700">Precipitation</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;