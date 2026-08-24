/**
 * LawnPulse - Plant & Lawn Vision Doctor Component
 */

export function renderPlantDoctor(container, plantVisionService, weatherContext) {
  container.innerHTML = `
    <section class="plant-doctor-section glass-card">
      <div class="doctor-header">
        <div class="doctor-title-group">
          <div class="doctor-badge-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
              <circle cx="12" cy="13" r="4"/>
            </svg>
          </div>
          <div>
            <h2 class="section-title">Plant & Turf AI Doctor</h2>
            <p class="section-subtitle">Snap a picture of your lawn patches, weeds, or garden plants for instant diagnosis & curated care plans</p>
          </div>
        </div>
      </div>

      <div class="doctor-main-grid">
        <!-- Upload & Camera Box -->
        <div class="upload-container">
          <div id="dropZone" class="drop-zone">
            <div class="drop-zone-prompt">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="emerald-glow">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              <h4 style="margin: 10px 0 4px 0; font-size: 1.05rem;">Drag & drop photo here</h4>
              <p style="font-size: 0.8rem; color: var(--text-muted);">Supports JPG, PNG, WEBP from your phone or desktop</p>
              
              <div class="upload-btn-group">
                <label for="fileInput" class="btn-pill btn-ai-sparkle" style="cursor: pointer;">
                  📁 Browse Photo
                </label>
                <label for="cameraInput" class="btn-pill" style="cursor: pointer;">
                  📸 Open Camera
                </label>
              </div>

              <input type="file" id="fileInput" accept="image/*" class="hidden">
              <input type="file" id="cameraInput" accept="image/*" capture="environment" class="hidden">
            </div>

            <!-- Image Preview & Laser Scan Animation -->
            <div id="previewWrapper" class="preview-wrapper hidden">
              <img id="previewImage" class="preview-img" src="" alt="Uploaded specimen">
              <div id="scanLaser" class="scan-laser hidden"></div>
              <button id="btnRemoveImage" class="btn-icon btn-remove-preview" title="Remove photo">&times;</button>
            </div>
          </div>

          <!-- Sample Diagnostic Presets -->
          <div class="sample-presets">
            <span class="preset-label">Or test with diagnostic sample:</span>
            <div class="preset-buttons-row">
              <button class="preset-btn" data-preset="heat_dormancy">☀️ Yellow Heat-Stressed Lawn</button>
              <button class="preset-btn" data-preset="red_thread">🍄 Red Thread Fungal Disease</button>
              <button class="preset-btn" data-preset="moss">🌿 Shaded Moss Infestation</button>
              <button class="preset-btn" data-preset="rose_spot">🌹 Rose Black Spot Blight</button>
            </div>
          </div>
        </div>

        <!-- Diagnostic Results Container -->
        <div id="diagnosisResultsContainer" class="diagnosis-card">
          <div class="empty-state-doctor">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-muted); opacity: 0.5;">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
              <polyline points="14 2 14 8 20 8"/>
              <path d="M12 18v-6"/>
              <path d="M9 15h6"/>
            </svg>
            <h4 style="margin-top: 12px; font-size: 1.05rem;">Awaiting Photo Specimen</h4>
            <p style="font-size: 0.82rem; color: var(--text-muted); max-width: 320px; text-align: center; margin-top: 4px;">
              Upload or snap a photo of any yellowed grass, weed patch, garden shrub, or flower to receive an agronomic diagnosis.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;

  // Attach Event Listeners
  const fileInput = container.querySelector('#fileInput');
  const cameraInput = container.querySelector('#cameraInput');
  const dropZone = container.querySelector('#dropZone');
  const previewWrapper = container.querySelector('#previewWrapper');
  const previewImage = container.querySelector('#previewImage');
  const scanLaser = container.querySelector('#scanLaser');
  const btnRemove = container.querySelector('#btnRemoveImage');
  const dropPrompt = container.querySelector('.drop-zone-prompt');
  const resultsContainer = container.querySelector('#diagnosisResultsContainer');

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target.result;
      previewImage.src = base64;
      dropPrompt.classList.add('hidden');
      previewWrapper.classList.remove('hidden');
      scanLaser.classList.remove('hidden');

      resultsContainer.innerHTML = `
        <div class="doctor-analyzing-state">
          <div class="typing-dots" style="margin-bottom: 12px;"><span></span><span></span><span></span></div>
          <h4>Analyzing Plant & Turf Pathology...</h4>
          <p style="font-size: 0.8rem; color: var(--text-muted);">Correlating with live weather data & agronomic database</p>
        </div>
      `;

      try {
        const result = await plantVisionService.diagnoseImage(base64, weatherContext);
        scanLaser.classList.add('hidden');
        renderDiagnosisResult(resultsContainer, result);
      } catch (err) {
        scanLaser.classList.add('hidden');
        resultsContainer.innerHTML = `<div class="alert-banner alert-heat"><p>Failed to analyze image: ${err.message}</p></div>`;
      }
    };
    reader.readAsDataURL(file);
  };

  fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));
  cameraInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });

  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    if (e.dataTransfer.files?.[0]) handleFile(e.dataTransfer.files[0]);
  });

  btnRemove.addEventListener('click', (e) => {
    e.stopPropagation();
    previewWrapper.classList.add('hidden');
    dropPrompt.classList.remove('hidden');
    fileInput.value = '';
    cameraInput.value = '';
    resultsContainer.innerHTML = `
      <div class="empty-state-doctor">
        <h4>Awaiting Photo Specimen</h4>
        <p style="font-size: 0.82rem; color: var(--text-muted);">Upload or snap a photo of your garden to begin analysis.</p>
      </div>
    `;
  });

  // Sample Presets handler
  container.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const presetType = btn.dataset.preset;
      dropPrompt.classList.add('hidden');
      previewWrapper.classList.remove('hidden');
      scanLaser.classList.remove('hidden');

      // Sample mock image canvas preview
      previewImage.src = generateMockImage(presetType);

      resultsContainer.innerHTML = `
        <div class="doctor-analyzing-state">
          <div class="typing-dots" style="margin-bottom: 12px;"><span></span><span></span><span></span></div>
          <h4>Running Vision Diagnosis on ${btn.textContent}...</h4>
        </div>
      `;

      setTimeout(async () => {
        scanLaser.classList.add('hidden');
        const result = await plantVisionService.diagnoseImage(previewImage.src, weatherContext);
        renderDiagnosisResult(resultsContainer, result);
      }, 900);
    });
  });
}

function renderDiagnosisResult(container, res) {
  const isHealthy = res.healthScore >= 75;
  const statusColor = isHealthy ? '#10b981' : res.healthScore >= 50 ? '#f59e0b' : '#ef4444';

  container.innerHTML = `
    <div class="diagnosis-header">
      <div>
        <span class="status-pill" style="background: ${statusColor}22; color: ${statusColor}; border: 1px solid ${statusColor}55;">
          ${res.status || 'Diagnosis Complete'} • Urgency: ${res.urgency || 'Medium'}
        </span>
        <h3 class="diagnosis-subject" style="margin-top: 6px;">${res.subjectName}</h3>
      </div>
      <div class="score-circle" style="border-color: ${statusColor}; min-width: 52px; height: 52px;">
        <span class="score-val" style="color: ${statusColor}; font-size: 1.1rem;">${res.healthScore}</span>
        <span class="score-max">Health</span>
      </div>
    </div>

    <div class="diagnosis-box" style="border-left: 4px solid ${statusColor};">
      <h4 class="diagnosis-issue">🔍 Issue: ${res.identifiedIssue}</h4>
      <p class="diagnosis-details">${res.diagnosisDetails}</p>
    </div>

    ${res.weatherCorrelation ? `
      <div class="weather-correlation-box">
        <strong>🌦️ Weather Link:</strong> ${res.weatherCorrelation}
      </div>
    ` : ''}

    <div class="care-steps-section">
      <h4 class="care-steps-title">📋 Curated Action & Rescue Plan:</h4>
      <div class="care-steps-list">
        ${(res.curatedCareSteps || []).map((step, idx) => `
          <div class="care-step-item">
            <span class="step-num">${idx + 1}</span>
            <p class="step-text">${step}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function generateMockImage(presetType) {
  // Generate sample colored placeholder SVG
  let bg = '#1e293b';
  let emoji = '🌿';
  if (presetType === 'heat_dormancy') { bg = '#78350f'; emoji = '☀️🌾'; }
  else if (presetType === 'red_thread') { bg = '#881337'; emoji = '🍄🌱'; }
  else if (presetType === 'moss') { bg = '#064e3b'; emoji = '🌿🌲'; }
  else if (presetType === 'rose_spot') { bg = '#4c0519'; emoji = '🌹🍂'; }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="${bg}"/>
    <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-size="48">${emoji}</text>
    <text x="50%" y="70%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="bold">${presetType.toUpperCase()}</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}
