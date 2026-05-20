/**
 * Weather & News Hub
 * Main application logic
 */

// DOM Elements
const weatherContainer = document.getElementById('weatherContainer');
const newsContainer = document.getElementById('newsContainer');
const locationInput = document.getElementById('locationInput');
const searchBtn = document.getElementById('searchBtn');
const categoryFilter = document.getElementById('categoryFilter');

// Application State
let currentCategory = 'general';
let lastSearchedLocation = null;

// ==================== WEATHER API FUNCTIONS ====================

/**
 * Fetch weather data for a specific city
 */
async function getWeatherData(city) {
    try {
        if (CONFIG.WEATHER_API.API_KEY === 'YOUR_OPENWEATHERMAP_API_KEY') {
            displayWeatherError('Weather API key not configured. Please add your OpenWeatherMap API key to config.js');
            return;
        }

        displayWeatherLoading();
        
        const url = new URL(CONFIG.WEATHER_API.BASE_URL);
        url.searchParams.append('q', city);
        url.searchParams.append('appid', CONFIG.WEATHER_API.API_KEY);
        url.searchParams.append('units', CONFIG.WEATHER_API.UNITS);

        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                displayWeatherError(`City "${city}" not found. Please try another city.`);
            } else if (response.status === 401) {
                displayWeatherError('Invalid Weather API key. Please check your configuration.');
            } else {
                displayWeatherError(`Weather API error: ${response.status}`);
            }
            return;
        }

        const data = await response.json();
        displayWeatherData(data);
        lastSearchedLocation = city;
        
    } catch (error) {
        console.error('Weather fetch error:', error);
        displayWeatherError(`Error fetching weather data: ${error.message}`);
    }
}

/**
 * Display weather data in the UI
 */
function displayWeatherData(data) {
    weatherContainer.innerHTML = '';

    const weatherCard = document.createElement('div');
    weatherCard.className = 'weather-card';

    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);
    const humidity = data.main.humidity;
    const windSpeed = data.wind.speed;
    const description = data.weather[0].main;
    const city = data.name;
    const country = data.sys.country;

    // Create the weather icon representation
    const iconEmoji = getWeatherEmoji(data.weather[0].main);

    weatherCard.innerHTML = `
        <div class="city-name">${city}, ${country}</div>
        <div style="font-size: 3rem; margin: 10px 0;">${iconEmoji}</div>
        <div class="temperature">${temp}°C</div>
        <div class="description">${description}</div>
        <div class="description" style="font-size: 0.95rem; opacity: 0.8;">Feels like ${feelsLike}°C</div>
        <div class="weather-details">
            <div class="detail-item">
                <div class="label">Humidity</div>
                <div class="value">${humidity}%</div>
            </div>
            <div class="detail-item">
                <div class="label">Wind Speed</div>
                <div class="value">${windSpeed.toFixed(1)} m/s</div>
            </div>
            <div class="detail-item">
                <div class="label">Pressure</div>
                <div class="value">${data.main.pressure} hPa</div>
            </div>
            <div class="detail-item">
                <div class="label">Visibility</div>
                <div class="value">${(data.visibility / 1000).toFixed(1)} km</div>
            </div>
        </div>
    `;

    weatherContainer.appendChild(weatherCard);
}

/**
 * Display weather loading state
 */
function displayWeatherLoading() {
    weatherContainer.innerHTML = `
        <div class="loading">
            <p>Loading weather data...</p>
        </div>
    `;
}

/**
 * Display weather error message
 */
function displayWeatherError(message) {
    weatherContainer.innerHTML = `
        <div class="error-message">
            ${message}
        </div>
    `;
}

/**
 * Get emoji representation for weather condition
 */
function getWeatherEmoji(condition) {
    const emojiMap = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Smoke': '💨',
        'Haze': '🌫️',
        'Dust': '🌪️',
        'Fog': '🌫️',
        'Sand': '🌪️',
        'Ash': '💨',
        'Squall': '🌪️',
        'Tornado': '🌪️'
    };
    
    return emojiMap[condition] || '🌤️';
}

// ==================== NEWS API FUNCTIONS ====================

/**
 * Fetch news articles based on category
 */
