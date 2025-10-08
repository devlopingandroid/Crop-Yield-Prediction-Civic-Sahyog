import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';
import { ShoppingCart, ArrowLeft, TrendingUp, Package, DollarSign, X, Phone, MessageCircle, Mail } from 'lucide-react';


ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);


// Initialize with sample data
const initialListings = [
  { id: 1, crop: 'Wheat', quantity: 2500, sellerName: 'Rajesh Kumar', sellerContact: '9876543210', location: 'Punjab', timestamp: Date.now() - 3600000 },
  { id: 2, crop: 'Rice', quantity: 500, sellerName: 'Amit Sharma', sellerContact: '9123456789', location: 'Haryana', timestamp: Date.now() - 7200000 },
  { id: 3, crop: 'Corn', quantity: 150, sellerName: 'Suresh Patel', sellerContact: '9988776655', location: 'Gujarat', timestamp: Date.now() - 1800000 },
  { id: 4, crop: 'Soybean', quantity: 100, sellerName: 'Vikas Singh', sellerContact: '9654321789', location: 'Madhya Pradesh', timestamp: Date.now() - 5400000 },
];


const cropMetrics = {
  Wheat: {
    sales: [120000, 200000, 150000, 148950, 60000, 90000, 110000, 30000, 0, -40000, 80000, 100000],
    profit: [40000, 70000, 50000, 48950, 20000, 30000, 35000, 10000, 0, -15000, 25000, 32000],
    prediction: 76,
    monthly: { sales: 120000, profit: 40000 },
    quarterly: { sales: 470950, profit: 168950 },
  },
  Rice: {
    sales: [100000, 180000, 120000, 110000, 70000, 80000, 90000, 40000, 10000, -20000, 60000, 90000],
    profit: [35000, 60000, 40000, 37000, 12000, 20000, 25000, 8000, 2000, -7000, 15000, 22000],
    prediction: 68,
    monthly: { sales: 100000, profit: 35000 },
    quarterly: { sales: 410000, profit: 142000 },
  },
  Corn: {
    sales: [90000, 150000, 110000, 105000, 50000, 70000, 80000, 20000, 5000, -10000, 40000, 70000],
    profit: [30000, 50000, 35000, 32000, 8000, 15000, 18000, 4000, 1000, -3000, 9000, 16000],
    prediction: 62,
    monthly: { sales: 90000, profit: 30000 },
    quarterly: { sales: 355000, profit: 117000 },
  },
  Soybean: {
    sales: [80000, 130000, 90000, 85000, 40000, 60000, 70000, 10000, 0, -5000, 30000, 60000],
    profit: [25000, 40000, 28000, 25000, 5000, 10000, 12000, 2000, 0, -1000, 5000, 12000],
    prediction: 70,
    monthly: { sales: 80000, profit: 25000 },
    quarterly: { sales: 305000, profit: 93000 },
  },
};


const cropPrices = {
  Wheat: 26,
  Rice: 48,
  Corn: 22,
  Soybean: 45,
};


const cropList = Object.keys(cropMetrics);
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];


