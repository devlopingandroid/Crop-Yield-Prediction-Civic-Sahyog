import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const images = [
  '/Hero.png',
  '/Hero1.png',
  '/Hero2.png',
  '/Hero3.png',
  '/Hero4.png'
];

const Home: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative h-screen min-h-[600px] overflow-hidden" id="hero">
        {images.map((src, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${i === index ? 'opacity-100' : 'opacity-0'}`}
            style={{
              backgroundImage: `url(${src})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60 z-0" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-8 h-full flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Smarter farming with AI insights
          </h1>
          <p className="mt-4 text-white/90 text-lg md:text-xl max-w-3xl">
            Real-time crop health, weather forecasts, market prices, and recommendations.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link to="/dashboard" className="bg-white text-[#014421] font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition transform">
              Start now
            </Link>
            <Link to="/recommendations" className="bg-[#014421] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-green-900 transition">
              Learn more
            </Link>
          </div>
        </div>
      </section>

      {/* About AgriSight */}
      <section className="bg-white py-16" id="about">
        <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center gap-12 min-h-[32rem]">
          <div className="flex-1 flex flex-col justify-center order-2 md:order-1">
            <h2 className="text-3xl font-bold text-[#014421] mb-6">About AgriSight</h2>
            <p className="text-green-900/90 text-lg mb-4 text-justify">
              AgriSight is your all-in-one smart farming platform, designed to empower growers with real-time insights, AI-driven recommendations, and actionable analytics. Our mission is to help you maximize yield, minimize risk, and make data-driven decisions for every field, every season. From crop health monitoring to market intelligence, AgriSight brings the power of advanced technology to your farm in a simple, intuitive dashboard.
            </p>
            <ul className="list-disc list-inside text-green-800 space-y-3">
              <li className="font-bold text-justify">AI-powered crop health and yield analysis</li>
              <li className="font-bold text-justify">Weather, soil, and market data integration</li>
              <li className="font-bold text-justify">Personalized recommendations for every grower</li>
              <li className="font-bold text-justify">Trusted by farmers across India</li>
            </ul>
          </div>
          <div className="flex-1 flex items-end justify-end min-h-[28rem] order-1 md:order-2">
            <div className="w-[28rem] h-[28rem] rounded-full border-[14px] border-[#014421]/20 flex items-center justify-center shadow-2xl bg-gradient-to-br from-green-100 to-emerald-100 mr-0 md:mr-[-4rem] mb-0 md:mb-[-2rem]">
              <img src="/Hero.png" alt="AgriSight" className="w-[24rem] h-[24rem] object-cover rounded-full shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="bg-gradient-to-b from-white to-green-50/60 py-10 md:py-14" id="metrics">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-white shadow-sm border border-green-100 p-6 text-center reveal show">
              <div className="text-3xl font-extrabold text-green-800">24+</div>
              <div className="text-sm text-green-700/80">Crops supported</div>
            </div>
            <div className="rounded-2xl bg-white shadow-sm border border-green-100 p-6 text-center reveal show">
              <div className="text-3xl font-extrabold text-green-800">98%</div>
              <div className="text-sm text-green-700/80">Alert precision</div>
            </div>
            <div className="rounded-2xl bg-white shadow-sm border border-green-100 p-6 text-center reveal show">
              <div className="text-3xl font-extrabold text-green-800">15%</div>
              <div className="text-sm text-green-700/80">Yield improvement</div>
            </div>
            <div className="rounded-2xl bg-white shadow-sm border border-green-100 p-6 text-center reveal show">
              <div className="text-3xl font-extrabold text-green-800">Realtime</div>
              <div className="text-sm text-green-700/80">Insights and alerts</div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold text-green-900 mb-10">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative p-6 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-lg transition">
              <div className="absolute -top-4 -left-4 h-10 w-10 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center shadow-md">01</div>
              <h3 className="mt-4 text-xl font-semibold text-green-800">Map your fields</h3>
              <p className="mt-2 text-green-700/80">Draw plots and connect sensors to stream data.</p>
            </div>
            <div className="relative p-6 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-lg transition">
              <div className="absolute -top-4 -left-4 h-10 w-10 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center shadow-md">02</div>
              <h3 className="mt-4 text-xl font-semibold text-green-800">Analyze conditions</h3>
              <p className="mt-2 text-green-700/80">AI analyzes weather, soil and crop imagery.</p>
            </div>
            <div className="relative p-6 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 hover:shadow-lg transition">
              <div className="absolute -top-4 -left-4 h-10 w-10 rounded-2xl bg-emerald-500 text-white font-bold flex items-center justify-center shadow-md">03</div>
              <h3 className="mt-4 text-xl font-semibold text-green-800">Act with confidence</h3>
              <p className="mt-2 text-green-700/80">Get timely recommendations and automate actions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
  <section className="bg-gradient-to-b from-[#e6f4ea] to-[#c7e5d6] py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold text-green-900 mb-8">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Check Crop */}
            <div className="flex flex-col items-center justify-between group p-8 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 reveal show h-72 relative overflow-hidden">
              <div className="h-14 w-14 rounded-2xl bg-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-2xl mb-2 shadow-md">
                <img src='/Hero2.png' alt='Crop' className='w-10 h-10 object-cover rounded-xl' />
              </div>
              <h3 className="text-xl font-semibold text-green-900 mb-2 drop-shadow">Check Crop</h3>
              <p className="text-green-800/90 text-center flex-1 font-medium">Upload crop images and get instant health analysis.</p>
              <div className="mt-4 flex gap-3">
                <Link to="/check-crop" className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 text-white text-base font-semibold shadow-md hover:scale-105 hover:from-green-700 hover:to-emerald-600 transition-all duration-200">Check Crop</Link>
              </div>
              {/* Removed background crop illustration for cleaner look */}
            </div>
            {/* Dashboard */}
            <div className="flex flex-col items-center justify-between group p-8 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 reveal show h-72">
              <div className="h-14 w-14 rounded-2xl bg-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-2xl mb-2 shadow-md">📊</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2 drop-shadow">Dashboard</h3>
              <p className="text-green-800/90 text-center flex-1 font-medium">Overview of your farm, alerts, and quick stats.</p>
              <div className="mt-4 flex gap-3">
                <Link to="/dashboard" className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 text-white text-base font-semibold shadow-md hover:scale-105 hover:from-green-700 hover:to-emerald-600 transition-all duration-200">Open Dashboard</Link>
              </div>
            </div>
            {/* Weather */}
            <div className="flex flex-col items-center justify-between group p-8 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 reveal show h-72">
              <div className="h-14 w-14 rounded-2xl bg-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-2xl mb-2 shadow-md">☀️</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2 drop-shadow">Weather</h3>
              <p className="text-green-800/90 text-center flex-1 font-medium">Get real-time and forecasted weather for your farm.</p>
              <div className="mt-4 flex gap-3">
                <Link to="/weather" className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 text-white text-base font-semibold shadow-md hover:scale-105 hover:from-green-700 hover:to-emerald-600 transition-all duration-200">See Weather</Link>
              </div>
            </div>
            {/* Market */}
            <div className="flex flex-col items-center justify-between group p-8 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 reveal show h-72">
              <div className="h-14 w-14 rounded-2xl bg-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-2xl mb-2 shadow-md">💹</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2 drop-shadow">Market</h3>
              <p className="text-green-800/90 text-center flex-1 font-medium">Compare crop prices and see market trends.</p>
              <div className="mt-4 flex gap-3">
                <Link to="/market" className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 text-white text-base font-semibold shadow-md hover:scale-105 hover:from-green-700 hover:to-emerald-600 transition-all duration-200">Open Market</Link>
              </div>
            </div>
            {/* Map */}
            <div className="flex flex-col items-center justify-between group p-8 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 reveal show h-72">
              <div className="h-14 w-14 rounded-2xl bg-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-2xl mb-2 shadow-md">🗺️</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2 drop-shadow">Map</h3>
              <p className="text-green-800/90 text-center flex-1 font-medium">Visualize your fields and sensor locations.</p>
              <div className="mt-4 flex gap-3">
                <Link to="/map" className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 text-white text-base font-semibold shadow-md hover:scale-105 hover:from-green-700 hover:to-emerald-600 transition-all duration-200">Open Map</Link>
              </div>
            </div>
            {/* Reports */}
            <div className="flex flex-col items-center justify-between group p-8 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 reveal show h-72">
              <div className="h-14 w-14 rounded-2xl bg-emerald-200 text-emerald-700 font-bold flex items-center justify-center text-2xl mb-2 shadow-md">📄</div>
              <h3 className="text-xl font-semibold text-green-900 mb-2 drop-shadow">Reports</h3>
              <p className="text-green-800/90 text-center flex-1 font-medium">Generate and download detailed crop reports.</p>
              <div className="mt-4 flex gap-3">
                <Link to="/reports" className="px-5 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-green-700 text-white text-base font-semibold shadow-md hover:scale-105 hover:from-green-700 hover:to-emerald-600 transition-all duration-200">See Reports</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <h2 className="text-3xl font-bold text-green-900 mb-10">What growers say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50 to-green-50 border border-green-100 shadow-sm reveal show">
              <div className="flex items-center gap-3">
                <img src="/Hero1.png" alt="avatar" className="h-10 w-10 rounded-full object-cover border border-white/60" />
                <div className="text-sm text-green-700/80">Aman Verma</div>
              </div>
              <div className="flex text-yellow-500" aria-label="5 star rating">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p className="mt-3 text-green-800 font-medium">“Saved us water and boosted yields by 12%.”</p>
              <p className="mt-2 text-green-700/80 text-sm">Punjab</p>
            </div>
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50 to-green-50 border border-green-100 shadow-sm reveal show">
              <div className="flex items-center gap-3">
                <img src="/Hero2.png" alt="avatar" className="h-10 w-10 rounded-full object-cover border border-white/60" />
                <div className="text-sm text-green-700/80">Neha Sharma</div>
              </div>
              <div className="flex text-yellow-500" aria-label="5 star rating">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p className="mt-3 text-green-800 font-medium">“Alerts are spot on. We act before issues spread.”</p>
              <p className="mt-2 text-green-700/80 text-sm">Maharashtra</p>
            </div>
            <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-50 to-green-50 border border-green-100 shadow-sm reveal show">
              <div className="flex items-center gap-3">
                <img src="/Hero3.png" alt="avatar" className="h-10 w-10 rounded-full object-cover border border-white/60" />
                <div className="text-sm text-green-700/80">Ravi Kumar</div>
              </div>
              <div className="flex text-yellow-500" aria-label="5 star rating">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="mr-1"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </div>
              <p className="mt-3 text-green-800 font-medium">“Market insights helped me sell at the right time.”</p>
              <p className="mt-2 text-green-700/80 text-sm">Karnataka</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-6 md:px-8">
          <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-green-700 p-10 md:p-14 text-white flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold">Ready to boost your yields?</h3>
              <p className="mt-2 text-white/90 max-w-xl">Join thousands of growers using AI to reduce costs and improve productivity.</p>
            </div>
            <div className="mt-6 md:mt-0 flex gap-4">
              <Link to="/dashboard" className="bg-white text-green-800 font-semibold px-6 py-3 rounded-full shadow-md hover:scale-[1.02] transition">Go to Dashboard</Link>
              <Link to="/map" className="bg-emerald-500/20 border border-white/40 text-white font-semibold px-6 py-3 rounded-full hover:bg-emerald-500/30 transition">Explore Map</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


