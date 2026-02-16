"use strict";

/* =========================
   SELECT DOM ELEMENTS
========================= */

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherCard = document.getElementById("weatherCard");
const messageBox = document.getElementById("messageBox");
const loadingSpinner = document.getElementById("loadingSpinner");

const cityName = document.getElementById("cityName");
const countryName = document.getElementById("countryName");
const tempValue = document.getElementById("tempValue");
const weatherDescription = document.getElementById("weatherDescription");
const weatherIcon = document.getElementById("weatherIcon");
const humidityValue = document.getElementById("humidityValue");
const windValue = document.getElementById("windValue");

/* =========================
   API CONFIGURATION
========================= */

const API_KEY = "your_real_key_here";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

/* =========================
   EVENT LISTENERS
========================= */

searchBtn.addEventListener("click", handleSearch);

cityInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        handleSearch();
    }
});

/* =========================
   HANDLE SEARCH
========================= */

function handleSearch() {
    const city = cityInput.value.trim();

    if (!city) {
        showMessage("Please enter a city name.", "error");
        return;
    }

    fetchWeather(city);
    cityInput.value = "";

}

/* =========================
   FETCH WEATHER DATA
========================= */

async function fetchWeather(city) {
    try {
        showLoading(true);
        hideMessage();
        weatherCard.classList.add("hidden");

        const response = await fetch(
            `${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`
        );

        const data = await response.json();

        if (!response.ok || data.cod !== 200) {
            throw new Error(data.message || "City not found.");
        }

        displayWeather(data);

        showLoading(false);
        weatherCard.classList.remove("hidden");

    } catch (error) {
        showLoading(false);
        showMessage("City not found. Please enter a valid location.", "error");
    }
}

/* =========================
   DISPLAY WEATHER DATA
========================= */

function displayWeather(data) {
    cityName.textContent = data.name;
    countryName.textContent = data.sys.country;

    tempValue.textContent = Math.round(data.main.temp);

    const description = data.weather[0].description;
    weatherDescription.textContent =
        description.charAt(0).toUpperCase() + description.slice(1);

    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    humidityValue.textContent = data.main.humidity + "%";
    windValue.textContent = data.wind.speed + " m/s";
}


/* =========================
   MESSAGE HANDLING
========================= */

function showMessage(text, type) {
    messageBox.textContent = text;
    messageBox.className = `message ${type}`;
    messageBox.classList.remove("hidden");
}

function hideMessage() {
    messageBox.classList.add("hidden");
}

/* =========================
   LOADING HANDLING
========================= */

function showLoading(isLoading) {
    if (isLoading) {
        loadingSpinner.classList.remove("hidden");
    } else {
        loadingSpinner.classList.add("hidden");
    }
}
