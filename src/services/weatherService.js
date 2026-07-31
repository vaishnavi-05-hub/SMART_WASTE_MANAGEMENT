/**
 * Real-time Visakhapatnam Weather Service
 * Fetches live weather from Open-Meteo REST API centered on Visakhapatnam (17.6868, 83.2185).
 */

export async function fetchLiveVizagWeather() {
  try {
    const res = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=17.6868&longitude=83.2185&current_weather=true&hourly=temperature_2m,relativehumidity_2m,rain'
    );
    if (!res.ok) throw new Error('Weather network response failed');
    const data = await res.json();
    const curr = data.current_weather;
    const hourly = data.hourly;
    const latestHumidity = hourly?.relativehumidity_2m ? hourly.relativehumidity_2m[0] : 78;
    const latestRain = hourly?.rain ? hourly.rain[0] : 14.5;

    return {
      temp: curr?.temperature || 29.5,
      humidity: latestHumidity || 78,
      rainfall: latestRain || 14.5,
      windSpeed: curr?.windspeed || 16.2,
      weatherCode: curr?.weathercode || 3,
      condition: getWeatherConditionText(curr?.weathercode),
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      isLive: true
    };
  } catch (err) {
    console.warn('Falling back to simulated real-time Visakhapatnam weather:', err);
    return {
      temp: 30.2,
      humidity: 81,
      rainfall: 18.0,
      windSpeed: 15.4,
      condition: "Tropical Monsoon Shower",
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      isLive: false
    };
  }
}

function getWeatherConditionText(code) {
  if (code === 0) return "Clear Sky";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code >= 51 && code <= 67) return "Moderate Rain";
  if (code >= 80 && code <= 82) return "Heavy Monsoon Downpour";
  if (code >= 95) return "Thunderstorm Alert";
  return "Humid Maritime Breezes";
}
