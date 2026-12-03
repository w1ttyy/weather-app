const API_KEY = "V8XATYTKHUL2H7QTZGTN92APP";
const BASE_URL =
  "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

export async function getWeather(location) {
  const url = `${BASE_URL}${encodeURIComponent(location)}?unitGroup=us&key=${API_KEY}&contentType=json`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