// Contact Modal Component
const ContactModal = ({ seller, crop, onClose }) => {
  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hello ${seller.sellerName}, I'm interested in buying ${crop} from your listing.`);
    window.open(`https://wa.me/91${seller.sellerContact}?text=${message}`, '_blank');
  };


  const handleCall = () => {
    window.open(`tel:+91${seller.sellerContact}`);
  };


  const handleSMS = () => {
    const message = encodeURIComponent(`Hello ${seller.sellerName}, I'm interested in buying ${crop}.`);
    window.open(`sms:+91${seller.sellerContact}?body=${message}`);
  };


  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative animate-fade-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>


        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">Contact Seller</h2>
          <p className="text-gray-600">Choose how you want to contact {seller.sellerName}</p>
        </div>


        {/* Seller Info */}
        <div className="bg-blue-50 rounded-xl p-4 mb-6 border border-blue-100">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-blue-700 font-semibold">Seller:</span>
            <span className="text-blue-900 font-bold">{seller.sellerName}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-blue-700 font-semibold">Crop:</span>
            <span className="text-blue-900 font-bold">{crop}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-blue-700 font-semibold">Location:</span>
            <span className="text-blue-900 font-bold">{seller.location}</span>
          </div>
        </div>


        {/* Contact Options */}
        <div className="space-y-3">
          <button
            onClick={handleWhatsApp}
            className="w-full flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl transition-colors shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
            <div className="text-left flex-1">
              <div className="text-lg">WhatsApp</div>
              <div className="text-xs opacity-90">Send message on WhatsApp</div>
            </div>
          </button>


          <button
            onClick={handleCall}
            className="w-full flex items-center gap-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-6 rounded-xl transition-colors shadow-lg"
          >
            <Phone className="w-6 h-6" />
            <div className="text-left flex-1">
              <div className="text-lg">Phone Call</div>
              <div className="text-xs opacity-90">Call {seller.sellerContact}</div>
            </div>
          </button>


          <button
            onClick={handleSMS}
            className="w-full flex items-center gap-4 bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-6 rounded-xl transition-colors shadow-lg"
          >
            <Mail className="w-6 h-6" />
            <div className="text-left flex-1">
              <div className="text-lg">SMS</div>
              <div className="text-xs opacity-90">Send text message</div>
            </div>
          </button>
        </div>


        <p className="text-xs text-gray-500 text-center mt-6">
          Your contact details will not be shared with the seller until you initiate contact
        </p>
      </div>
    </div>
  );
};


