// Map service for location and tracking features
import api from './api';

export const mapService = {
  // Get nearby services
  getNearbyServices: (lat, lng, radius = 10) =>
    api.get('/services/nearby', { params: { lat, lng, radius } }),

  // Track worker position
  trackWorker: (workerId) =>
    api.get(`/tracking/${workerId}`),

  // Update worker location
  updateWorkerLocation: (workerId, lat, lng) =>
    api.post(`/tracking/${workerId}/location`, { lat, lng }),

  // Get route between two points
  getRoute: (startLat, startLng, endLat, endLng) =>
    api.get('/routes', {
      params: { startLat, startLng, endLat, endLng },
    }),
};
