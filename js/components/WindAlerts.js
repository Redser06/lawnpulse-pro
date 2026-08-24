/**
 * LawnPulse - Wind & Weather Smart Alert Banners Component
 */

export function renderWindAlerts(container, weatherData) {
  const current = weatherData?.current || {};
  const hourly = weatherData?.hourly || [];
  const daily = weatherData?.daily || [];

  const maxGust = Math.max(...hourly.map(h => h.wind_gusts_10m || h.wind_speed_10m || 0), 0);
  const recent24hRain = hourly.slice(0, 24).reduce((acc, h) => acc + (h.precipitation || 0), 0);
  const temp = current.temperature_2m || 0;

  const alerts = [];

  // High Wind Leaf Alert
  if (maxGust >= 35) {
    alerts.push({
      type: 'wind',
      icon: '🍃',
      title: 'High Wind Leaf Event Detected',
      message: `Peak wind gusts reached ${maxGust.toFixed(0)} km/h recently. Tree leaves and twigs have likely dropped across your lawn. Excellent timing for leaf raking once leaves dry out!`
    });
  }

  // Rain Sprinkler Skip Alert
  if (recent24hRain >= 8) {
    alerts.push({
      type: 'rain',
      icon: '🌧️',
      title: 'Rain Skip Active - Turn Off Sprinklers',
      message: `Lawn received ${recent24hRain.toFixed(1)}mm natural precipitation in the past 24 hours. Hold off on automatic watering to conserve water and prevent soil fungal rot.`
    });
  }

  // Heat Stress Warning
  if (temp >= 30) {
    alerts.push({
      type: 'heat',
      icon: '☀️',
      title: 'Turf Heat Stress Warning',
      message: `Current air temperature is ${temp.toFixed(1)}°C. Avoid cutting grass today to prevent leaf crown scorching. Keep mower height at 7–8 cm when cutting resumes.`
    });
  }

  if (alerts.length === 0) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="alerts-banner-container">
      ${alerts.map(a => `
        <div class="alert-banner alert-${a.type}">
          <div class="alert-icon">${a.icon}</div>
          <div class="alert-content">
            <h4 class="alert-title">${a.title}</h4>
            <p class="alert-msg">${a.message}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}
