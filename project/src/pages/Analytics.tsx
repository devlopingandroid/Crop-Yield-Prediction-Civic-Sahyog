import React, { useState } from 'react';
import { BarChart3, TrendingUp, PieChart, Activity, Calendar, Download } from 'lucide-react';

interface AnalyticsProps {
  language: string;
}

const Analytics: React.FC<AnalyticsProps> = ({ language }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('yield');

  const translations = {
    en: {
      title: 'Analytics Dashboard',
      subtitle: 'Comprehensive insights into your agricultural operations',
      overview: 'Performance Overview',
      yieldTrends: 'Yield Trends',
      cropHealth: 'Crop Health Analytics',
      weatherImpact: 'Weather Impact',
      marketAnalysis: 'Market Analysis',
      exportData: 'Export Data',
      lastWeek: 'Last Week',
      lastMonth: 'Last Month',
      lastQuarter: 'Last Quarter',
      lastYear: 'Last Year',
      yield: 'Yield',
      health: 'Health',
      moisture: 'Moisture',
      temperature: 'Temperature',
      totalYield: 'Total Yield',
      avgHealth: 'Avg Health Score',
      fieldsMonitored: 'Fields Monitored',
      alertsResolved: 'Alerts Resolved',
      tons: 'tons',
      fields: 'fields',
      alerts: 'alerts'
    },
    hi: {
      title: 'एनालिटिक्स डैशबोर्ड',
      subtitle: 'आपके कृषि संचालन में व्यापक अंतर्दृष्टि',
      overview: 'प्रदर्शन अवलोकन',
      yieldTrends: 'उत्पादन रुझान',
      cropHealth: 'फसल स्वास्थ्य एनालिटिक्स',
      weatherImpact: 'मौसम प्रभाव',
      marketAnalysis: 'बाजार विश्लेषण',
      exportData: 'डेटा निर्यात',
      lastWeek: 'पिछला सप्ताह',
      lastMonth: 'पिछला महीना',
      lastQuarter: 'पिछली तिमाही',
      lastYear: 'पिछला साल',
      yield: 'उत्पादन',
      health: 'स्वास्थ्य',
      moisture: 'नमी',
      temperature: 'तापमान',
      totalYield: 'कुल उत्पादन',
      avgHealth: 'औसत स्वास्थ्य स्कोर',
      fieldsMonitored: 'निगरानी किए गए फील्ड',
      alertsResolved: 'हल किए गए अलर्ट',
      tons: 'टन',
      fields: 'फील्ड्स',
      alerts: 'अलर्ट्स'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const periods = [
    { id: 'week', label: t.lastWeek },
    { id: 'month', label: t.lastMonth },
    { id: 'quarter', label: t.lastQuarter },
    { id: 'year', label: t.lastYear }
  ];

  const metrics = [
    { id: 'yield', label: t.yield, icon: BarChart3, color: 'green' },
    { id: 'health', label: t.health, icon: Activity, color: 'blue' },
    { id: 'moisture', label: t.moisture, icon: TrendingUp, color: 'cyan' },
    { id: 'temperature', label: t.temperature, icon: PieChart, color: 'orange' }
  ];

  const stats = [
    { label: t.totalYield, value: '156.8', unit: t.tons, change: '+12.5%', positive: true },
    { label: t.avgHealth, value: '87.2', unit: '%', change: '+5.3%', positive: true },
    { label: t.fieldsMonitored, value: '12', unit: t.fields, change: '+2', positive: true },
    { label: t.alertsResolved, value: '24', unit: t.alerts, change: '-8', positive: true }
  ];

  const chartData = {
    yield: [
      { month: 'Jan', value: 45 },
      { month: 'Feb', value: 52 },
      { month: 'Mar', value: 48 },
      { month: 'Apr', value: 61 },
      { month: 'May', value: 55 },
      { month: 'Jun', value: 67 }
    ],
    health: [
      { month: 'Jan', value: 85 },
      { month: 'Feb', value: 88 },
      { month: 'Mar', value: 82 },
      { month: 'Apr', value: 90 },
      { month: 'May', value: 87 },
      { month: 'Jun', value: 92 }
    ]
  };

  return (
    <div>
      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-green-800 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {t.title}
          </h1>
          <p className="text-green-600 text-lg">
            {t.subtitle}
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Period Selector */}
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="bg-white border border-green-200 rounded-lg px-4 py-2 text-green-700 focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            {periods.map((period) => (
              <option key={period.id} value={period.id}>
                {period.label}
              </option>
            ))}
          </select>
          
          <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-105 shadow-lg flex items-center">
            <Download size={20} className="mr-2" />
            {t.exportData}
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600">{stat.label}</h3>
              <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                stat.positive ? 'text-green-600 bg-green-100' : 'text-red-600 bg-red-100'
              }`}>
                {stat.change}
              </span>
            </div>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-gray-900">{stat.value}</span>
              <span className="text-sm text-gray-500 ml-1">{stat.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 space-y-8">
          {/* Metric Selector */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-green-800">{t.yieldTrends}</h3>
              <div className="flex space-x-2">
                {metrics.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <button
                      key={metric.id}
                      onClick={() => setSelectedMetric(metric.id)}
                      className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedMetric === metric.id
                          ? 'bg-green-600 text-white'
                          : 'text-green-700 hover:bg-green-100'
                      }`}
                    >
                      <Icon size={16} className="mr-1" />
                      {metric.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chart Placeholder */}
            <div className="h-64 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 size={48} className="text-green-600 mx-auto mb-4" />
                <p className="text-green-700 font-medium">Interactive Chart</p>
                <p className="text-sm text-green-600 mt-2">
                  {selectedMetric === 'yield' ? 'Yield trends over time' : 
                   selectedMetric === 'health' ? 'Health score analytics' :
                   selectedMetric === 'moisture' ? 'Soil moisture patterns' :
                   'Temperature variations'}
                </p>
              </div>
            </div>
          </div>

          {/* Crop Health Analytics */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-xl font-semibold text-green-800 mb-6">{t.cropHealth}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800">Healthy Fields</span>
                  <Activity className="text-green-600" size={20} />
                </div>
                <div className="text-2xl font-bold text-green-900">8</div>
                <div className="text-sm text-green-600">67% of total</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-yellow-800">Needs Attention</span>
                  <Activity className="text-yellow-600" size={20} />
                </div>
                <div className="text-2xl font-bold text-yellow-900">3</div>
                <div className="text-sm text-yellow-600">25% of total</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-red-800">Critical</span>
                  <Activity className="text-red-600" size={20} />
                </div>
                <div className="text-2xl font-bold text-red-900">1</div>
                <div className="text-sm text-red-600">8% of total</div>
              </div>
            </div>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          {/* Weather Impact */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-lg font-semibold text-green-800 mb-4">{t.weatherImpact}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm font-medium text-blue-800">Rainfall Impact</span>
                <span className="text-lg font-bold text-blue-900">+15%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <span className="text-sm font-medium text-orange-800">Temperature Effect</span>
                <span className="text-lg font-bold text-orange-900">-3%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium text-green-800">Humidity Level</span>
                <span className="text-lg font-bold text-green-900">Optimal</span>
              </div>
            </div>
          </div>

          {/* Market Analysis */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-lg font-semibold text-green-800 mb-4">{t.marketAnalysis}</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Wheat Price</span>
                <span className="text-sm font-semibold text-green-600">↑ ₹2,150/kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Rice Price</span>
                <span className="text-sm font-semibold text-red-600">↓ ₹3,250/kg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Corn Price</span>
                <span className="text-sm font-semibold text-green-600">↑ ₹1,850/kg</span>
              </div>
            </div>
          </div>

          {/* Quick Insights */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-lg font-semibold text-green-800 mb-4">Quick Insights</h3>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800 font-medium">Best Performing Field</p>
                <p className="text-xs text-green-600">North Field A - 95% health score</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="text-sm text-yellow-800 font-medium">Irrigation Needed</p>
                <p className="text-xs text-yellow-600">East Field C - Low moisture</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800 font-medium">Weather Alert</p>
                <p className="text-xs text-blue-600">Rain expected tomorrow</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;