async function getNewsData(category = 'general') {
    try {
        if (CONFIG.NEWS_API.API_KEY === 'YOUR_NEWSAPI_KEY') {
            displayNewsError('News API key not configured. Please add your NewsAPI key to config.js');
            return;
        }

        displayNewsLoading();
        
        const url = new URL(CONFIG.NEWS_API.BASE_URL);
        url.searchParams.append('category', category);
        url.searchParams.append('country', CONFIG.NEWS_API.COUNTRY);
        url.searchParams.append('pageSize', CONFIG.NEWS_API.PAGE_SIZE);
        url.searchParams.append('apiKey', CONFIG.NEWS_API.API_KEY);

        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 401) {
                displayNewsError('Invalid News API key. Please check your configuration.');
            } else if (response.status === 429) {
                displayNewsError('News API rate limit exceeded. Please try again later.');
            } else {
                displayNewsError(`News API error: ${response.status}`);
            }
            return;
        }

        const data = await response.json();
        
        if (data.articles.length === 0) {
            displayNewsEmpty();
        } else {
            displayNewsData(data.articles);
        }
        
    } catch (error) {
        console.error('News fetch error:', error);
        displayNewsError(`Error fetching news data: ${error.message}`);
    }
}

/**
 * Display news articles in the UI
 */
function displayNewsData(articles) {
    newsContainer.innerHTML = '';

    articles.forEach(article => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';

        const publishedDate = new Date(article.publishedAt);
        const formattedDate = publishedDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        // Truncate description to avoid overflow
        const description = (article.description || 'No description available').substring(0, 120) + '...';

        newsCard.innerHTML = `
            ${article.urlToImage ? `<img src="${article.urlToImage}" alt="${article.title}" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22320%22 height=%22200%22%3E%3Crect fill=%22%23ecf0f1%22 width=%22320%22 height=%22200%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%237f8c8d%22 font-size=%2218%22%3ENo Image Available%3C/text%3E%3C/svg%3E'">` : '<div style="width: 100%; height: 200px; background-color: #ecf0f1; display: flex; align-items: center; justify-content: center; color: #7f8c8d;">No Image Available</div>'}
            <div class="news-card-content">
                <div class="news-card-source">${article.source.name}</div>
                <h3 class="news-card-title">${article.title}</h3>
                <p class="news-card-description">${description}</p>
                <div class="news-card-footer">
                    <span class="news-card-date">${formattedDate}</span>
                    <a href="${article.url}" target="_blank" rel="noopener noreferrer" class="news-card-link">Read More</a>
                </div>
            </div>
        `;

        newsContainer.appendChild(newsCard);
    });
}

/**
 * Display news loading state
 */
function displayNewsLoading() {
    newsContainer.innerHTML = `
        <div class="loading">
            <p>Loading trending news...</p>
        </div>
    `;
}

/**
 * Display news error message
 */
function displayNewsError(message) {
    newsContainer.innerHTML = `
        <div class="error-message">
            ${message}
        </div>
    `;
}

/**
 * Display empty news state
 */
function displayNewsEmpty() {
    newsContainer.innerHTML = `
        <div class="empty-state">
            <p>No news articles found for this category.</p>
        </div>
    `;
}

// ==================== EVENT LISTENERS ====================

/**
 * Handle weather search
 */
function handleWeatherSearch() {
    const city = locationInput.value.trim();
    
    if (!city) {
        displayWeatherError('Please enter a city name.');
        return;
    }
    
    getWeatherData(city);
    locationInput.value = '';
}

/**
 * Handle news category filter change
 */
function handleCategoryChange(event) {
    currentCategory = event.target.value;
    getNewsData(currentCategory);
}

// Attach event listeners
searchBtn.addEventListener('click', handleWeatherSearch);
locationInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        handleWeatherSearch();
    }
});
categoryFilter.addEventListener('change', handleCategoryChange);

// ==================== INITIALIZATION ====================

/**
 * Initialize the application
 */
function initializeApp() {
    console.log('Initializing Weather & News Hub...');
    
    // Validate API configuration
    validateAPIConfiguration();
    
    // Load initial data
    getWeatherData(CONFIG.DEFAULT_CITY);
    getNewsData(CONFIG.DEFAULT_CATEGORY);
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initializeApp);
