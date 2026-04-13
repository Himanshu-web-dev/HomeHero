import { useEffect, useState } from 'react';

export function MapView({ userLocation }) {
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // TODO: Initialize map (Google Maps, Leaflet, Mapbox, etc.)
    setMapLoaded(true);
  }, []);

  if (!mapLoaded) {
    return <div className="w-full h-full bg-gray-200 flex items-center justify-center">Loading map...</div>;
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <p className="text-2xl mb-4">🗺️</p>
        <p className="text-gray-700">Map Component - Integrate your preferred map library</p>
        {userLocation && (
          <p className="text-sm text-gray-600 mt-2">
            Location: {userLocation.lat.toFixed(4)}, {userLocation.lng.toFixed(4)}
          </p>
        )}
      </div>
    </div>
  );
}
