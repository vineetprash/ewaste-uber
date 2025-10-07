'use client';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create status-based icons with better visual hierarchy
const createStatusIcon = (status: string, isSelected: boolean = false) => {
  const colors = {
    pending: '#f59e0b',
    accepted: '#10b981',
    completed: '#6b7280',
    rejected: '#ef4444'
  };
  
  const size = isSelected ? 32 : 24;
  const shadow = isSelected ? '0 4px 12px rgba(0,0,0,0.4)' : '0 2px 8px rgba(0,0,0,0.3)';
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        background-color: ${colors[status as keyof typeof colors] || colors.pending};
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: ${shadow};
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: ${isSelected ? '14px' : '12px'};
        font-weight: bold;
        cursor: pointer;
        transition: all 0.2s ease;
      ">
        ${status === 'pending' ? '⏳' : 
          status === 'accepted' ? '✅' : 
          status === 'completed' ? '✔️' : '❌'}
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size/2, size/2],
  });
};

interface CollectorMapProps {
  requests: any[];
  onRequestSelect: (request: any) => void;
  selectedRequest?: any;
}

export default function CollectorMap({ requests, onRequestSelect, selectedRequest }: CollectorMapProps) {
  const center: [number, number] = [25.5941, 85.1376]; // Patna

  return (
    <div className="relative h-full w-full">
      <MapContainer 
        center={center} 
        zoom={13} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        />
        
        {/* Request markers with enhanced popups */}
        {requests.map((req: any) => (
          <Marker
            key={req._id}
            position={[req.location.lat, req.location.lng]}
            icon={createStatusIcon(req.status, selectedRequest?._id === req._id)}
            eventHandlers={{
              click: () => onRequestSelect(req),
            }}
          >
            <Popup>
              <div className="min-w-[250px] p-2">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{req.userName}</h3>
                    <p className="text-sm text-gray-600">{req.phone}</p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      req.status === 'accepted'
                        ? 'bg-green-100 text-green-800'
                        : req.status === 'completed'
                        ? 'bg-gray-100 text-gray-800'
                        : req.status === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {req.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center text-sm text-gray-700">
                    <span className="mr-2">🗑️</span>
                    {req.categories.join(', ')}
                  </div>
                  
                  {req.address && (
                    <div className="flex items-start text-sm text-gray-600">
                      <span className="mr-2 mt-0.5">📍</span>
                      <span className="flex-1">{req.address}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center text-xs text-gray-500">
                    <span className="mr-2">🕒</span>
                    {new Date(req.createdAt).toLocaleString()}
                  </div>
                </div>

                {/* ETA if accepted */}
                {req.eta && req.status === 'accepted' && (
                  <div className="bg-blue-50 rounded p-2 mb-3">
                    <div className="flex items-center text-blue-700 text-sm">
                      <span className="mr-2">⏰</span>
                      <span>ETA: {new Date(req.eta).toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestSelect(req);
                    }}
                    className="flex-1 bg-blue-500 text-white py-2 px-3 rounded text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-3 z-[1000]">
        <h4 className="font-semibold text-sm mb-2">Status Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <span>Pending</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>Accepted</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span>Rejected</span>
          </div>
        </div>
      </div>

      {/* Quick stats overlay */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3 z-[1000]">
        <div className="flex gap-4 text-sm">
          <div className="text-center">
            <div className="font-bold text-yellow-600">{requests.filter(r => r.status === 'pending').length}</div>
            <div className="text-xs text-gray-600">Pending</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-green-600">{requests.filter(r => r.status === 'accepted').length}</div>
            <div className="text-xs text-gray-600">Active</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-gray-600">{requests.filter(r => r.status === 'completed').length}</div>
            <div className="text-xs text-gray-600">Done</div>
          </div>
        </div>
      </div>
    </div>
  );
}