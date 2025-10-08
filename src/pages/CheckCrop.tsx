import React, { useState } from 'react';

type ApiResponse = {
  status: string;
  data: {
    crop_name?: string;
    risk_level?: string;
    risk_percentage?: number;
    is_in_danger?: boolean;
    disease_detected?: string;
    ai_recommendations?: string[];
    additional_notes?: string;
  } | null;
  timestamp?: string;
};

const WEBHOOK_URL = 'https://chakshuarora12344.app.n8n.cloud/webhook-test/crop';

const CheckCrop: React.FC<{ language: string }> = ({ language: _language }) => {
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [remoteResult, setRemoteResult] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const analyze = async () => {
    setError(null);
    setRemoteResult(null);
    if (!imageFile) {
      setError('No image selected.');
      return;
    }

    try {
      setLoading(true);
      const form = new FormData();
      form.append('image', imageFile);

      const resp = await fetch(WEBHOOK_URL, {
        method: 'POST',
        body: form,
      });

      if (!resp.ok) {
        const text = await resp.text();
        throw new Error(`Server returned ${resp.status}: ${text}`);
      }

      const raw = await resp.json();

      const normalized: ApiResponse = raw?.output
        ? {
            status: raw.output.status ?? raw.status ?? 'success',
            data: raw.output.data ?? null,
            timestamp: raw.output.timestamp ?? raw.timestamp,
          }
        : {
            status: raw.status ?? 'success',
            data: raw.data ?? null,
            timestamp: raw.timestamp,
          };

      setRemoteResult(normalized);
    } catch (err: any) {
      setError(err?.message || 'Failed to analyze image');
    } finally {
      setLoading(false);
    }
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
                  id="crop-file"
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="hidden"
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
                disabled={loading}
                className="flex-1 bg-emerald-600 text-white py-3 rounded-full font-semibold hover:bg-emerald-700 disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze'}
              </button>
              <label
                htmlFor="crop-file"
                className="flex-1 cursor-pointer bg-gray-200 text-gray-700 py-3 rounded-full font-semibold hover:bg-gray-300 text-center"
              >
                Change Image
              </label>
              <input
                id="crop-file"
                type="file"
                accept="image/*"
                onChange={handleFile}
                className="hidden"
              />
            </div>
          )}
        </div>

        {/* Result Section */}
        <div className="max-w-2xl w-full mx-auto rounded-xl border border-green-100 bg-white p-6 flex flex-col justify-start">
          <h3 className="text-2xl font-bold text-green-800 mb-4">Result</h3>
          {error && (
            <div className="p-3 mb-3 rounded bg-red-50 text-red-700 font-medium">{error}</div>
          )}

          {!remoteResult && !loading ? (
            <p className="text-green-700/80">
              Upload an image and click Analyze to send it to the AI webhook.
            </p>
          ) : loading ? (
            <p className="text-green-700/80">Sending image to server, please wait...</p>
          ) : (
            <div className="w-full flex flex-col gap-4">
              <hr className="border-green-200" />

              {/* Display API fields */}
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-green-700 font-semibold">Crop</div>
                  <div className="text-lg font-bold text-green-900">
                    {remoteResult?.data?.crop_name ?? '—'}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-green-700 font-semibold">Risk Level</div>
                  <div className="text-lg font-bold text-green-900">
                    {remoteResult?.data?.risk_level ?? '—'}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-green-700 font-semibold">Risk Percentage</div>
                  <div className="text-lg font-bold text-green-900">
                    {remoteResult?.data?.risk_percentage != null
                      ? `${remoteResult?.data?.risk_percentage}%`
                      : '—'}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-green-700 font-semibold">Disease Detected</div>
                  <div className="text-lg font-bold text-green-900">
                    {remoteResult?.data?.disease_detected ?? 'None'}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-green-700 font-semibold">AI Recommendations</div>
                  <ul className="list-disc list-inside text-green-800 space-y-1 mt-1">
                    {(remoteResult?.data?.ai_recommendations ?? []).map((r, i) => (
                      <li key={i} className="font-medium">{r}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-sm text-green-700 font-semibold">Additional Notes</div>
                  <div className="text-sm text-green-800">
                    {remoteResult?.data?.additional_notes ?? '—'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckCrop;
