import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { searchLocation } from '../services/api';

const SearchBar = ({ onSelectLocation, isDarkMode }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (query.length > 2) {
        try {
          const results = await searchLocation(query);
          setSuggestions(results);
          setShowDropdown(true);
        } catch (e) { console.error("Search Error", e); }
      } else {
        setSuggestions([]); setShowDropdown(false);
      }
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [query]);

  return (
    <div className="relative w-full max-w-xs sm:max-w-md z-50" ref={dropdownRef}>
      <div className={`flex items-center px-4 py-2.5 rounded-full border transition-all shadow-sm focus-within:ring-2 focus-within:ring-blue-500
        ${isDarkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-gray-200 text-slate-800'}`}>
        <Search size={18} className="text-slate-400 mr-3 shrink-0" />
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length > 2 && setShowDropdown(true)}
          placeholder="Cari kota..." 
          className="bg-transparent border-none outline-none w-full text-sm font-medium placeholder-slate-400"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-600">
            <X size={16} />
          </button>
        )}
      </div>

      {showDropdown && suggestions.length > 0 && (
        <div className={`absolute top-full left-0 right-0 mt-2 rounded-2xl shadow-xl overflow-hidden border animate-in fade-in slide-in-from-top-2
          ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-100'}`}>
          {suggestions.map((place) => (
            <button 
              key={place.id}
              onClick={() => {
                onSelectLocation({ 
                    name: place.name, 
                    lat: place.latitude, 
                    long: place.longitude, 
                    country: place.country,
                    admin1: place.admin1 
                });
                setQuery('');
                setShowDropdown(false);
              }}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors
                ${isDarkMode ? 'hover:bg-slate-700 text-slate-200 border-b border-slate-700' : 'hover:bg-blue-50 text-slate-700 border-b border-gray-50'}`}
            >
              <MapPin size={16} className="opacity-50" />
              <div className="truncate">
                <div className="font-medium text-sm">{place.name}</div>
                <div className="text-xs opacity-60">{place.admin1 ? `${place.admin1}, ` : ''}{place.country}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
