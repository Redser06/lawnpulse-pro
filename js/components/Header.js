/**
 * LawnPulse - Header, Navigation Tabs & Location Search Component
 */

export function renderHeader(container, {
  currentLocation,
  onSelectLocation,
  onToggleUnits,
  currentUnits,
  onOpenSettings,
  activeTab = 'weather',
  onSelectTab
}) {
  container.innerHTML = `
    <header class="app-header glass-card">
      <div class="header-top-row">
        <div class="brand-container">
          <div class="brand-logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="emerald-glow">
              <path d="M12 2a10 10 0 0 0-10 10c0 5.523 4.477 10 10 10s10-4.477 10-10A10 10 0 0 0 12 2z"/>
              <path d="M7 15c2-3 5-4 5-8 0 4 3 5 5 8"/>
              <path d="M12 15v4"/>
            </svg>
          </div>
          <div class="brand-titles">
            <h1 class="brand-name">LawnPulse <span class="badge-pro">PRO</span></h1>
            <p class="brand-subtitle">Smart Agronomic Weather & Garden Intelligence</p>
          </div>
        </div>

        <div class="header-controls">
          <div class="location-search-wrapper">
            <div class="search-input-group">
              <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
              </svg>
              <input type="text" id="locationSearchInput" class="search-input" placeholder="Search city (e.g. Dublin, Seattle)..." value="${currentLocation?.displayName || ''}">
              <button id="btnGeoLocation" class="btn-icon" title="Use My Location">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>
                </svg>
              </button>
            </div>
            <div id="searchResultsDropdown" class="search-dropdown hidden"></div>
          </div>

          <div class="header-actions">
            <button id="btnToggleUnits" class="btn-pill" title="Toggle °C/°F">
              ${currentUnits === 'metric' ? '°C | km/h' : '°F | mph'}
            </button>
            <button id="btnOpenAiSettings" class="btn-pill btn-ai-sparkle" title="AI Assistant Settings">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              AI Settings
            </button>
          </div>
        </div>
      </div>

      <!-- Navigation Tabs Bar -->
      <nav class="nav-tabs-bar">
        <button class="nav-tab ${activeTab === 'weather' ? 'active-tab' : ''}" data-tab="weather">
          🌦️ Weather Windows
        </button>
        <button class="nav-tab ${activeTab === 'doctor' ? 'active-tab' : ''}" data-tab="doctor">
          📸 Plant & Turf Doctor
        </button>
        <button class="nav-tab ${activeTab === 'seasonal' ? 'active-tab' : ''}" data-tab="seasonal">
          📅 Seasonal Calendar
        </button>
        <button class="nav-tab ${activeTab === 'voice' ? 'active-tab' : ''}" data-tab="voice">
          🎙️ Google Home Voice
        </button>
        <button class="nav-tab ${activeTab === 'guides' ? 'active-tab' : ''}" data-tab="guides">
          🚜 Tools & Guides
        </button>
      </nav>
    </header>
  `;

  // Attach search listeners
  const input = container.querySelector('#locationSearchInput');
  const dropdown = container.querySelector('#searchResultsDropdown');
  const geoBtn = container.querySelector('#btnGeoLocation');
  const unitsBtn = container.querySelector('#btnToggleUnits');
  const aiBtn = container.querySelector('#btnOpenAiSettings');

  let debounceTimer;

  input.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    const query = e.target.value.trim();
    if (query.length < 2) {
      dropdown.classList.add('hidden');
      return;
    }

    debounceTimer = setTimeout(async () => {
      dropdown.innerHTML = `<div class="dropdown-item spinner-item">Searching locations...</div>`;
      dropdown.classList.remove('hidden');
      const results = await onSelectLocation.search(query);
      if (!results || results.length === 0) {
        dropdown.innerHTML = `<div class="dropdown-item">No locations found</div>`;
        return;
      }
      dropdown.innerHTML = results.map((item, idx) => `
        <div class="dropdown-item" data-index="${idx}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          ${item.displayName}
        </div>
      `).join('');

      dropdown.querySelectorAll('.dropdown-item').forEach(el => {
        el.addEventListener('click', () => {
          const idx = parseInt(el.dataset.index);
          const sel = results[idx];
          input.value = sel.displayName;
          dropdown.classList.add('hidden');
          onSelectLocation.select(sel);
        });
      });
    }, 300);
  });

  document.addEventListener('click', (e) => {
    if (!container.contains(e.target)) {
      dropdown.classList.add('hidden');
    }
  });

  geoBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
      input.value = 'Locating...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onSelectLocation.select({
            name: 'Current Location',
            displayName: 'Current Location',
            lat: pos.coords.latitude,
            lon: pos.coords.longitude
          });
        },
        () => {
          alert('Location permission denied or unavailable.');
          input.value = currentLocation?.displayName || '';
        }
      );
    }
  });

  unitsBtn.addEventListener('click', onToggleUnits);
  aiBtn.addEventListener('click', onOpenSettings);

  // Tab Selection
  container.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const selected = tab.dataset.tab;
      onSelectTab(selected);
    });
  });
}
