/**
 * LawnPulse - Optimal Windows Activity Cards Component
 */

import {
  evaluateMowing,
  evaluateSeeding,
  evaluateWatering,
  evaluateRaking,
  evaluateFertilizing
} from '../engine/lawnRules.js';

export function renderOptimalWindows(container, weatherData, { onSelectActivity, activeActivity }) {
  if (!weatherData) return;

  const current = weatherData.current;
  const hourly = weatherData.hourly;
  const daily = weatherData.daily;

  const evaluations = [
    evaluateMowing(current, hourly),
    evaluateSeeding(current, daily),
    evaluateWatering(current, hourly, daily),
    evaluateRaking(current, hourly),
    evaluateFertilizing(current, daily)
  ];

  const icons = {
    mow: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="7" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/><path d="M12 11V5l4-2"/></svg>',
    seed: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 0-10 10c0 5.523 4.477 10 10 10s10-4.477 10-10A10 10 0 0 0 12 2z"/><path d="M7 15c2-3 5-4 5-8 0 4 3 5 5 8"/></svg>',
    water: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>',
    rake: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v14M8 16l4 4 4-4M4 12h16"/></svg>',
    fertilize: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>'
  };

  container.innerHTML = `
    <section class="windows-section">
      <div class="section-header">
        <div>
          <h2 class="section-title">Lawn Care Optimum Windows</h2>
          <p class="section-subtitle">Real-time agronomic condition scoring for today</p>
        </div>
      </div>

      <div class="cards-grid">
        ${evaluations.map(item => {
          const isActive = activeActivity === item.activity;
          return `
            <div class="activity-card ${isActive ? 'active-card' : ''} status-${item.status.code}" data-activity="${item.activity}">
              <div class="card-top">
                <div class="activity-badge-icon" style="color: ${item.status.color}">
                  ${icons[item.activity] || ''}
                </div>
                <div class="card-title-group">
                  <h3 class="activity-name">${item.title}</h3>
                  <span class="status-pill" style="background: ${item.status.color}22; color: ${item.status.color}; border: 1px solid ${item.status.color}55;">
                    ${item.status.label}
                  </span>
                </div>
                <div class="score-circle" style="border-color: ${item.status.color}">
                  <span class="score-val" style="color: ${item.status.color}">${item.score}</span>
                  <span class="score-max">/100</span>
                </div>
              </div>

              <div class="time-window-box">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span><strong>Window:</strong> ${item.optimalTimeSlot}</span>
              </div>

              <div class="card-reasons">
                ${item.warnings.map(w => `<p class="reason-item warning-text">⚠️ ${w}</p>`).join('')}
                ${item.reasons.map(r => `<p class="reason-item check-text">✓ ${r}</p>`).join('')}
              </div>

              <div class="card-footer">
                <button class="btn-card-action">View Hourly Forecast &rarr;</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </section>
  `;

  // Attach card click handlers
  container.querySelectorAll('.activity-card').forEach(card => {
    card.addEventListener('click', () => {
      const act = card.dataset.activity;
      onSelectActivity(act);
    });
  });
}
