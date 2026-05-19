const mapsConfig = require('../config/maps');
const logger = require('../utils/logger');

/**
 * Geocoding Service
 * Handles address to coordinates conversion
 */

class GeocodingService {
  /**
   * Geocode address if provided
   * @returns {Promise<{latitude: number, longitude: number} | null>}
   */
  async geocodeIfProvided(address) {
    if (!address) {
      return null;
    }

    if (!mapsConfig.isConfigured()) {
      logger.warn('Maps API not configured, skipping geocoding');
      return null;
    }

    const result = await mapsConfig.geocodeAddress(address);
    
    if (!result) {
      logger.warn('Failed to geocode address', { address });
      return null;
    }

    return {
      latitude: result.latitude,
      longitude: result.longitude,
      formattedAddress: result.formattedAddress
    };
  }
}

module.exports = new GeocodingService();