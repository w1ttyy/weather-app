import { getWeather } from "./api.js";
import { processWeather } from "./weather.js";
import {
  displayWeather,
  displayError,
  clearError,
  toggleUnit,
  showLoading,
  hideLoading,
} from "./dom.js";

const weatherForm = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");
const unitToggle = document.querySelector("#unit-toggle");

unitToggle.addEventListener("click", toggleUnit);

// Each search gets a number. If an older, slower response arrives after a
// newer search started, it is ignored instead of overwriting the newer result.
let latestRequestId = 0;

async function handleSearch(location) {
  const requestId = ++latestRequestId;
  showLoading();

  try {
    const weather = await getWeather(location);
    if (requestId !== latestRequestId) return;
    const processedWeather = processWeather(weather);

    clearError();
    displayWeather(processedWeather);
  } catch (error) {
    if (requestId !== latestRequestId) return;
    console.error(error);
    displayError("Location not found");
  } finally {
    if (requestId === latestRequestId) hideLoading();
  }
}

weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value.trim();
  if (!location) return;
  handleSearch(location);
  locationInput.value = "";
});
