const axios = require('axios');
const logger = require('../utils/logger');

/**
 * Google Maps Geocoding API Configuration
 * Converts address to latitude/longitude
 */

class MapsConfig {
  constructor() {
    this.apiKey = process.env.GOOGLE_MAPS_API_KEY;
    this.baseUrl = 'https://maps.googleapis.com/maps/api/geocode/json';
  }

  /**
   * Geocode address to coordinates
   * @param {string} address - Full address
   * @returns {Promise<{latitude: number, longitude: number}>}
   */
  async geocodeAddress(address) {
    try {
      if (!this.apiKey) {
        logger.warn('Google Maps API key not configured, skipping geocoding');
        return null;
      }

      const response = await axios.get(this.baseUrl, {
        params: {
          address: address,
          key: this.apiKey
        }
      });

      if (response.data.status === 'OK' && response.data.results.length > 0) {
        const location = response.data.results[0].geometry.location;
        
        logger.info('Address geocoded successfully', { 
          address, 
          coordinates: location 
        });

        return {
          latitude: location.lat,
          longitude: location.lng,
          formattedAddress: response.data.results[0].formatted_address
        };
      }

      logger.warn('Geocoding failed', { 
        address, 
        status: response.data.status 
      });
      return null;

    } catch (error) {
      logger.error('Geocoding API error', error, { address });
      return null;
    }
  }

  /**
   * Validate API key is configured
   */
  isConfigured() {
    return !!this.apiKey;
  }
}

module.exports = new MapsConfig();