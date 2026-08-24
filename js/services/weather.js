/**
 * LawnPulse - Weather Data Service
 * Provides high-resolution weather data from Open-Meteo REST API with fallback/override capabilities.
 */

export class WeatherService {
  constructor() {
    this.baseUrl = 'https://api.open-meteo.com/v1/forecast';
    this.geocodingUrl = 'https://geocoding-api.open-meteo.com/v1/search';
    this.cache = new Map();
  }

  /**
   * Search locations by city or place name
   */
  async searchLocation(query) {
    if (!query || query.trim().length < 2) return [];
    try {
      const res = await fetch(`${this.geocodingUrl}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
      if (!res.ok) throw new Error('Geocoding service error');
      const data = await res.json();
      return (data.results || []).map(item => ({
        name: item.name,
        admin: item.admin1 || item.admin2 || '',
        country: item.country || '',
        lat: item.latitude,
        lon: item.longitude,
        displayName: `${item.name}${item.admin1 ? ', ' + item.admin1 : ''}${item.country ? ', ' + item.country : ''}`
      }));
    } catch (err) {
      console.error('Error searching location:', err);
      return [];
    }
  }

  /**
   * Fetch weather forecast for latitude & longitude
   */
  async getWeather(lat, lon) {
    const cacheKey = `${lat.toFixed(2)},${lon.toFixed(2)}`;
    const cached = this.cache.get(cacheKey);
    if (cached && (Date.now() - cached.timestamp < 10 * 60 * 1000)) {
      return cached.data;
    }

    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'weather_code',
        'wind_speed_10m',
        'wind_direction_10m',
        'wind_gusts_10m'
      ].join(','),
      hourly: [
        'temperature_2m',
        'relative_humidity_2m',
        'precipitation_probability',
        'precipitation',
        'weather_code',
        'wind_speed_10m',
        'wind_gusts_10m',
        'soil_temperature_0cm',
        'soil_moisture_0_to_1cm'
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'precipitation_sum',
        'precipitation_probability_max',
        'wind_speed_10m_max',
        'wind_gusts_10m_max',
        'et0_fao_evapotranspiration'
      ].join(','),
      timezone: 'auto'
    });

    try {
      const res = await fetch(`${this.baseUrl}?${params.toString()}`);
      if (!res.ok) throw new Error('Weather API request failed');
      const rawData = await res.json();
      
      const processed = this.processWeatherData(rawData);
      this.cache.set(cacheKey, { timestamp: Date.now(), data: processed });
      return processed;
    } catch (err) {
      console.error('Error fetching weather:', err);
      throw err;
    }
  }

  processWeatherData(raw) {
    const current = raw.current;
    const hourly = raw.hourly;
    const daily = raw.daily;

    // Convert hourly arrays into clean hourly objects
    const hourlyList = [];
    if (hourly && hourly.time) {
      for (let i = 0; i < Math.min(hourly.time.length, 72); i++) {
        hourlyList.push({
          time: new Date(hourly.time[i]).getTime() / 1000,
          timeFormatted: new Date(hourly.time[i]).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          dateFormatted: new Date(hourly.time[i]).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }),
          temperature_2m: hourly.temperature_2m?.[i],
          relative_humidity_2m: hourly.relative_humidity_2m?.[i],
          precipitation_probability: hourly.precipitation_probability?.[i] || 0,
          precipitation: hourly.precipitation?.[i] || 0,
          weather_code: hourly.weather_code?.[i] || 0,
          wind_speed_10m: hourly.wind_speed_10m?.[i] || 0,
          wind_gusts_10m: hourly.wind_gusts_10m?.[i] || 0,
          soil_temperature_0cm: hourly.soil_temperature_0cm?.[i] || hourly.temperature_2m?.[i],
          soil_moisture_0_to_1cm: hourly.soil_moisture_0_to_1cm?.[i] || 0.2
        });
      }
    }

    // Convert daily arrays into clean daily objects
    const dailyList = [];
    if (daily && daily.time) {
      for (let i = 0; i < daily.time.length; i++) {
        dailyList.push({
          date: daily.time[i],
          dateFormatted: new Date(daily.time[i]).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }),
          weather_code: daily.weather_code?.[i] || 0,
          temperature_2m_max: daily.temperature_2m_max?.[i],
          temperature_2m_min: daily.temperature_2m_min?.[i],
          precipitation_sum: daily.precipitation_sum?.[i] || 0,
          precipitation_probability_max: daily.precipitation_probability_max?.[i] || 0,
          wind_speed_10m_max: daily.wind_speed_10m_max?.[i] || 0,
          wind_gusts_10m_max: daily.wind_gusts_10m_max?.[i] || 0,
          evapotranspiration: daily.et0_fao_evapotranspiration?.[i] || 0
        });
      }
    }

    return {
      current: {
        ...current,
        time: current.time ? new Date(current.time).getTime() / 1000 : Date.now() / 1000,
        weatherDescription: getWeatherDescription(current.weather_code)
      },
      hourly: hourlyList,
      daily: dailyList,
      timezone: raw.timezone
    };
  }
}

export function getWeatherDescription(code) {
  const map = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    71: 'Slight snow',
    73: 'Moderate snow',
    75: 'Heavy snow',
    80: 'Rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with hail'
  };
  return map[code] || 'Clear';
}
