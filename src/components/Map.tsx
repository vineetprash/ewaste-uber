
'use client';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useRef } from 'react';

// Fix for default markers in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const userIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [30, 48],
  iconAnchor: [15, 48],
  className: 'user-location-marker'
});

// Create custom icons for different request statuses
const pendingIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #f59e0b; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const acceptedIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #10b981; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const completedIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #6b7280; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

const rejectedIcon = L.divIcon({
  className: 'custom-div-icon',
  html: `<div style="background-color: #ef4444; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

function MapClickHandler({ onMapClick }: { onMapClick?: (lat: number, lng: number) => void }) {
  useMapEvents({
    click: (e) => {
      if (onMapClick) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

interface MapProps {
  requests: any[];
  onMapClick?: (lat: number, lng: number) => void;
  selectedLocation?: { lat: number; lng: number } | null;
  interactive?: boolean;
}

export default function Map({ requests, onMapClick, selectedLocation, interactive = false }: MapProps) {
  const center: [number, number] = selectedLocation ? [selectedLocation.lat, selectedLocation.lng] : [25.5941, 85.1376]; // Patna
  const mapRef = useRef<L.Map | null>(null);

  const getIcon = (status: string) => {
    switch (status) {
      case 'pending': return pendingIcon;
      case 'accepted': return acceptedIcon;
      case 'completed': return completedIcon;
      case 'rejected': return rejectedIcon;
      default: return defaultIcon;
    }
  };

  return (
    <MapContainer 
      center={center} 
      zoom={selectedLocation ? 16 : 13} 
      style={{ height: '100%', width: '100%' }}
      ref={mapRef}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      
      {interactive && <MapClickHandler onMapClick={onMapClick} />}
      
      {/* User's selected location */}
      {selectedLocation && (
        <Marker
          position={[selectedLocation.lat, selectedLocation.lng]}
          icon={userIcon}
        >
          <Popup>
            <div className="text-sm font-medium">
              📍 Your Location
            </div>
          </Popup>
        </Marker>
      )}
      
      {/* Request markers */}
      {requests.map((req: any) => (
        <Marker
          key={req._id}
          position={[req.location.lat, req.location.lng]}
          icon={getIcon(req.status)}
        >
          <Popup>
            <div className="text-sm min-w-[200px]">
              <div className="font-semibold text-gray-900 mb-1">{req.userName}</div>
              <div className="text-gray-700 mb-1">{req.categories.join(', ')}</div>
              <div className={`text-xs font-medium px-2 py-1 rounded ${
                req.status === 'accepted'
                  ? 'bg-green-100 text-green-800'
                  : req.status === 'completed'
                  ? 'bg-gray-100 text-gray-800'
                  : req.status === 'rejected'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {req.status.toUpperCase()}
              </div>
              {req.eta && req.status === 'accepted' && (
                <div className="text-xs text-gray-600 mt-2">
                  ETA: {new Date(req.eta).toLocaleString()}
                </div>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}