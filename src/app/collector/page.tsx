'use client';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Optimize map loading with loading component
const CollectorMap = dynamic(() => import('@/components/CollectorMap'), { 
  ssr: false,
  loading: () => (
    <div className="h-full bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading collector map...</p>
      </div>
    </div>
  )
});

export default function CollectorPage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [collectorId] = useState('collector_' + Math.random().toString(36).substring(2, 11));
  const [selectedRequest, setSelectedRequest] = useState<any>(null);
  const [showStats, setShowStats] = useState(false);

  useEffect(() => {
    fetchRequests();
    const interval = setInterval(fetchRequests, 10000);
    return () => clearInterval(interval);
  }, []);

  const fetchRequests = async () => {
    const res = await fetch('/api/requests');
    if (res.ok) setRequests(await res.json());
  };

  const updateStatus = async (id: string, status: string) => {
    const eta = status === 'accepted' ? new Date(Date.now() + 30 * 60000) : null;
    const res = await fetch('/api/requests', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, collectorId, eta })
    });
    if (res.ok) {
      fetchRequests();
      setSelectedRequest(null);
    }
  };

  const pending = requests.filter((r: any) => r.status === 'pending');
  const accepted = requests.filter((r: any) => r.status === 'accepted');
  const completed = requests.filter((r: any) => r.status === 'completed');
  const rejected = requests.filter((r: any) => r.status === 'rejected');

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Modern Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-500 text-white rounded-full p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Collector Dashboard</h1>
                <p className="text-sm text-gray-600">Manage pickup requests</p>
              </div>
            </div>
            <button
              onClick={() => setShowStats(!showStats)}
              className="bg-blue-50 text-blue-600 px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
            >
              📊 Stats
            </button>
          </div>
        </div>
      </div>

      {/* Stats Panel */}
      {showStats && (
        <div className="bg-white border-b p-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{pending.length}</div>
              <div className="text-xs text-gray-600">Pending</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{accepted.length}</div>
              <div className="text-xs text-gray-600">Accepted</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600">{completed.length}</div>
              <div className="text-xs text-gray-600">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{rejected.length}</div>
              <div className="text-xs text-gray-600">Rejected</div>
            </div>
          </div>
        </div>
      )}

      {/* Map with anchored markers */}
      <div className="flex-1 relative">
        <CollectorMap 
          requests={requests} 
          onRequestSelect={setSelectedRequest}
          selectedRequest={selectedRequest}
        />

        {/* Floating Action Button for Active Collections */}
        {accepted.length > 0 && (
          <div className="absolute bottom-6 right-6 z-[1000]">
            <button className="bg-green-500 text-white rounded-full p-4 shadow-lg hover:bg-green-600 transition-all transform hover:scale-110">
              <div className="flex items-center justify-center">
                <span className="font-bold">{accepted.length}</span>
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Request Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[2000] flex items-end justify-center">
          <div className="bg-white rounded-t-3xl shadow-2xl w-full max-w-lg max-h-[80vh] overflow-hidden">
            <div className="p-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">Request Details</h3>
                <button
                  onClick={() => setSelectedRequest(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Request Info */}
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-gray-900">{selectedRequest.userName}</h4>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        selectedRequest.status === 'accepted'
                          ? 'bg-green-100 text-green-800'
                          : selectedRequest.status === 'completed'
                          ? 'bg-gray-100 text-gray-800'
                          : selectedRequest.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {selectedRequest.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {selectedRequest.phone}
                    </div>
                    
                    <div className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      {selectedRequest.categories.join(', ')}
                    </div>
                    
                    {selectedRequest.address && (
                      <div className="flex items-start text-gray-600">
                        <svg className="w-4 h-4 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {selectedRequest.address}
                      </div>
                    )}
                    
                    <div className="flex items-center text-gray-500 text-xs">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {new Date(selectedRequest.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* ETA Display */}
                {selectedRequest.eta && selectedRequest.status === 'accepted' && (
                  <div className="bg-blue-50 rounded-xl p-4">
                    <div className="flex items-center text-blue-700">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium">ETA: {new Date(selectedRequest.eta).toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4">
                  {selectedRequest.status === 'pending' && (
                    <>
                      <button
                        onClick={() => updateStatus(selectedRequest._id, 'accepted')}
                        className="flex-1 bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 active:scale-95 transition-all shadow-lg"
                      >
                        ✅ Accept
                      </button>
                      <button
                        onClick={() => updateStatus(selectedRequest._id, 'rejected')}
                        className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 active:scale-95 transition-all shadow-lg"
                      >
                        ❌ Reject
                      </button>
                    </>
                  )}
                  
                  {selectedRequest.status === 'accepted' && (
                    <button
                      onClick={() => updateStatus(selectedRequest._id, 'completed')}
                      className="w-full bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 active:scale-95 transition-all shadow-lg"
                    >
                      ✔️ Mark Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}