const SellCropsPage = ({ onBack, listings, setListings }) => {
  const [selectedCrop, setSelectedCrop] = useState('Wheat');
  const [quantity, setQuantity] = useState('');
  const [sellerName, setSellerName] = useState('');
  const [sellerContact, setSellerContact] = useState('');
  const [location, setLocation] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);


  const totalPrice = (parseFloat(quantity) || 0) * cropPrices[selectedCrop];


  const handleSell = () => {
    if (quantity && sellerName && sellerContact && location) {
      const newListing = {
        id: Date.now(),
        crop: selectedCrop,
        quantity: parseFloat(quantity),
        sellerName: sellerName,
        sellerContact: sellerContact,
        location: location,
        timestamp: Date.now()
      };
      setListings([newListing, ...listings]);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setQuantity('');
        setSellerName('');
        setSellerContact('');
        setLocation('');
        onBack();
      }, 2000);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-green-700 hover:text-green-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Market</span>
          </button>
          <h1 className="text-3xl font-bold text-green-900 flex items-center gap-3">
            <ShoppingCart className="w-8 h-8" />
            Sell Your Crops
          </h1>
          <p className="text-green-700 mt-2">Fill in the details below to sell your crops</p>
        </div>


        {showSuccess && (
          <div className="bg-green-500 text-white px-6 py-4 rounded-2xl mb-6 shadow-lg animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <span className="text-green-500 text-xl">✓</span>
              </div>
              <div>
                <div className="font-bold">Order Placed Successfully!</div>
                <div className="text-sm">Your crop listing is now live for buyers.</div>
              </div>
            </div>
          </div>
        )}


        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8 border border-green-100">
            <h2 className="text-xl font-bold text-green-900 mb-6">Crop Details</h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Select Crop *
                </label>
                <select
                  className="w-full px-4 py-3 bg-green-50 rounded-xl text-base border-2 border-green-200 focus:border-green-500 focus:outline-none"
                  value={selectedCrop}
                  onChange={e => setSelectedCrop(e.target.value)}
                >
                  {cropList.map(cropName => (
                    <option key={cropName} value={cropName}>{cropName}</option>
                  ))}
                </select>
              </div>


              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Quantity (kg) *
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 bg-green-50 rounded-xl text-base border-2 border-green-200 focus:border-green-500 focus:outline-none"
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  placeholder="Enter quantity in kg"
                  min="0"
                />
              </div>


              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Seller Name *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-green-50 rounded-xl text-base border-2 border-green-200 focus:border-green-500 focus:outline-none"
                  value={sellerName}
                  onChange={e => setSellerName(e.target.value)}
                  placeholder="Enter Seller's name"
                />
              </div>


              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Seller Contact *
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-green-50 rounded-xl text-base border-2 border-green-200 focus:border-green-500 focus:outline-none"
                  value={sellerContact}
                  onChange={e => setSellerContact(e.target.value)}
                  placeholder="Enter contact number"
                />
              </div>


              <div>
                <label className="block text-sm font-semibold text-green-800 mb-2">
                  Delivery Location *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-green-50 rounded-xl text-base border-2 border-green-200 focus:border-green-500 focus:outline-none"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="Enter delivery location"
                />
              </div>
            </div>
          </div>


          <div className="bg-white rounded-2xl shadow-lg p-6 border border-green-100 h-fit">
            <h2 className="text-lg font-bold text-green-900 mb-4">Order Summary</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-green-50 rounded-xl p-4 border border-green-200">
                <DollarSign className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <div className="text-xs text-green-700">Price per kg</div>
                  <div className="text-lg font-bold text-green-900">₹{cropPrices[selectedCrop].toLocaleString()}</div>
                </div>
              </div>


              <div className="flex items-center gap-3 bg-green-50 rounded-xl p-4 border border-green-200">
                <Package className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <div className="text-xs text-green-700">Quantity</div>
                  <div className="text-lg font-bold text-green-900">{quantity || '0'} kg</div>
                </div>
              </div>


              <div className="flex items-center gap-3 bg-green-600 rounded-xl p-4 text-white">
                <TrendingUp className="w-5 h-5" />
                <div className="flex-1">
                  <div className="text-xs opacity-90">Total Amount</div>
                  <div className="text-2xl font-bold">₹{totalPrice.toLocaleString()}</div>
                </div>
              </div>


              <button
                onClick={handleSell}
                disabled={!quantity || !sellerName || !sellerContact || !location}
                className="w-full bg-green-700 hover:bg-green-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-colors shadow-lg"
              >
                Confirm Sale
              </button>


              <p className="text-xs text-green-700 text-center">
                * All fields are required
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const BuyersPage = ({ onBack, listings }) => {
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [searchLocation, setSearchLocation] = useState('');
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedSeller, setSelectedSeller] = useState(null);


  const filteredListings = listings.filter(listing => {
    const cropMatch = selectedCrop === 'All' || listing.crop === selectedCrop;
    const locationMatch = searchLocation === '' || listing.location.toLowerCase().includes(searchLocation.toLowerCase());
    return cropMatch && locationMatch;
  });


  const getTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    if (hours > 0) return `${hours}h ago`;
    return `${minutes}m ago`;
  };


  const handleContactSeller = (listing) => {
    setSelectedSeller(listing);
    setContactModalOpen(true);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-700 hover:text-blue-800 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Back to Market</span>
          </button>
          <h1 className="text-3xl font-bold text-blue-900 flex items-center gap-3">
            <ShoppingCart className="w-8 h-8" />
            Buy Crops - Available Listings
          </h1>
          <p className="text-blue-700 mt-2">Browse available crops from sellers</p>
        </div>


        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-blue-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-blue-800 mb-2">
                Filter by Crop
              </label>
              <select
                className="w-full px-4 py-3 bg-blue-50 rounded-xl text-base border-2 border-blue-200 focus:border-blue-500 focus:outline-none"
                value={selectedCrop}
                onChange={e => setSelectedCrop(e.target.value)}
              >
                <option value="All">All Crops</option>
                {cropList.map(cropName => (
                  <option key={cropName} value={cropName}>{cropName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-blue-800 mb-2">
                Search by Location
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-blue-50 rounded-xl text-base border-2 border-blue-200 focus:border-blue-500 focus:outline-none"
                value={searchLocation}
                onChange={e => setSearchLocation(e.target.value)}
                placeholder="Enter location..."
              />
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-2xl shadow border border-blue-100">
              <Package className="w-16 h-16 text-blue-300 mx-auto mb-4" />
              <p className="text-blue-600 text-lg">No listings available</p>
              <p className="text-blue-500 text-sm mt-2">Check back later for new crop listings</p>
            </div>
          ) : (
            filteredListings.map(listing => (
              <div key={listing.id} className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100 hover:shadow-xl transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">
                    {listing.crop}
                  </div>
                  <div className="text-xs text-blue-600">{getTimeAgo(listing.timestamp)}</div>
                </div>


                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Package className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <div className="text-xs text-blue-700">Quantity</div>
                      <div className="text-lg font-bold text-blue-900">{listing.quantity} kg</div>
                    </div>
                  </div>


                  <div className="flex items-center gap-3">
                    <DollarSign className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <div className="text-xs text-blue-700">Price per kg</div>
                      <div className="text-lg font-bold text-blue-900">₹{cropPrices[listing.crop].toLocaleString()}</div>
                    </div>
                  </div>


                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                    <div className="flex-1">
                      <div className="text-xs text-blue-700">Total Amount</div>
                      <div className="text-xl font-bold text-blue-900">₹{(listing.quantity * cropPrices[listing.crop]).toLocaleString()}</div>
                    </div>
                  </div>


                  <div className="border-t border-blue-100 pt-3 mt-3">
                    <div className="text-xs text-blue-700 mb-2">Seller Location</div>
                    <div className="text-sm font-semibold text-blue-900">{listing.location}</div>
                  </div>


                  <button 
                    onClick={() => handleContactSeller(listing)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors mt-4"
                  >
                    Contact Seller
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>


      {contactModalOpen && selectedSeller && (
        <ContactModal
          seller={selectedSeller}
          crop={selectedSeller.crop}
          onClose={() => {
            setContactModalOpen(false);
            setSelectedSeller(null);
          }}
        />
      )}
    </div>
  );
};


const Market = () => {
  const [selectedCrop, setSelectedCrop] = useState('Wheat');
  const [showSellPage, setShowSellPage] = useState(false);
  const [showBuyersPage, setShowBuyersPage] = useState(false);
  const [listings, setListings] = useState(initialListings);
  
  const crop = cropMetrics[selectedCrop];
  const barColors = crop.sales.map((v, i) =>
    i === 3 ? 'rgba(34,197,94,0.7)' : v >= 0 ? 'rgba(34,197,94,0.3)' : 'rgba(253,224,71,0.6)'
  );
  const yearlySales = crop.sales.reduce((a, b) => a + b, 0);
  const yearlyProfit = crop.profit.reduce((a, b) => a + b, 0);


  if (showSellPage) {
    return <SellCropsPage onBack={() => setShowSellPage(false)} listings={listings} setListings={setListings} />;
  }


  if (showBuyersPage) {
    return <BuyersPage onBack={() => setShowBuyersPage(false)} listings={listings} />;
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-2 border border-green-100">
          <div className="text-green-700 text-sm">Yearly Crop Profit</div>
          <div className="text-2xl font-bold text-green-900">₹{yearlyProfit.toLocaleString()}</div>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col gap-2 border border-green-100">
          <div className="text-green-700 text-sm">Monthly Crop Sales</div>
          <div className="text-2xl font-bold text-green-900">₹{crop.monthly.sales.toLocaleString()}</div>
          <div className="text-green-700 text-sm mt-2">Yearly Crop Sales</div>
          <div className="text-xl font-bold text-green-900">₹{yearlySales.toLocaleString()}</div>
        </div>
        
        <div 
          onClick={() => setShowSellPage(true)}
          className="bg-gradient-to-br from-green-600 to-green-700 rounded-2xl shadow-lg p-6 border border-green-500 cursor-pointer hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="text-white font-bold text-lg">Sell Crops</div>
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div className="text-white text-sm mb-3 opacity-90">
            List your crops for sale
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 backdrop-blur">
            <div className="text-white text-xs mb-1 opacity-90">Current Prices</div>
            <div className="grid grid-cols-2 gap-1 text-white text-xs">
              <div>Wheat: ₹26/kg</div>
              <div>Rice: ₹48/kg</div>
              <div>Corn: ₹22/kg</div>
              <div>Soybean: ₹45/kg</div>
            </div>
          </div>
        </div>


        <div 
          onClick={() => setShowBuyersPage(true)}
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg p-6 border border-blue-500 cursor-pointer hover:shadow-xl transition-all transform hover:scale-105"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="text-white font-bold text-lg">Buy Crops</div>
            <Package className="w-6 h-6 text-white" />
          </div>
          <div className="text-white text-sm mb-3 opacity-90">
            Browse available listings
          </div>
          <div className="bg-white bg-opacity-20 rounded-lg px-3 py-2 backdrop-blur">
            <div className="text-white text-xs mb-1 opacity-90">Available Listings</div>
            <div className="text-white text-2xl font-bold">{listings.length}</div>
            <div className="text-white text-xs opacity-90 mt-1">Active sellers</div>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow p-6 relative border border-green-100">
          <div className="flex items-center justify-between mb-2">
            <div className="text-green-800 font-semibold">Yearly Crop Sales</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-green-100 rounded text-xs">Yearly</button>
              <select
                className="px-3 py-1 bg-green-100 rounded text-xs"
                value={selectedCrop}
                onChange={e => setSelectedCrop(e.target.value)}
              >
                {cropList.map(cropName => (
                  <option key={cropName} value={cropName}>{cropName}</option>
                ))}
              </select>
            </div>
          </div>
          <Bar
            data={{
              labels: months,
              datasets: [
                {
                  label: 'Sales (₹)',
                  data: crop.sales,
                  backgroundColor: barColors,
                  borderRadius: 6,
                },
                {
                  label: 'Profit (₹)',
                  data: crop.profit,
                  backgroundColor: 'rgba(16,185,129,0.3)',
                  borderRadius: 6,
                },
              ],
            }}
            options={{
              plugins: {
                legend: { display: true },
                tooltip: {
                  callbacks: {
                    label: (ctx) => `₹${ctx.parsed.y.toLocaleString()}`,
                  },
                },
              },
              scales: {
                x: { grid: { display: false } },
                y: { grid: { color: '#dcfce7' }, beginAtZero: true },
              },
              responsive: true,
            }}
            height={220}
          />
        </div>


        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center border border-green-100">
          <div className="flex items-center justify-between w-full mb-2">
            <div className="text-green-800 font-semibold">Prediction meter</div>
            <select
              className="bg-green-100 rounded px-2 py-1 text-xs"
              value={selectedCrop}
              onChange={e => setSelectedCrop(e.target.value)}
            >
              {cropList.map(cropName => (
                <option key={cropName} value={cropName}>{cropName}</option>
              ))}
            </select>
          </div>
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="70" fill="#dcfce7" />
              <path d="M80 10 A70 70 0 1 1 79.99 10" fill="#bbf7d0" />
              <path d="M80 80 L80 10 A70 70 0 1 1 80 150 Z" fill="#22c55e" stroke="#22c55e" strokeWidth="2" opacity="0.7"
                style={{ transform: 'rotate(-90deg)', transformOrigin: '80px 80px' }} />
              <path d="M80 80 L80 10 A70 70 0 0 1 80 80 Z" fill="#fde047" opacity="0.7"
                style={{ transform: `rotate(${(crop.prediction / 100) * 360 - 90}deg)`, transformOrigin: '80px 80px' }} />
              <circle cx="80" cy="80" r="50" fill="#fff" />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-bold text-green-800">{crop.prediction}%</div>
            <div className="absolute top-[60%] left-1/2 -translate-x-1/2 text-xs text-green-700">Percent</div>
          </div>
          <div className="flex flex-col gap-2 mt-4 w-full">
            <div className="font-bold text-green-900 mb-1">Crop Metrics</div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between bg-green-50 rounded-lg px-4 py-2 text-green-800 border border-green-100">
                <span>Monthly Sales</span>
                <span className="text-green-700">₹{crop.monthly.sales.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between bg-green-50 rounded-lg px-4 py-2 text-green-800 border border-green-100">
                <span>Monthly Profit</span>
                <span className="text-green-700">₹{crop.monthly.profit.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between bg-green-50 rounded-lg px-4 py-2 text-green-800 border border-green-100">
                <span>Quarterly Sales</span>
                <span className="text-green-700">₹{crop.quarterly.sales.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between bg-green-50 rounded-lg px-4 py-2 text-green-800 border border-green-100">
                <span>Quarterly Profit</span>
                <span className="text-green-700">₹{crop.quarterly.profit.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default Market;
