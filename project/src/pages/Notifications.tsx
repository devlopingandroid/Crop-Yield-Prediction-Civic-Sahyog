import React from 'react';
import NotificationPanel from '../components/NotificationPanel';

const Notifications: React.FC<{ language: string }>= ({ language }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Notifications</h1>
      <NotificationPanel language={language} />
    </div>
  );
};

export default Notifications;


