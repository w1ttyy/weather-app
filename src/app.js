import { getWeather } from "./api.js";
import { processWeather } from "./weather.js";

async function testWeather() {
  try {
    const weather = await getWeather("Trnava");

    const processedWeather = processWeather(weather);
    console.log(weather);
    console.log(processedWeather);
  } catch (error) {
    console.log(error);
  }
}

testWeather();
