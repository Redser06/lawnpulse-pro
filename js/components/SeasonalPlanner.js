/**
 * LawnPulse - Seasonal Garden Planner & Monthly Calendar Component
 */

import { getSeasonalTasks } from '../engine/seasonalRules.js';

export function renderSeasonalPlanner(container, weatherContext, selectedMonthIndex = new Date().getMonth()) {
  const { currentMonth, tasks, allMonths } = getSeasonalTasks(selectedMonthIndex, weatherContext);

  container.innerHTML = `
    <section class="seasonal-section glass-card">
      <div class="seasonal-header">
        <div class="seasonal-title-group">
          <div class="seasonal-badge-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div>
            <h2 class="section-title">Seasonal Yard & Garden Calendar</h2>
            <p class="section-subtitle">Month-by-month agronomic roadmap tailored to weather & turf lifecycle</p>
          </div>
        </div>

        <div class="season-pill-tag">
          ${currentMonth.season} Season • ${currentMonth.name}
        </div>
      </div>

      <!-- 12-Month Scrollable Grid -->
      <div class="months-bar-scroll">
        ${allMonths.map((m, idx) => {
          const isSelected = idx === selectedMonthIndex;
          const isCurrentRealMonth = idx === new Date().getMonth();
          return `
            <button class="month-btn ${isSelected ? 'active-month' : ''} ${isCurrentRealMonth ? 'current-real-month' : ''}" data-month="${idx}">
              <span class="m-short">${m.name.slice(0, 3)}</span>
              <span class="m-season-sub">${m.season.slice(0, 3)}</span>
              ${isCurrentRealMonth ? '<span class="now-dot"></span>' : ''}
            </button>
          `;
        }).join('')}
      </div>

      <!-- Selected Month Overview & Tasks -->
      <div class="month-focus-hero">
        <div class="focus-details">
          <span class="focus-badge">${currentMonth.name} Agronomy Spotlight</span>
          <h3 class="focus-title">${currentMonth.summary}</h3>
          <p class="focus-desc">${currentMonth.focus}</p>
        </div>
      </div>

      <!-- Tasks Checklist -->
      <div class="tasks-checklist-section">
        <div class="checklist-header">
          <h4 class="checklist-title">Actionable Garden Tasks for ${currentMonth.name}</h4>
          <span class="tasks-count">${tasks.length} priority items</span>
        </div>

        <div class="tasks-list-grid">
          ${tasks.map(t => {
            const isUrgent = t.priority === 'Urgent' || t.priority === 'High';
            return `
              <div class="task-card ${isUrgent ? 'urgent-task' : ''}">
                <div class="task-checkbox-col">
                  <input type="checkbox" id="${t.id}" class="task-checkbox" ${t.completed ? 'checked' : ''}>
                </div>
                <div class="task-body">
                  <div class="task-title-row">
                    <label for="${t.id}" class="task-label">${t.title}</label>
                    <span class="task-priority-tag priority-${t.priority.toLowerCase()}">${t.priority}</span>
                  </div>
                  <p class="task-desc">${t.desc}</p>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  // Attach Month switch listeners
  container.querySelectorAll('.month-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.month);
      renderSeasonalPlanner(container, weatherContext, idx);
    });
  });

  // Attach Checkbox handlers
  container.querySelectorAll('.task-checkbox').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const card = e.target.closest('.task-card');
      if (e.target.checked) card.classList.add('task-done');
      else card.classList.remove('task-done');
    });
  });
}
