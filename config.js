/**
 * API Configuration
 * 
 * To use this application, you need to get free API keys from:
 * 
 * 1. OpenWeatherMap (for weather data)
 *    - Sign up at: https://openweathermap.org/api
 *    - Get your API key from the API keys section
 *    - Free tier provides weather data for current conditions
 * 
 * 2. NewsAPI (for trending news)
 *    - Sign up at: https://newsapi.org
 *    - Get your API key from your dashboard
 *    - Free tier provides up to 100 requests per day
 */

const CONFIG = {
    WEATHER_API: {
        BASE_URL: 'https://api.openweathermap.org/data/2.5/weather',
        API_KEY: 'YOUR_OPENWEATHERMAP_API_KEY', // Replace with your API key
        UNITS: 'metric' // Use metric units (Celsius, m/s, etc.)
    },
    
    NEWS_API: {
        BASE_URL: 'https://newsapi.org/v2/top-headlines',
        API_KEY: 'YOUR_NEWSAPI_KEY', // Replace with your API key
        COUNTRY: 'us', // Default country code
        PAGE_SIZE: 12
    },

    // Default city for initial load
    DEFAULT_CITY: 'New York',
    DEFAULT_CATEGORY: 'general'
};

// Verify API keys are configured
function validateAPIConfiguration() {
    const warnings = [];
    
    if (CONFIG.WEATHER_API.API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
        warnings.push('Weather API key not configured. Please add your OpenWeatherMap API key.');
    }
    
    if (CONFIG.NEWS_API.API_KEY === 'YOUR_NEWSAPI_KEY') {
        warnings.push('News API key not configured. Please add your NewsAPI key.');
    }
    
    if (warnings.length > 0) {
        console.warn('Configuration Warnings:');
        warnings.forEach(warning => console.warn('⚠️', warning));
    }
    
    return warnings.length === 0;
}
