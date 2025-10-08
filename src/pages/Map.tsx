import React, { useState } from 'react';
import InteractiveMap from '../components/InteractiveMap';

const MapPage: React.FC<{ language: string }>= ({ language }) => {
  const [selectedField, setSelectedField] = useState(null);
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-800 mb-6">Fields Map</h1>
      <InteractiveMap language={language} onFieldSelect={setSelectedField} selectedField={selectedField} />
    </div>
  );
};

export default MapPage;



