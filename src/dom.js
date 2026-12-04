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

function displayWeather(weather) {
  locationEl.textContent = weather.location;
  datetimeEl.textContent = `${weather.date} ${weather.time}`;
  tempEl.textContent = `${weather.temp}°F`;
  conditionsEl.textContent = weather.conditions;
  feelsLikeEl.textContent = `Feels like ${weather.feelsLike}°F`;

  humidityEl.textContent = `${weather.humidity} %`;
  pressureEl.textContent = `${weather.pressure} hPa`;
  uvIndexEl.textContent = weather.uvIndex;
  cloudCoverEl.textContent = `${weather.cloudCover} %`;
  windSpeedEl.textContent = `${weather.windSpeed} mph`;
  windDirEl.textContent = `${weather.windDir}°`;
  precipProbEl.textContent = `${weather.precipProb} %`;

  weatherSection.hidden = false;
}

function displayError(message) {
  errorMessage.textContent = message;
  weatherSection.hidden = true;
}

function clearError() {
  errorMessage.textContent = "";
}

export { displayWeather, displayError, clearError };
