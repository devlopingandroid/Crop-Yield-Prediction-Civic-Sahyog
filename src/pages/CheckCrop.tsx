import React, { useState } from 'react';

const CheckCrop: React.FC<{ language: string }> = ({ language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<{
    risk: 'Low' | 'Medium' | 'High';
    riskPercent: number;
    tips: string[];
  } | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const analyze = () => {
    // Mock analysis with risk percent
    const risks: Array<'Low' | 'Medium' | 'High'> = ['Low', 'Medium', 'High'];
    const risk = risks[Math.floor(Math.random() * risks.length)];
    let riskPercent = 0;
    if (risk === 'Low') riskPercent = 15 + Math.floor(Math.random() * 10);
    else if (risk === 'Medium') riskPercent = 40 + Math.floor(Math.random() * 20);
    else riskPercent = 75 + Math.floor(Math.random() * 20);
    const tips = [
      'Ensure consistent irrigation in early morning.',
      'Inspect leaves for pests and apply organic control if needed.',
      'Top-dress nitrogen based on growth stage.',
    ];
    setResult({ risk, riskPercent, tips });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-green-800 mb-2">Check Crop</h1>
      <p className="text-green-700/80 mb-6">
        Upload a crop image to get health risk and recommendations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="max-w-2xl w-full mx-auto rounded-xl border border-green-100 bg-white p-6 flex flex-col justify-center">
          <div
            className="border-2 border-dashed border-green-200 rounded-lg text-center flex items-center justify-center w-full"
            style={{ minHeight: 320, background: '#f8fafc' }}
          >
            {!image ? (
              <>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
                  id="crop-file"
                />
                <label
                  htmlFor="crop-file"
                  className="cursor-pointer inline-block bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700"
                >
                  Upload Image
                </label>
              </>
            ) : (
              <img
                src={image}
                alt="Crop"
                className="w-full h-[300px] object-cover rounded-lg"
              />
            )}
          </div>
          <p className="text-green-700/80 mt-3 text-sm text-center">
            You can upload any file up to 5 MB
          </p>
          {image && (
            <div className="flex gap-3 mt-4">
              <button
                onClick={analyze}
                className="flex-1 bg-emerald-600 text-white py-3 rounded-full font-semibold hover:bg-emerald-700"
              >
                Analyze
              </button>
              <label
                htmlFor="crop-file"
                className="flex-1 cursor-pointer bg-gray-200 text-gray-700 py-3 rounded-full font-semibold hover:bg-gray-300 text-center"
              >
                Change Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
                id="crop-file"
              />
            </div>
          )}
        </div>

        {/* Risk & AI Recommendations Section */}
        <div className="max-w-2xl w-full mx-auto rounded-xl border border-green-100 bg-white p-6 flex flex-col justify-start">
          <h3 className="text-2xl font-bold text-green-800 mb-4">Result</h3>
          {!result ? (
            <p className="text-green-700/80">
              Upload an image and click Analyze to see the health risk and
              recommendations.
            </p>
          ) : (
            <div className="w-full flex flex-col gap-4">
              {/* Divider */}
              <hr className="border-green-200" />

              {/* Risk & Score */}
              <div className="flex flex-col items-center justify-center">
                <h4 className="text-lg font-bold text-green-700 mb-2">Risk</h4>
                <div
                  className={`inline-block px-4 py-2 rounded-full text-white text-sm mb-2 ${
                    result.risk === 'High'
                      ? 'bg-red-600'
                      : result.risk === 'Medium'
                      ? 'bg-yellow-600'
                      : 'bg-green-600'
                  }`}
                >
                  {result.risk} Risk
                </div>
                <div className="text-3xl font-bold text-green-900">
                  {result.riskPercent}%
                </div>
              </div>

              {/* Divider */}
              <hr className="border-green-200" />

              {/* AI Recommendations */}
              <div>
                <h4 className="text-lg font-bold text-green-700 mb-2">
                  AI Recommendations
                </h4>
                <ul className="list-disc list-inside text-green-800 space-y-2 font-bold">
                  {result.tips.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckCrop;
