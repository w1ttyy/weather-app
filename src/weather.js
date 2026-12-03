export function processWeather(data) {
  const current = data.currentConditions;

  const newData = {
    location: data.address,
    date: data.days[0].datetime,
    time: current.datetime,
    conditions: current.conditions,
    icon: current.icon,
    temp: current.temp,
    feelsLike: current.feelslike,
    humidity: current.humidity,
    pressure: current.pressure,
    uvIndex: current.uvindex,
    cloudCover: current.cloudcover,
    windSpeed: current.windspeed,
    windDir: current.winddir,
    precipProb: current.precipprob,
  };

  return newData;
}
