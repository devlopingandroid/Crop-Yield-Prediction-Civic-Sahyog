
import React from 'react';
import { Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf';

interface ReportsProps {
  language: string;
}

type Report = {
  id: number;
  crop: string;
  image: string;
  description: string;
};

// Removed old reportsData definition
const cropReports: Report[] = [
  { id: 1, crop: 'Wheat', image: '/Hero.png', description: 'Detailed analysis of wheat crop health, soil, weather impact and yield forecast.' },
  { id: 2, crop: 'Rice', image: '/Hero1.png', description: 'Detailed analysis of rice crop health, soil, weather impact and yield forecast.' },
  { id: 3, crop: 'Corn', image: '/Hero2.png', description: 'Detailed analysis of corn crop health, soil, weather impact and yield forecast.' },
  { id: 4, crop: 'Barley', image: '/Hero3.png', description: 'Detailed analysis of barley crop health, soil, weather impact and yield forecast.' },
  { id: 5, crop: 'Soybean', image: '/Hero4.png', description: 'Detailed analysis of soybean crop health, soil, weather impact and yield forecast.' },
  { id: 6, crop: 'Sugarcane', image: '/image.png', description: 'Detailed analysis of sugarcane crop health, soil, weather impact and yield forecast.' },
  { id: 7, crop: 'Cotton', image: '/Hero.png', description: 'Detailed analysis of cotton crop health, soil, weather impact and yield forecast.' },
  { id: 8, crop: 'Sorghum', image: '/Hero1.png', description: 'Detailed analysis of sorghum crop health, soil, weather impact and yield forecast.' },
  { id: 9, crop: 'Millet', image: '/Hero2.png', description: 'Detailed analysis of millet crop health, soil, weather impact and yield forecast.' },
  { id: 10, crop: 'Peanut', image: '/Hero3.png', description: 'Detailed analysis of peanut crop health, soil, weather impact and yield forecast.' },
  { id: 11, crop: 'Lentil', image: '/Hero4.png', description: 'Detailed analysis of lentil crop health, soil, weather impact and yield forecast.' },
  { id: 12, crop: 'Chickpea', image: '/image.png', description: 'Detailed analysis of chickpea crop health, soil, weather impact and yield forecast.' },
];

const Reports: React.FC<ReportsProps> = () => {
  const downloadPdf = (report: Report) => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(`${report.crop} Health & Yield Report`, 15, 20);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    let y = 35;
    // Crop Overview
    doc.setFont('helvetica', 'bold');
    doc.text('Crop Overview:', 15, y);
    doc.setFont('helvetica', 'normal');
    y += 8;
    doc.text(doc.splitTextToSize(report.description, 180), 15, y);
    y += 16;
    // Health Conditions
    doc.setFont('helvetica', 'bold');
    doc.text('Health Conditions:', 15, y);
    doc.setFont('helvetica', 'normal');
    y += 8;
    const healthPoints = [
      'NDVI Mean: 0.67 (Healthy)',
      'Soil Moisture: 38%',
      'Rain (7d): 22 mm',
      'Yield Forecast: 2.9 t/ha',
    ];
    healthPoints.forEach((pt) => {
      doc.circle(18, y + 2, 1.2, 'F');
      doc.text(pt, 22, y + 3);
      y += 8;
    });
    y += 2;
    // Recommendations
    doc.setFont('helvetica', 'bold');
    doc.text('Recommendations:', 15, y);
    doc.setFont('helvetica', 'normal');
    y += 8;
    const recPoints = [
      'Maintain regular irrigation schedule.',
      'Monitor for pests and diseases.',
      'Apply balanced fertilizers as per soil test.',
    ];
    recPoints.forEach((pt) => {
      doc.circle(18, y + 2, 1.2, 'F');
      doc.text(pt, 22, y + 3);
      y += 8;
    });
    y += 2;
    // Review
    doc.setFont('helvetica', 'bold');
    doc.text('Review:', 15, y);
    doc.setFont('helvetica', 'normal');
    y += 8;
    doc.text(doc.splitTextToSize('The crop is in good health. Continue current management practices and monitor weather updates for optimal yield.', 180), 15, y);

    doc.save(`${report.crop} Report.pdf`);
  };

  const openDatasheet = (report: Report) => {
    const rows = [
      ['Metric', 'Value', 'Unit'],
      ['NDVI Mean', '0.67', '-'],
      ['Soil Moisture', '38', '%'],
      ['Rain (7d)', '22', 'mm'],
      ['Yield Forecast', '2.9', 't/ha'],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const url = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
    window.open(url, '_blank');
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-green-800" style={{ fontFamily: 'Montserrat, sans-serif' }}>Reports</h1>
        <p className="text-green-700/80 mt-1">Download detailed PDF summaries or view datasheets of your farm analytics.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cropReports.map((report) => (
          <div key={report.id} className="bg-white rounded-2xl border border-green-100 shadow-sm p-6 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center gap-4">
              <img
                src={report.image}
                alt={report.crop}
                className="w-12 h-12 rounded-full object-cover border-2 border-green-200"
                style={{ background: '#f0fdf4' }}
              />
              <h3 className="text-xl md:text-2xl font-extrabold text-green-900" style={{ fontFamily: 'Montserrat, sans-serif' }}>{report.crop}</h3>
            </div>
            <p className="mt-2 text-green-700/80 text-sm">{report.description}</p>
            <div className="mt-5 flex items-center gap-3">
              <button onClick={() => downloadPdf(report)} className="bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 flex items-center gap-2">
                <Download size={16} /> Download report
              </button>
              <button onClick={() => openDatasheet(report)} className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-200 flex items-center gap-2">
                <FileText size={16} /> View datasheet
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reports;