/**
 * LawnPulse - Hourly Timeline Component
 */

import { evaluateMowing, evaluateWatering, evaluateSeeding, evaluateRaking } from '../engine/lawnRules.js';

export function renderHourlyTimeline(container, weatherData, activeActivity = 'mow') {
  if (!weatherData || !weatherData.hourly) return;

  const hourly = weatherData.hourly.slice(0, 36); // Next 36 hours

  container.innerHTML = `
    <section class="timeline-section glass-card">
      <div class="timeline-header">
        <div>
          <h3 class="timeline-title">Hourly Forecast & Suitability</h3>
          <p class="timeline-subtitle">Scroll through the next 36 hours for optimal activity timing</p>
        </div>
        <div class="activity-selector-pills">
          <button class="pill-btn ${activeActivity === 'mow' ? 'active' : ''}" data-act="mow">✂️ Mowing</button>
          <button class="pill-btn ${activeActivity === 'water' ? 'active' : ''}" data-act="water">💧 Watering</button>
          <button class="pill-btn ${activeActivity === 'seed' ? 'active' : ''}" data-act="seed">🌱 Seeding</button>
          <button class="pill-btn ${activeActivity === 'rake' ? 'active' : ''}" data-act="rake">🍂 Raking</button>
        </div>
      </div>

      <div class="hourly-scroll-container">
        ${hourly.map(item => {
          // Evaluate mock hour state
          const mockCurrent = {
            temperature_2m: item.temperature_2m,
            precipitation: item.precipitation,
            relative_humidity_2m: item.relative_humidity_2m,
            wind_speed_10m: item.wind_speed_10m,
            time: item.time
          };

          let evalResult;
          if (activeActivity === 'water') evalResult = evaluateWatering(mockCurrent, hourly, weatherData.daily);
          else if (activeActivity === 'seed') evalResult = evaluateSeeding(mockCurrent, weatherData.daily);
          else if (activeActivity === 'rake') evalResult = evaluateRaking(mockCurrent, hourly);
          else evalResult = evaluateMowing(mockCurrent, hourly);

          const isRain = item.precipitation > 0 || item.precipitation_probability > 40;

          return `
            <div class="hourly-card status-${evalResult.status.code}">
              <span class="hour-time">${item.timeFormatted}</span>
              <span class="hour-date">${item.dateFormatted.split(',')[0]}</span>
              
              <div class="hour-icon-row">
                <span class="weather-emoji">${isRain ? '🌧️' : item.temperature_2m > 25 ? '☀️' : '🌤️'}</span>
              </div>

              <div class="hour-temp">${Math.round(item.temperature_2m)}°C</div>

              <div class="hour-metrics">
                <div class="metric-line ${item.precipitation > 0 ? 'rain-active' : ''}">
                  <span>💧 Rain:</span>
                  <strong>${item.precipitation_probability}% (${item.precipitation}mm)</strong>
                </div>
                <div class="metric-line">
                  <span>💨 Wind:</span>
                  <strong>${Math.round(item.wind_speed_10m)} km/h</strong>
                </div>
              </div>

              <div class="hour-score-bar-wrapper">
                <div class="hour-score-bar" style="width: ${evalResult.score}%; background: ${evalResult.status.color};"></div>
              </div>

              <span class="hour-score-text" style="color: ${evalResult.status.color}">
                Score: ${evalResult.score} (${evalResult.status.label})
              </span>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;

  // Filter button handlers
  container.querySelectorAll('.pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.act;
      renderHourlyTimeline(container, weatherData, act);
    });
  });
}
