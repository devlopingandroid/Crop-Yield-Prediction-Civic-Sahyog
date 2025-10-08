import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Globe, Shield, Database, Smartphone } from 'lucide-react';

interface SettingsProps {
  language: string;
}

const Settings: React.FC<SettingsProps> = ({ language }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    weather: true,
    pest: true,
    irrigation: false
  });

  const translations = {
    en: {
      title: 'Settings',
      subtitle: 'Manage your account and application preferences',
      profile: 'Profile',
      notifications: 'Notifications',
      language: 'Language',
      security: 'Security',
      data: 'Data & Privacy',
      devices: 'Devices',
      personalInfo: 'Personal Information',
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      location: 'Location',
      farmSize: 'Farm Size',
      notificationPrefs: 'Notification Preferences',
      emailNotifications: 'Email Notifications',
      smsNotifications: 'SMS Notifications',
      pushNotifications: 'Push Notifications',
      weatherAlerts: 'Weather Alerts',
      pestAlerts: 'Pest Alerts',
      irrigationReminders: 'Irrigation Reminders',
      languageSettings: 'Language Settings',
      selectLanguage: 'Select Language',
      english: 'English',
      hindi: 'हिंदी',
      securitySettings: 'Security Settings',
      changePassword: 'Change Password',
      twoFactor: 'Two-Factor Authentication',
      loginHistory: 'Login History',
      dataSettings: 'Data & Privacy Settings',
      dataExport: 'Export Data',
      dataDelete: 'Delete Account',
      privacyPolicy: 'Privacy Policy',
      connectedDevices: 'Connected Devices',
      saveChanges: 'Save Changes',
      cancel: 'Cancel'
    },
    hi: {
      title: 'सेटिंग्स',
      subtitle: 'अपने खाते और एप्लिकेशन प्राथमिकताओं का प्रबंधन करें',
      profile: 'प्रोफाइल',
      notifications: 'सूचनाएं',
      language: 'भाषा',
      security: 'सुरक्षा',
      data: 'डेटा और गोपनीयता',
      devices: 'डिवाइसेस',
      personalInfo: 'व्यक्तिगत जानकारी',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फोन नंबर',
      location: 'स्थान',
      farmSize: 'फार्म का आकार',
      notificationPrefs: 'सूचना प्राथमिकताएं',
      emailNotifications: 'ईमेल सूचनाएं',
      smsNotifications: 'SMS सूचनाएं',
      pushNotifications: 'पुश सूचनाएं',
      weatherAlerts: 'मौसम अलर्ट',
      pestAlerts: 'कीट अलर्ट',
      irrigationReminders: 'सिंचाई रिमाइंडर',
      languageSettings: 'भाषा सेटिंग्स',
      selectLanguage: 'भाषा चुनें',
      english: 'English',
      hindi: 'हिंदी',
      securitySettings: 'सुरक्षा सेटिंग्स',
      changePassword: 'पासवर्ड बदलें',
      twoFactor: 'दो-कारक प्रमाणीकरण',
      loginHistory: 'लॉगिन इतिहास',
      dataSettings: 'डेटा और गोपनीयता सेटिंग्स',
      dataExport: 'डेटा निर्यात',
      dataDelete: 'खाता हटाएं',
      privacyPolicy: 'गोपनीयता नीति',
      connectedDevices: 'कनेक्टेड डिवाइसेस',
      saveChanges: 'परिवर्तन सहेजें',
      cancel: 'रद्द करें'
    }
  };

  const t = translations[language as keyof typeof translations] || translations.en;

  const tabs = [
    { id: 'profile', label: t.profile, icon: User },
    { id: 'notifications', label: t.notifications, icon: Bell },
    { id: 'language', label: t.language, icon: Globe },
    { id: 'security', label: t.security, icon: Shield },
    { id: 'data', label: t.data, icon: Database },
    { id: 'devices', label: t.devices, icon: Smartphone }
  ];

  const handleNotificationChange = (key: string) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev]
    }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-green-800">{t.personalInfo}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.fullName}</label>
                <input
                  type="text"
                  defaultValue="John Farmer"
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.email}</label>
                <input
                  type="email"
                  defaultValue="john@example.com"
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.phone}</label>
                <input
                  type="tel"
                  defaultValue="+91 98765 43210"
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.location}</label>
                <input
                  type="text"
                  defaultValue="Punjab, India"
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="block text-green-700 font-medium mb-2">{t.farmSize}</label>
                <input
                  type="text"
                  defaultValue="150 acres"
                  className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-green-800">{t.notificationPrefs}</h3>
            <div className="space-y-4">
              {[
                { key: 'email', label: t.emailNotifications },
                { key: 'sms', label: t.smsNotifications },
                { key: 'push', label: t.pushNotifications },
                { key: 'weather', label: t.weatherAlerts },
                { key: 'pest', label: t.pestAlerts },
                { key: 'irrigation', label: t.irrigationReminders }
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <span className="text-green-800 font-medium">{item.label}</span>
                  <button
                    onClick={() => handleNotificationChange(item.key)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      notifications[item.key as keyof typeof notifications]
                        ? 'bg-green-600'
                        : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        notifications[item.key as keyof typeof notifications]
                          ? 'translate-x-6'
                          : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'language':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-green-800">{t.languageSettings}</h3>
            <div>
              <label className="block text-green-700 font-medium mb-2">{t.selectLanguage}</label>
              <select className="w-full px-4 py-3 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400">
                <option value="en">{t.english}</option>
                <option value="hi">{t.hindi}</option>
              </select>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-green-800">{t.securitySettings}</h3>
            <div className="space-y-4">
              <button className="w-full text-left p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <div className="font-medium text-green-800">{t.changePassword}</div>
                <div className="text-sm text-green-600">Update your account password</div>
              </button>
              <button className="w-full text-left p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <div className="font-medium text-green-800">{t.twoFactor}</div>
                <div className="text-sm text-green-600">Add an extra layer of security</div>
              </button>
              <button className="w-full text-left p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <div className="font-medium text-green-800">{t.loginHistory}</div>
                <div className="text-sm text-green-600">View recent login activity</div>
              </button>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-green-800">{t.dataSettings}</h3>
            <div className="space-y-4">
              <button className="w-full text-left p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                <div className="font-medium text-blue-800">{t.dataExport}</div>
                <div className="text-sm text-blue-600">Download all your data</div>
              </button>
              <button className="w-full text-left p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                <div className="font-medium text-green-800">{t.privacyPolicy}</div>
                <div className="text-sm text-green-600">Review our privacy policy</div>
              </button>
              <button className="w-full text-left p-4 bg-red-50 rounded-lg hover:bg-red-100 transition-colors">
                <div className="font-medium text-red-800">{t.dataDelete}</div>
                <div className="text-sm text-red-600">Permanently delete your account</div>
              </button>
            </div>
          </div>
        );

      case 'devices':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-green-800">{t.connectedDevices}</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-green-800">Desktop - Chrome</div>
                    <div className="text-sm text-green-600">Current session • Last active now</div>
                  </div>
                  <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full">Active</span>
                </div>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-800">Mobile - Safari</div>
                    <div className="text-sm text-gray-600">Last active 2 hours ago</div>
                  </div>
                  <button className="text-red-600 text-sm font-medium">Revoke</button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-green-800 mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
          {t.title}
        </h1>
        <p className="text-green-600 text-lg">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-green-100">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center ${
                      activeTab === tab.id
                        ? 'bg-green-600 text-white'
                        : 'text-green-700 hover:bg-green-50'
                    }`}
                  >
                    <Icon size={20} className="mr-3" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-green-100">
            {renderTabContent()}
            
            {/* Action Buttons */}
            <div className="flex justify-end space-x-4 mt-8 pt-6 border-t border-green-100">
              <button className="px-6 py-3 border border-green-300 text-green-700 rounded-lg font-semibold hover:bg-green-50 transition-all duration-200">
                {t.cancel}
              </button>
              <button className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transform transition-all duration-200 hover:scale-[1.02]">
                {t.saveChanges}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;