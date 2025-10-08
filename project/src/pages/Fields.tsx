import React, { useState } from 'react';
import { Plus, MapPin, Leaf, Calendar, Droplets, AlertTriangle, Edit, Trash2, Eye } from 'lucide-react';
import FieldForm from '../components/FieldForm';

interface FieldsProps {
  language: string;
}

const Fields: React.FC<FieldsProps> = ({ language }) => {
  const [showForm, setShowForm] = useState(false);
  const [selectedField, setSelectedField] = useState(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const translations = {
    en: {
      title: 'Field Management',
      subtitle: 'Manage and monitor all your agricultural fields',
      addField: 'Add New Field',
      viewGrid: 'Grid View',
      viewList: 'List View',
      fieldName: 'Field Name',
      cropType: 'Crop Type',
      size: 'Size',
      planted: 'Planted',
      health: 'Health',
      soilMoisture: 'Soil Moisture',
      lastIrrigation: 'Last Irrigation',
      actions: 'Actions',
      healthy: 'Healthy',
      caution: 'Needs Attention',
      critical: 'Critical',
      edit: 'Edit',
      delete: 'Delete',
      view: 'View Details',
      acres: 'acres',
      daysAgo: 'days ago'
    },
    hi: {
      title: 'फील्ड प्रबंधन',
      subtitle: 'अपने सभी कृषि क्षेत्रों का प्रबंधन और निगरानी करें',
      addField: 'नया फील्ड जोड़ें',
      viewGrid: 'ग्रिड व्यू',
      viewList: 'लिस्ट व्यू',
      fieldName: 'फील्ड का नाम',
      cropType: 'फसल का प्रकार',
      size: 'आकार',
      planted: 'बोया गया',
      health: 'स्वास्थ्य',
      soilMoisture: 'मिट्टी की नमी',
      lastIrrigation: 'अंतिम सिंचाई',
      actions: 'कार्य',
      healthy: 'स्वस्थ',
      caution: 'ध्यान चाहिए',
      critical: 'गंभीर',
      edit: 'संपादित करें',
      delete: 'हटाएं',
      view: 'विवरण देखें',
      acres: 'एकड़',
      daysAgo: 'दिन पहले'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const fields = [
    {
      id: 1,
      name: 'North Field A',
      crop: 'Wheat',
      size: 25,
      planted: '2024-01-15',
      health: 'healthy',
      moisture: 78,
      lastIrrigation: 3,
      location: { lat: 28.6139, lng: 77.2090 }
    },
    {
      id: 2,
      name: 'South Field B',
      crop: 'Rice',
      size: 18,
      planted: '2024-01-20',
      health: 'caution',
      moisture: 65,
      lastIrrigation: 5,
      location: { lat: 28.6129, lng: 77.2080 }
    },
    {
      id: 3,
      name: 'East Field C',
      crop: 'Corn',
      size: 32,
      planted: '2024-01-10',
      health: 'critical',
      moisture: 45,
      lastIrrigation: 8,
      location: { lat: 28.6149, lng: 77.2100 }
    },
    {
      id: 4,
      name: 'West Field D',
      crop: 'Cotton',
      size: 22,
      planted: '2024-01-25',
      health: 'healthy',
      moisture: 72,
      lastIrrigation: 2,
      location: { lat: 28.6119, lng: 77.2070 }
    }
  ];

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'text-green-600 bg-green-100';
      case 'caution': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHealthIcon = (health: string) => {
    switch (health) {
      case 'healthy': return <Leaf size={16} />;
      case 'caution': return <AlertTriangle size={16} />;
      case 'critical': return <AlertTriangle size={16} />;
      default: return <Leaf size={16} />;
    }
  };

  if (showForm) {
    return (
      <FieldForm 
        language={language}
        onBack={() => setShowForm(false)}
      />
    );
  }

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
          {/* View Toggle */}
          <div className="flex bg-green-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === 'grid'
                  ? 'bg-green-600 text-white'
                  : 'text-green-700 hover:bg-green-200'
              }`}
            >
              {t.viewGrid}
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                viewMode === 'list'
                  ? 'bg-green-600 text-white'
                  : 'text-green-700 hover:bg-green-200'
              }`}
            >
              {t.viewList}
            </button>
          </div>
          
          <button
            onClick={() => setShowForm(true)}
            className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-105 shadow-lg flex items-center"
          >
            <Plus size={20} className="mr-2" />
            {t.addField}
          </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fields.map((field) => (
            <div key={field.id} className="bg-white rounded-xl shadow-lg p-6 border border-green-100 hover:shadow-xl transition-shadow duration-300">
              {/* Field Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-green-800">{field.name}</h3>
                <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${getHealthColor(field.health)}`}>
                  {getHealthIcon(field.health)}
                  <span className="ml-1">
                    {field.health === 'healthy' && t.healthy}
                    {field.health === 'caution' && t.caution}
                    {field.health === 'critical' && t.critical}
                  </span>
                </div>
              </div>

              {/* Field Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <Leaf size={16} className="mr-2" />
                  <span>{field.crop}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin size={16} className="mr-2" />
                  <span>{field.size} {t.acres}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar size={16} className="mr-2" />
                  <span>{t.planted}: {new Date(field.planted).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Droplets size={16} className="mr-2" />
                  <span>{t.soilMoisture}: {field.moisture}%</span>
                </div>
              </div>

              {/* Soil Moisture Bar */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>{t.soilMoisture}</span>
                  <span>{field.moisture}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      field.moisture > 70 ? 'bg-green-500' :
                      field.moisture > 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${field.moisture}%` }}
                  ></div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-green-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors duration-200 flex items-center justify-center">
                  <Eye size={16} className="mr-1" />
                  {t.view}
                </button>
                <button className="bg-yellow-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-yellow-700 transition-colors duration-200">
                  <Edit size={16} />
                </button>
                <button className="bg-red-600 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors duration-200">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View */
        <div className="bg-white rounded-xl shadow-lg border border-green-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-green-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.fieldName}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.cropType}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.size}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.health}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.soilMoisture}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.lastIrrigation}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-green-800 uppercase tracking-wider">
                    {t.actions}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {fields.map((field) => (
                  <tr key={field.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{field.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{field.crop}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{field.size} {t.acres}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getHealthColor(field.health)}`}>
                        {getHealthIcon(field.health)}
                        <span className="ml-1">
                          {field.health === 'healthy' && t.healthy}
                          {field.health === 'caution' && t.caution}
                          {field.health === 'critical' && t.critical}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{field.moisture}%</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{field.lastIrrigation} {t.daysAgo}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-green-600 hover:text-green-900">
                          <Eye size={16} />
                        </button>
                        <button className="text-yellow-600 hover:text-yellow-900">
                          <Edit size={16} />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Fields;