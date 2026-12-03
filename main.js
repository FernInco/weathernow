
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// DOM elements
const form = document.getElementById("searchForm");
const citySearch = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");

const city = document.getElementById("cityName");
const date = document.getElementById("date");
const icon = document.getElementById("weatherIcon");
const temp = document.getElementById("temperature");
const desc = document.getElementById("description");

const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const feelsLike = document.getElementById("feelsLike");

const forecastContainer = document.getElementById("forecastContainer");
const statusMessage = document.getElementById("statusMessage");

// Form submission
form.addEventListener("submit", async function (event) {
    event.preventDefault();
    await validateCity(citySearch);
});

// Validate city input
async function validateCity(input) {
    const cityName = input.value.trim();

    if (!cityName) {
        statusMessage.textContent = "Please enter a city name.";
        return;
    }

    if (!API_KEY) {
        statusMessage.textContent = "API key is missing. Check your .env file.";
        return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "Loading...";
    statusMessage.textContent = "Fetching weather information...";

    try {
        await getCoordinates(cityName);
        input.value = "";
        statusMessage.textContent = "Weather information updated successfully.";
    } catch (error) {
        statusMessage.textContent = error.message;
        console.error(error);
    } finally {
        searchButton.disabled = false;
        searchButton.textContent = "Search";
    }
}

// Generate geocoding URL
function getGeoURL(cityName) {
    return `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(cityName)}&limit=1&appid=${API_KEY}`;
}

// Get city coordinates
async function getCoordinates(cityName) {
    const url = getGeoURL(cityName);

    const response = await fetch(url);

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error("Invalid API key or key not activated.");
        }
        throw new Error("Location request failed.");
    }

    const data = await response.json();

    if (data.length === 0) {
        throw new Error("City not found. Try another city.");
    }

    const { lat, lon, name, country } = data[0];

    city.textContent = `${name}, ${country}`;

    await Promise.all([
        getWeather(lat, lon),
        getForecast(lat, lon)
    ]);
}

// Get current weather
async function getWeather(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load current weather.");
    }

    const data = await response.json();

    // Local date at the searched location
    const localTime = new Date((data.dt + data.timezone) * 1000);

    date.textContent = localTime.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });

    // Weather icon
    const iconCode = data.weather[0].icon;

    icon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    icon.alt = data.weather[0].description;
    icon.hidden = false;

    // Current weather information
    temp.textContent = `${Math.round(data.main.temp)}°C`;
    desc.textContent = data.weather[0].description;

    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
}

// Get 5-day forecast
async function getForecast(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load the forecast.");
    }

    const data = await response.json();
    const timezone = data.city.timezone;

    const dailyForecasts = {};

    // Group forecast entries by the city's local date
    data.list.forEach(item => {
        const localTime = new Date((item.dt + timezone) * 1000);
        const dateKey = localTime.toISOString().slice(0, 10);
        const hour = localTime.getUTCHours();

        if (
            !dailyForecasts[dateKey] ||
            Math.abs(hour - 12) <
            Math.abs(dailyForecasts[dateKey].hour - 12)
        ) {
            dailyForecasts[dateKey] = {
                item,
                hour
            };
        }
    });

    forecastContainer.innerHTML = "";

    Object.values(dailyForecasts).slice(0, 5).forEach(({ item }) => {
        const card = document.createElement("div");

        const localDate = new Date((item.dt + timezone) * 1000);

        const day = document.createElement("h3");
        day.textContent = localDate.toLocaleDateString("en-US", {
            weekday: "short",
            timeZone: "UTC"
        });

        const weatherIcon = document.createElement("img");
        weatherIcon.src =
            `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;
        weatherIcon.alt = item.weather[0].description;

        const temperature = document.createElement("p");
        temperature.textContent = `${Math.round(item.main.temp)}°C`;

        const description = document.createElement("p");
        description.textContent = item.weather[0].description;

        card.append(day, weatherIcon, temperature, description);
        forecastContainer.appendChild(card);
    });
}
