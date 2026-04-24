import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useBookingStore } from '@/store/bookingStore';
import { useTrackingStore } from '@/store/trackingStore';
import { useEffect } from 'react';

// Icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import providerIconImg from 'lucide-react/dist/esm/icons/truck'; // Fallback icon

const providerIcon = L.divIcon({
  html: `<div class="bg-blue-600 p-2 rounded-full shadow-lg border-2 border-white text-white">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3m10 0h2l3-6V5h-7v12Z"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
  </div>`,
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
});

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function Map() {
  const { pickupCoords, dropCoords } = useBookingStore();
  const { providerLocation } = useTrackingStore();

  const center: [number, number] = providerLocation
    ? [providerLocation.lat, providerLocation.lng]
    : pickupCoords 
      ? [pickupCoords.lat, pickupCoords.lng] 
      : [28.6139, 77.2090]; // New Delhi

  return (
    <div className="w-full h-full relative overflow-hidden rounded-3xl shadow-inner border border-gray-100">
      <MapContainer 
        center={center} 
        zoom={13} 
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {pickupCoords && (
          <Marker position={[pickupCoords.lat, pickupCoords.lng]}>
          </Marker>
        )}
        
        {dropCoords && (
          <Marker position={[dropCoords.lat, dropCoords.lng]}>
          </Marker>
        )}

        {providerLocation && (
          <Marker 
            position={[providerLocation.lat, providerLocation.lng]} 
            icon={providerIcon}
          />
        )}

        {pickupCoords && dropCoords && (
          <Polyline 
            positions={[
              [pickupCoords.lat, pickupCoords.lng],
              [dropCoords.lat, dropCoords.lng]
            ]} 
            color="#2563eb"
            weight={4}
            opacity={0.7}
          />
        )}

        <ChangeView center={center} zoom={pickupCoords ? 14 : 10} />
      </MapContainer>
    </div>
  );
}
