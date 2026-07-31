import React from 'react';

const StatCard = ({ icon: Icon, label, value, isDarkMode, color }) => (
  <div className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all
    ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-gray-100 shadow-sm'}`}>
    <div className={`p-2.5 rounded-full mb-2 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-50'} ${color}`}>
      <Icon size={20} />
    </div>
    <span className={`text-base font-bold ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>{value}</span>
    <span className={`text-[10px] font-bold uppercase tracking-wider ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{label}</span>
  </div>
);

export default StatCard;
