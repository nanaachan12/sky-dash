import React, { useState, useEffect } from 'react';
import { Moon, Sun, Loader2, Thermometer, X, Shirt, Wind, Droplets, Sunrise, Sunset } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

import { useWeather } from './hooks/useWeather';
import { formatTime } from './utils/dateUtils';
import { getRecommendations } from './utils/weatherUtils';

import SearchBar from './components/SearchBar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import StatCard from './components/StatCard';
import RecommendationCard from './components/RecommendationCard';
import WeeklyList from './components/WeeklyList';

export default function WeatherApp() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showModal, setShowModal] = useState(false);
  
  const { data, loading, error, location, setLocation } = useWeather();

  useEffect(() => { 
    if (isDarkMode) document.documentElement.classList.add('dark'); 
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const current = data?.current || {};
  const daily = data?.daily || {};
  const hourly = data?.hourly || { time: [], temperature_2m: [] };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 selection:bg-blue-500 selection:text-white pb-8
      ${isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* Header */}
      <nav className={`sticky top-0 z-40 border-b backdrop-blur-md ${isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-gray-200'}`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
            <span className={`${isDarkMode ? 'text-white' : 'text-slate-800'} hidden sm:block`}>SkyDash</span>
          </div>
          <div className="flex items-center gap-3 flex-1 justify-end sm:flex-none">
            <SearchBar onSelectLocation={setLocation} isDarkMode={isDarkMode} />
            <button onClick={() => setIsDarkMode(!isDarkMode)} className={`p-2.5 rounded-full border transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 text-yellow-400' : 'bg-white border-gray-200 text-slate-600'}`}>
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {loading ? (
           <div className="flex flex-col items-center justify-center min-h-[60vh]">
             <Loader2 size={40} className="text-blue-500 animate-spin mb-4" />
             <p className="text-sm font-medium opacity-60 animate-pulse">Mengambil data cuaca...</p>
           </div>
        ) : error ? (
           <div className="text-center py-20 text-red-500 bg-red-50 dark:bg-red-900/20 rounded-2xl p-8">
             <p className="font-bold mb-2">Terjadi Kesalahan</p>
             <p>{error}</p>
           </div>
        ) : data ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (Big Stats) */}
            <div className="lg:col-span-2 space-y-6">
              <CurrentWeatherCard current={current} location={location} daily={daily} />
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <StatCard icon={Wind} label="Angin" value={`${current.wind_speed_10m ?? 0} km/h`} isDarkMode={isDarkMode} color="text-cyan-500" />
                <StatCard icon={Droplets} label="Kelembaban" value={`${current.relative_humidity_2m ?? 0}%`} isDarkMode={isDarkMode} color="text-blue-500" />
                <StatCard icon={Sunrise} label="Terbit" value={formatTime(daily.sunrise?.[0])} isDarkMode={isDarkMode} color="text-orange-500" />
                <StatCard icon={Sunset} label="Terbenam" value={formatTime(daily.sunset?.[0])} isDarkMode={isDarkMode} color="text-purple-500" />
              </div>

              {/* IMPROVED CHART */}
              <div className={`p-6 rounded-4xl border h-80 ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-100 shadow-sm'}`}>
                <h3 className="font-bold mb-4 text-sm flex items-center gap-2"><Thermometer size={18} className="text-blue-500" /> Temperatur 24 Jam</h3>
                <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={hourly.time.slice(0, 24).map((t, i) => ({ time: formatTime(t), temp: hourly.temperature_2m?.[i] }))}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} strokeOpacity={0.5} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', backgroundColor: isDarkMode ? '#1e293b' : '#fff', border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} 
                      itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                      cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '5 5' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="temp" 
                      stroke="#3b82f6" 
                      strokeWidth={3} 
                      fill="url(#colorTemp)" 
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                    <XAxis 
                      dataKey="time" 
                      interval={3} 
                      tickLine={false} 
                      axisLine={false} 
                      tick={{ fontSize: 10, fill: isDarkMode ? '#94a3b8' : '#64748b' }} 
                    />
                    <YAxis 
                      hide 
                      domain={['dataMin - 2', 'dataMax + 2']} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Column (Forecast & Recommendations) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 h-full content-start">
              <div className="lg:h-[450px]">
                <WeeklyList daily={daily} isDarkMode={isDarkMode} />
              </div>
              <div className="lg:h-auto">
                <RecommendationCard weather={data} isDarkMode={isDarkMode} onOpen={() => setShowModal(true)} />
              </div>
            </div>

          </div>
        ) : null}
      </main>

      {/* Modal Full Recommendation */}
      {showModal && data && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className={`w-full max-w-md rounded-3xl p-6 relative animate-in zoom-in-95 ${isDarkMode ? 'bg-slate-900 border border-slate-700' : 'bg-white shadow-2xl'}`}>
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <div className="p-2 bg-blue-500 rounded-lg text-white"><Shirt size={20} /></div>
              Detail Rekomendasi
            </h3>
            <div className="space-y-3">
              {getRecommendations(current.weather_code, daily.temperature_2m_max?.[0], current.temperature_2m).list.map((item, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${isDarkMode ? 'bg-slate-800' : 'bg-slate-50'}`}>
                  <div className={`p-2 rounded-full ${item.type === 'important' ? 'bg-red-100 text-red-500' : 'bg-blue-100 text-blue-500'}`}>
                    <item.icon size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{item.text}</p>
                    <p className="text-xs opacity-60 uppercase mt-0.5 font-bold tracking-wider">{item.type}</p>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setShowModal(false)} className="w-full mt-6 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition">Tutup</button>
          </div>
        </div>
      )}

      <style>{`.custom-scrollbar::-webkit-scrollbar { width: 0px; }`}</style>
    </div>
  );
}