# Weather & News Hub

A modern web application that displays current weather information and trending news in one place.

## Features

### Weather Section
- Search weather by city name
- Display current temperature, "feels like" temperature, and weather condition
- Show humidity, wind speed, pressure, and visibility
- Weather emoji indicators for different conditions
- Support for both Celsius and Fahrenheit (configurable)

### News Section
- Display trending news articles from around the world
- Filter by categories: General, Business, Entertainment, Health, Science, Sports, Technology
- Show article title, source, description, publication date
- Direct links to full articles
- Fallback image handling for missing article images

### Design Features
- Responsive design that works on desktop, tablet, and mobile
- Beautiful gradient backgrounds
- Smooth hover animations and transitions
- Loading states with pulsing animation
- Error handling with user-friendly messages
- Modern card-based layout

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Free API keys from:
  - [OpenWeatherMap API](https://openweathermap.org/api)
  - [NewsAPI](https://newsapi.org)

### API Setup Instructions

#### 1. OpenWeatherMap API
1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account
3. Navigate to API keys section in your account
4. Copy your API key
5. Open `config.js` and replace `YOUR_OPENWEATHERMAP_API_KEY` with your key

#### 2. NewsAPI
1. Go to [https://newsapi.org](https://newsapi.org)
2. Sign up for a free account
3. Go to your dashboard and copy your API key
4. Open `config.js` and replace `YOUR_NEWSAPI_KEY` with your key

### Installation

1. Clone or download the repository
2. Navigate to the project directory
3. Configure your API keys in `config.js`
4. Open `index.html` in your web browser

### File Structure

```
weather-news-app/
├── index.html          # Main HTML file with page structure
├── styles.css          # All styling and responsive design
├── app.js              # Main application logic
├── config.js           # API configuration and keys
└── README.md           # This file
```

## Configuration

Edit `config.js` to customize:

- **API Keys**: Add your OpenWeatherMap and NewsAPI keys
- **Default City**: Change the default city for weather on page load
- **Default Category**: Change the default news category on page load
- **Units**: Change from metric (Celsius) to imperial (Fahrenheit)
- **Country**: Change the default country for news

## How to Use

### Weather Search
1. Enter a city name in the location input field
2. Click "Search" or press Enter
3. Weather information for that city will be displayed

### News Filtering
1. Select a category from the dropdown menu
2. News articles for that category will be displayed automatically
3. Click "Read More" to view the full article on its source website

## API Response Limits

- **OpenWeatherMap**: Free tier allows unlimited requests
- **NewsAPI**: Free tier allows 100 requests per day

## Troubleshooting

### "API key not configured" warning
- Make sure you've added your API keys to `config.js`
- Replace the placeholder values with your actual keys

### "City not found" error
- Check the spelling of the city name
- Try with just the city name without the country code

### No news articles appearing
- Check if you've exceeded your NewsAPI daily limit (100 requests)
- Verify your NewsAPI key is correct
- Try refreshing the page

### Images not loading
- The app includes fallback SVG images for missing article images
- This is normal if the news source doesn't provide images

## Future Enhancements

Potential features for future versions:
- Temperature unit conversion toggle (Celsius ↔ Fahrenheit)
- Multi-city weather comparison
- Weather forecast (5-day, 7-day, or 14-day)
- Saved favorite cities
- Dark mode toggle
- Geolocation-based weather
- News search functionality
- News article reading time estimate
- Bookmark articles
- Social media sharing buttons
- Weather alerts and notifications

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari 12+, Chrome Android latest

## License

This project is open source and available for personal and educational use.

## Credits

- Weather data provided by [OpenWeatherMap](https://openweathermap.org)
- News data provided by [NewsAPI](https://newsapi.org)
- Icons and emojis for weather conditions
- Design inspired by modern web design trends
