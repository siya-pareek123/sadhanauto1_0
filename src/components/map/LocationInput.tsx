import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { MapPin, Navigation } from 'lucide-react';

interface LocationInputProps {
  placeholder: string;
  onLocationSelect: (address: string, coords: { lat: number; lng: number }) => void;
  className?: string;
  value?: string;
}

export default function LocationInput({ placeholder, onLocationSelect, className, value }: LocationInputProps) {
  const [query, setQuery] = useState(value || '');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchLocations = async (text: string) => {
    if (text.length < 3) {
      setSuggestions([]);
      return;
    }

    try {
      // Using Nominatim (OpenStreetMap) - Free Geocoding
      const response = await axios.get('https://nominatim.openstreetmap.org/search', {
        params: {
          q: text,
          format: 'json',
          addressdetails: 1,
          limit: 5,
          countrycodes: 'in', // Restricted to India
        },
        headers: {
          'Accept-Language': 'en',
        }
      });
      setSuggestions(response.data);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Geocoding error:', error);
    }
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await axios.get('https://nominatim.openstreetmap.org/reverse', {
          params: { lat: latitude, lon: longitude, format: 'json' }
        });
        const address = res.data.display_name;
        setQuery(address);
        onLocationSelect(address, { lat: latitude, lng: longitude });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    });
  };

  const handleSelect = (item: any) => {
    const address = item.display_name;
    const coords = {
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
    };
    setQuery(address);
    onLocationSelect(address, coords);
    setShowSuggestions(false);
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      <div className="relative flex items-center">
        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            searchLocations(e.target.value);
          }}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          className={`${className} pr-12`}
        />
        <button
          onClick={handleDetectLocation}
          className="absolute right-4 text-blue-600 hover:text-blue-700 transition-colors"
          title="Use my location"
          disabled={loading}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Navigation size={20} />
          )}
        </button>
      </div>
      
      {showSuggestions && suggestions.length > 0 && (
        <ul className="absolute z-[100] w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-xl max-h-60 overflow-y-auto">
          {suggestions.map((item, index) => (
            <li
              key={index}
              onClick={() => handleSelect(item)}
              className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-sm border-b border-gray-50 last:border-none"
            >
              <p className="font-medium text-gray-800 truncate">{item.display_name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
