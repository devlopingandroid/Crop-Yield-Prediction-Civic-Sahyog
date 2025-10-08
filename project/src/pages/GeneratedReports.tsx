import React from 'react';
import ReportsSection from '../components/ReportsSection';

const GeneratedReports: React.FC<{ language: string }>= ({ language }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Reports</h1>
      <ReportsSection language={language} />
    </div>
  );
};

export default GeneratedReports;



