import React from 'react';

const Recommendations: React.FC<{ language: string }>= ({ language }) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-800 mb-2">AI Recommendations</h1>
      <p className="text-green-700/80 mb-6">Upload a crop image in Check Crop to get tailored actions. The field map option has been temporarily removed.</p>
      <div className="rounded-2xl border border-green-100 bg-white p-6 text-green-800">
        No additional inputs required here. Use the Check Crop page for image-based analysis and risk score.
      </div>
    </div>
  );
};

export default Recommendations;



