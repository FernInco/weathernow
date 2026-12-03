
# WeatherNow 🌤️

A responsive weather dashboard built using HTML, CSS, and Vanilla JavaScript. WeatherNow fetches real-time weather information and provides a 5-day forecast for cities around the world using the OpenWeather API.

## Features

- 🌍 Search weather by city name
- 🌡️ Display current temperature
- ☁️ Show weather conditions and icons
- 💧 Display humidity
- 💨 Display wind speed
- 🌡️ Show feels-like temperature
- 📅 Display a 5-day weather forecast
- 📱 Responsive design for desktop and mobile
- ⚠️ Error handling for invalid locations and API failures
- ⏳ Loading feedback during API requests

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- Vite
- OpenWeather API

## API Integration

WeatherNow uses two OpenWeather endpoints:

**Geocoding API**
Converts a city name into geographical coordinates.

**Current Weather API**
Retrieves current weather information using latitude and longitude.

**5 Day / 3 Hour Forecast API**
Provides forecast data that is grouped into daily entries for display.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/weathernow.git
```

### 2. Navigate to the project directory

```bash
cd weathernow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure your API key

Create a `.env` file in the project root:

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

Get an API key from [OpenWeather](https://openweathermap.org/api).

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
weathernow/
├── index.html
├── styles.css
├── main.js
├── .env
├── .gitignore
└── package.json
```

## Important Security Note

The API key is supplied through a Vite environment variable. Variables prefixed with `VITE_` are exposed in the browser bundle, so this approach is suitable for learning and development, not for keeping a production API key secret.

Never commit your `.env` file to GitHub.

## Future Improvements

- Display daily minimum and maximum temperatures
- Add weather-based dynamic backgrounds
- Add a current-location weather option
- Add recent search history
- Add temperature unit conversion (°C / °F)

## Acknowledgements

- [OpenWeather](https://openweathermap.org/) for weather data and API services
- [Vite](https://vite.dev/) for the development environment

---

**Built as a hands-on project to practise JavaScript, asynchronous API requests, DOM manipulation, and frontend development.**

