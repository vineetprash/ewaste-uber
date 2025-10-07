'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Optimize map loading with loading component
const Map = dynamic(() => import('@/components/Map'), { 
  ssr: false,
  loading: () => (
    <div className="h-96 bg-gray-100 rounded-2xl flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
        <p className="text-gray-600 text-sm">Loading map...</p>
      </div>
    </div>
  )
});

const categories = ['Mobile', 'Laptop', 'TV', 'Monitor', 'Printer', 'Battery', 'Other'];

export default function UserPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selected, setSelected] = useState<string[]>([]);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [address, setAddress] = useState('');
  const [requests, setRequests] = useState<any[]>([]);
  const [userId] = useState(() => 'user_' + Math.random().toString(36).substring(2, 11));
  const [showMap, setShowMap] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchRequests = async () => {
    const res = await fetch(`/api/requests?userId=${userId}`);
    if (res.ok) setRequests(await res.json());
  };

  const getLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        pos => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setIsLoading(false);
        },
        (error) => {
          console.error('Location error:', error);
          setIsLoading(false);
          alert('Location access denied. Please use the map to select your location.');
          setShowMap(true);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      alert('Geolocation not supported. Please use the map to select your location.');
      setShowMap(true);
    }
  };

  const handleMapClick = (lat: number, lng: number) => {
    setLocation({ lat, lng });
    setShowMap(false);
  };

  const toggleCategory = (cat: string) => {
    setSelected(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]);
  };

  const submit = async () => {
    if (!name || !phone || !selected.length || !location) {
      alert('Fill all fields and enable location');
      return;
    }
    const res = await fetch('/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, userName: name, phone, categories: selected, location, address })
    });
    if (res.ok) {
      alert('Request submitted!');
      setName('');
      setPhone('');
      setSelected([]);
      setAddress('');
      fetchRequests();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 sm:grid sm:grid-cols-3">
      {/* Header */}
      <div className="bg-white shadow-sm border-b ">
        <div className="max-w-lg mx-auto px-4 py-6 sticky top-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 mx-auto text-center">
            E-Waste
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Collection</span>
          </h1>
          <p className="text-gray-600 text-center mt-2">Schedule your pickup today</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Contact Information */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
            Contact Details
          </h2>
          <div className="space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Your Full Name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="relative">
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Address (optional)"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
            Location
          </h2>
          <div className="space-y-3">
            <button
              onClick={getLocation}
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-xl font-semibold transition-all transform ${
                location 
                  ? 'bg-green-500 hover:bg-green-600 text-white' 
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98]'}`}
            >
              {isLoading ? '📍 Getting Location...' : location ? '✅ Location Captured' : '📍 Get My Location'}
            </button>
            
            <button
              onClick={() => setShowMap(true)}
              className="w-full py-3 px-4 rounded-xl font-semibold bg-gray-100 hover:bg-gray-200 text-gray-700 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              🗺️ Select on Map
            </button>
            
            {location && (
              <div className="text-sm text-gray-600 bg-green-50 p-3 rounded-lg">
                📍 Location: {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
              </div>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
            E-Waste Categories
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`py-3 px-4 rounded-xl border-2 font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
                  selected.includes(cat)
                    ? 'bg-green-500 border-green-500 text-white shadow-lg'
                    : 'border-gray-200 hover:border-green-400 text-gray-700 bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          {selected.length > 0 && (
            <div className="mt-4 text-sm text-green-700 bg-green-50 p-3 rounded-lg">
              ✅ Selected: {selected.join(', ')}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          onClick={submit}
          className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          🚀 Submit Request
        </button>

        {/* Requests History */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📋 Your Requests</h2>
          {requests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📭</div>
              <p>No requests yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {requests.map((req: any) => (
                <div key={req._id} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-semibold text-gray-900">{req.categories.join(', ')}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {new Date(req.createdAt).toLocaleDateString('en-US', { 
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                        })}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        req.status === 'accepted'
                          ? 'bg-green-100 text-green-800'
                          : req.status === 'completed'
                          ? 'bg-gray-100 text-gray-800'
                          : req.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {req.status === 'accepted' ? '✅ Accepted' : 
                       req.status === 'completed' ? '✔️ Completed' : 
                       req.status === 'rejected' ? '❌ Rejected' : '⏳ Pending'}
                    </span>
                  </div>
                  {req.eta && req.status === 'accepted' && (
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <p className="text-sm text-blue-700 font-medium">
                        🕒 ETA: {new Date(req.eta).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map Modal */}
      {showMap && (
        <div className="fixed inset-0 sm:sticky sm:inset-auto bg-black bg-opacity-50 sm:bg-transparent z-50 flex  items-center justify-center sm:items-start sm:justify-start p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-hidden sm:sticky sm:top-10">
            <div className="p-4 border-b">
              <h3 className="text-lg font-bold text-gray-900">📍 Select Your Location</h3>
              <p className="text-sm text-gray-600">Tap on the map to set your exact location</p>
            </div>
            <div className="h-96">
              <Map 
                requests={[]} 
                onMapClick={handleMapClick}
                selectedLocation={location}
                interactive={true}
              />
            </div>
            <div className="p-4 flex gap-3">
              <button
                onClick={() => setShowMap(false)}
                className="flex-1 py-2 px-4 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              {location && (
                <button
                  onClick={() => setShowMap(false)}
                  className="flex-1 py-2 px-4 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors"
                >
                  Confirm Location
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}