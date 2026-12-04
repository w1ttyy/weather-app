import { fahrenheitToCelsius, mphToKmh } from "./units.js";
import { degreesToCompass, formatDateTime } from "./format.js";

let currentUnit = "C";
let lastWeather = null;

const unitToggle = document.querySelector("#unit-toggle");
const searchButton = document.querySelector('#search-form button[type="submit"]');
const loadingEl = document.querySelector("#loading");

const weatherSection = document.querySelector("#weather");
const errorMessage = document.querySelector("#error-message");

const locationEl = document.querySelector("#location");
const datetimeEl = document.querySelector("#datetime");
const tempEl = document.querySelector("#temp");
const conditionsEl = document.querySelector("#conditions");
const feelsLikeEl = document.querySelector("#feels-like");

const humidityEl = document.querySelector("#humidity");
const pressureEl = document.querySelector("#pressure");
const uvIndexEl = document.querySelector("#uv-index");
const cloudCoverEl = document.querySelector("#cloud-cover");
const windSpeedEl = document.querySelector("#wind-speed");
const windDirEl = document.querySelector("#wind-dir");
const precipProbEl = document.querySelector("#precip-prob");

function formatTemp(f) {
  const value = currentUnit === "C" ? fahrenheitToCelsius(f) : f;
  return `${Math.round(value)}°${currentUnit}`;
}

function formatWind(mph) {
  if (currentUnit === "C") {
    return `${Math.round(mphToKmh(mph))} km/h`;
  }
  return `${Math.round(mph)} mph`;
}

function displayWeather(weather) {
  lastWeather = weather;

  // CSS picks the background from this attribute, e.g. body[data-weather="rain"]
  document.body.dataset.weather = weather.icon;

  locationEl.textContent = weather.location;
  datetimeEl.textContent = formatDateTime(weather.date, weather.time);
  tempEl.textContent = formatTemp(weather.temp);
  conditionsEl.textContent = weather.conditions;
  feelsLikeEl.textContent = `Feels like ${formatTemp(weather.feelsLike)}`;

  humidityEl.textContent = `${weather.humidity} %`;
  pressureEl.textContent = `${weather.pressure} hPa`;
  uvIndexEl.textContent = weather.uvIndex;
  cloudCoverEl.textContent = `${weather.cloudCover} %`;
  windSpeedEl.textContent = formatWind(weather.windSpeed);
  windDirEl.textContent = degreesToCompass(weather.windDir);
  precipProbEl.textContent = `${weather.precipProb} %`;

  weatherSection.hidden = false;
}

function displayError(message) {
  errorMessage.textContent = message;
  weatherSection.hidden = true;
  lastWeather = null;
  delete document.body.dataset.weather;
}

function clearError() {
  errorMessage.textContent = "";
}

function showLoading() {
  loadingEl.hidden = false;
  searchButton.disabled = true;
}

function hideLoading() {
  loadingEl.hidden = true;
  searchButton.disabled = false;
}

function toggleUnit() {
  currentUnit = currentUnit === "C" ? "F" : "C";
  unitToggle.textContent = currentUnit === "C" ? "°F" : "°C";

  if (lastWeather !== null) {
    displayWeather(lastWeather);
  }
}

export {
  displayWeather,
  displayError,
  clearError,
  toggleUnit,
  showLoading,
  hideLoading,
};
