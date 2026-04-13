export function LiveTracking({ trackingData }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-4">📍 Live Tracking</h3>
      
      {trackingData ? (
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-4 border-b">
            <span className="text-gray-600">Worker Status:</span>
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              trackingData.status === 'arriving' ? 'bg-yellow-100 text-yellow-800' :
              trackingData.status === 'on-site' ? 'bg-green-100 text-green-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {trackingData.status}
            </span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Distance:</span>
            <span className="font-semibold">{trackingData.distance} km</span>
          </div>
          
          <div className="flex justify-between items-center">
            <span className="text-gray-600">ETA:</span>
            <span className="font-semibold">{trackingData.eta} mins</span>
          </div>
          
          <div className="w-full h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-600">Map Tracking Visualization</p>
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No tracking data available</p>
      )}
    </div>
  );
}
