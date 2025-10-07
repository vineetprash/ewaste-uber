'use client';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Home() {
  const router = useRouter();
  const [currentStat, setCurrentStat] = useState(0);

  const stats = [
    { value: '50M+', label: 'Tons E-Waste Generated' },
    { value: '20%', label: 'Currently Recycled' },
    { value: '5 mins', label: 'Average Pickup Time' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % stats.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 pt-4 px-4">
        <div className="flex items-center justify-center">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <div className="text-2xl">♻️</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col justify-center px-4 -mt-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            E-Waste
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent"> Collection</span>
          </h1>
          <p className="text-gray-600 text-lg mb-6 px-2">
            Turn your electronic waste into environmental impact
          </p>
          
          {/* Animated Stats */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 max-w-lg mx-auto mb-8 shadow-lg">
            <div className="text-center transition-all duration-500 ease-in-out">
              <div className="text-3xl font-bold text-green-600 mb-1">
                {stats[currentStat].value}
              </div>
              <div className="text-sm text-gray-600">
                {stats[currentStat].label}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 max-w-sm mx-auto w-full lg:max-w-md">
          <button
            onClick={() => router.push('/user')}
            onMouseEnter={() => router.prefetch('/user')}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl active:scale-[0.98] transition-all transform flex items-center justify-center group"
          >
            <div className="flex items-center">
              <span className="text-2xl mr-3">📱</span>
              <div className="text-left">
                <div className="font-bold">Schedule Pickup</div>
                <div className="text-sm opacity-90">I have e-waste to dispose</div>
              </div>
            </div>
            <svg className="w-5 h-5 ml-auto transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={() => router.push('/collector')}
            onMouseEnter={() => router.prefetch('/collector')}
            className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 px-6 rounded-2xl text-lg font-semibold shadow-lg hover:shadow-xl active:scale-[0.98] transition-all transform flex items-center justify-center group"
          >
            <div className="flex items-center">
              <span className="text-2xl mr-3">🚛</span>
              <div className="text-left">
                <div className="font-bold">Collector Portal</div>
                <div className="text-sm opacity-90">Manage pickups & routes</div>
              </div>
            </div>
            <svg className="w-5 h-5 ml-auto transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Quick Info */}
        <div className="mt-8 flex justify-center space-x-6 text-center">
          <div className="flex flex-col items-center">
            <div className="bg-green-100 rounded-full p-2 mb-2">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-xs text-gray-600 font-medium">Free Pickup</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-blue-100 rounded-full p-2 mb-2">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xs text-gray-600 font-medium">Same Day</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="bg-purple-100 rounded-full p-2 mb-2">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xs text-gray-600 font-medium">Certified</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 pb-4 px-4">
        <div className="text-center">
          <p className="text-xs text-gray-500">
            Helping the environment, one device at a time 🌱
          </p>
        </div>
      </div>

      {/* Floating Elements for Visual Appeal */}
      <div className="absolute top-20 left-4 opacity-20">
        <div className="w-16 h-16 bg-green-300 rounded-full animate-pulse"></div>
      </div>
      <div className="absolute top-32 right-6 opacity-20">
        <div className="w-8 h-8 bg-blue-300 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
      </div>
      <div className="absolute bottom-32 left-8 opacity-20">
        <div className="w-12 h-12 bg-purple-300 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
      </div>
    </div>
  );
}