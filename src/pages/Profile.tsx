import React, { useState } from 'react';
import { User, MapPin, Calendar, Leaf, Award, TrendingUp, Edit, Camera } from 'lucide-react';

interface ProfileProps {
  language: string;
  user: any;
}

const Profile: React.FC<ProfileProps> = ({ language, user }) => {
  const [isEditing, setIsEditing] = useState(false);

  const translations = {
    en: {
      title: 'Profile',
      subtitle: 'Manage your personal information and farming details',
      editProfile: 'Edit Profile',
      saveChanges: 'Save Changes',
      cancel: 'Cancel',
      personalInfo: 'Personal Information',
      farmingInfo: 'Farming Information',
      achievements: 'Achievements',
      statistics: 'Statistics',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location',
      joinedDate: 'Member Since',
      farmSize: 'Farm Size',
      primaryCrops: 'Primary Crops',
      farmingExperience: 'Farming Experience',
      certifications: 'Certifications',
      totalFields: 'Total Fields',
      avgYield: 'Average Yield',
      healthScore: 'Health Score',
      alertsResolved: 'Alerts Resolved',
      changePhoto: 'Change Photo',
      years: 'years',
      acres: 'acres',
      fields: 'fields',
      tons: 'tons/hectare',
      alerts: 'alerts'
    },
    hi: {
      title: 'प्रोफाइल',
      subtitle: 'अपनी व्यक्तिगत जानकारी और खेती के विवरण का प्रबंधन करें',
      editProfile: 'प्रोफाइल संपादित करें',
      saveChanges: 'परिवर्तन सहेजें',
      cancel: 'रद्द करें',
      personalInfo: 'व्यक्तिगत जानकारी',
      farmingInfo: 'खेती की जानकारी',
      achievements: 'उपलब्धियां',
      statistics: 'आंकड़े',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फोन नंबर',
      location: 'स्थान',
      joinedDate: 'सदस्य बने',
      farmSize: 'फार्म का आकार',
      primaryCrops: 'मुख्य फसलें',
      farmingExperience: 'खेती का अनुभव',
      certifications: 'प्रमाणपत्र',
      totalFields: 'कुल फील्ड्स',
      avgYield: 'औसत उत्पादन',
      healthScore: 'स्वास्थ्य स्कोर',
      alertsResolved: 'हल किए गए अलर्ट',
      changePhoto: 'फोटो बदलें',
      years: 'साल',
      acres: 'एकड़',
      fields: 'फील्ड्स',
      tons: 'टन/हेक्टेयर',
      alerts: 'अलर्ट्स'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const profileData = {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '+91 98765 43210',
    location: 'Punjab, India',
    joinedDate: '2022-03-15',
    farmSize: '150',
    primaryCrops: 'Wheat, Rice, Cotton',
    experience: '25',
    certifications: 'Organic Farming Certificate, Sustainable Agriculture'
  };

  const stats = [
    { label: t.totalFields, value: '12', unit: t.fields, icon: MapPin, color: 'green' },
    { label: t.avgYield, value: '3.2', unit: t.tons, icon: TrendingUp, color: 'blue' },
    { label: t.healthScore, value: '87', unit: '%', icon: Leaf, color: 'emerald' },
    { label: t.alertsResolved, value: '156', unit: t.alerts, icon: Award, color: 'yellow' }
  ];

  const achievements = [
    { title: 'Best Yield 2023', description: 'Achieved highest yield in the region', icon: Award, color: 'yellow' },
    { title: 'Sustainable Farmer', description: 'Certified organic farming practices', icon: Leaf, color: 'green' },
    { title: 'Tech Adopter', description: 'Early adopter of AgriSight platform', icon: TrendingUp, color: 'blue' }
  ];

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
        
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-105 shadow-lg flex items-center"
        >
          <Edit size={20} className="mr-2" />
          {isEditing ? t.saveChanges : t.editProfile}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 text-center">
            {/* Profile Photo */}
            <div className="relative mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto flex items-center justify-center text-white text-4xl font-bold">
                {profileData.name.split(' ').map(n => n[0]).join('')}
              </div>
              {isEditing && (
                <button className="absolute bottom-0 right-1/2 transform translate-x-1/2 translate-y-1/2 bg-green-600 text-white p-2 rounded-full hover:bg-green-700 transition-colors">
                  <Camera size={16} />
                </button>
              )}
            </div>
            
            <h2 className="text-2xl font-bold text-green-800 mb-2">{profileData.name}</h2>
            <p className="text-green-600 mb-4 flex items-center justify-center">
              <MapPin size={16} className="mr-1" />
              {profileData.location}
            </p>
            <p className="text-gray-600 text-sm flex items-center justify-center">
              <Calendar size={16} className="mr-1" />
              {t.joinedDate}: {new Date(profileData.joinedDate).toLocaleDateString()}
            </p>
          </div>

          {/* Statistics */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100 mt-6">
            <h3 className="text-lg font-semibold text-green-800 mb-4">{t.statistics}</h3>
            <div className="space-y-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-full mr-3 ${
                        stat.color === 'green' ? 'bg-green-100 text-green-600' :
                        stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                        stat.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
                        'bg-yellow-100 text-yellow-600'
                      }`}>
                        <Icon size={16} />
                      </div>
                      <span className="text-sm text-gray-600">{stat.label}</span>
                    </div>
                    <span className="font-semibold text-gray-900">
                      {stat.value} {stat.unit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-xl font-semibold text-green-800 mb-6">{t.personalInfo}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.fullName}</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={profileData.name}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.name}</p>
                )}
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.email}</label>
                {isEditing ? (
                  <input
                    type="email"
                    defaultValue={profileData.email}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.email}</p>
                )}
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.phone}</label>
                {isEditing ? (
                  <input
                    type="tel"
                    defaultValue={profileData.phone}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.phone}</p>
                )}
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.location}</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={profileData.location}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.location}</p>
                )}
              </div>
            </div>
          </div>

          {/* Farming Information */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-xl font-semibold text-green-800 mb-6">{t.farmingInfo}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.farmSize}</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={`${profileData.farmSize} ${t.acres}`}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.farmSize} {t.acres}</p>
                )}
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.farmingExperience}</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={`${profileData.experience} ${t.years}`}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.experience} {t.years}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label className="block text-green-700 font-medium mb-2">{t.primaryCrops}</label>
                {isEditing ? (
                  <input
                    type="text"
                    defaultValue={profileData.primaryCrops}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.primaryCrops}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label className="block text-green-700 font-medium mb-2">{t.certifications}</label>
                {isEditing ? (
                  <textarea
                    defaultValue={profileData.certifications}
                    rows={3}
                    className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                ) : (
                  <p className="text-gray-900 py-3">{profileData.certifications}</p>
                )}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <h3 className="text-xl font-semibold text-green-800 mb-6">{t.achievements}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className={`inline-flex p-3 rounded-full mb-3 ${
                      achievement.color === 'yellow' ? 'bg-yellow-100 text-yellow-600' :
                      achievement.color === 'green' ? 'bg-green-100 text-green-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      <Icon size={24} />
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2">{achievement.title}</h4>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;