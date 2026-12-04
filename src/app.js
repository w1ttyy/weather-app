import { getWeather } from "./api.js";
import { processWeather } from "./weather.js";
import { displayWeather, displayError, clearError, toggleUnit } from "./dom.js";

const weatherForm = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");
const unitToggle = document.querySelector("#unit-toggle");

unitToggle.addEventListener("click", toggleUnit);

async function handleSearch(location) {
  try {
    const weather = await getWeather(location);
    const processedWeather = processWeather(weather);

    clearError();
    displayWeather(processedWeather);
  } catch (error) {
    console.error(error);
    displayError("Location not found");
  }
}

weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value.trim();
  if (!location) return;
  handleSearch(location);
  locationInput.value = "";
});
