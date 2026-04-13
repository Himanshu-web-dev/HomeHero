export function LocationMarker({ location, label }) {
  return (
    <div className="inline-block">
      <div className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
        📍 {label || `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}`}
      </div>
    </div>
  );
}
