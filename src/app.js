import { getWeather } from "./api.js";
import { processWeather } from "./weather.js";

const weatherForm = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");

async function handleSearch(location) {
  try {
    const weather = await getWeather(location);
    const processedWeather = processWeather(weather);
    console.log(processedWeather);
  } catch (error) {
    console.error(error);
  }
}

weatherForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = locationInput.value.trim();
  if (!location) return;
  handleSearch(location);
  locationInput.value = "";
});
