/**
 * ============================================
 * Map Service
 * ============================================
 * Business logic for maps and location
 */

const { calculateDistance } = require('../utils/helpers');

class MapService {
  calculateRoute(fromLat, fromLon, toLat, toLon) {
    const distance = calculateDistance(fromLat, fromLon, toLat, toLon);
    const estimatedTime = Math.round((distance / 30) * 60);
    const estimatedFare = Math.round(distance * 10 + 50);

    return {
      distance: distance.toFixed(2),
      estimatedTimeMinutes: estimatedTime,
      estimatedFare,
    };
  }

  calculateETA(lat1, lon1, lat2, lon2, speed = 30) {
    const distance = calculateDistance(lat1, lon1, lat2, lon2);
    const etaMinutes = Math.round((distance / speed) * 60);
    return etaMinutes;
  }

  isWithinRadius(workerLat, workerLon, serviceLat, serviceLon, radiusKm = 50) {
    const distance = calculateDistance(workerLat, workerLon, serviceLat, serviceLon);
    return distance <= radiusKm;
  }
}

module.exports = new MapService();
