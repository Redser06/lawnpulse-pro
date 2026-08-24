/**
 * LawnPulse - Google Home Voice Assistant Card & Smart Home Integration Component
 */

export function renderVoiceAssistantCard(container, voiceService, weatherData, locationName) {
  const briefing = voiceService.generateBriefingScript(weatherData, locationName);
  const homeConfig = voiceService.generateGoogleHomeConfig(weatherData, locationName);

  container.innerHTML = `
    <section class="voice-section glass-card">
      <div class="voice-header">
        <div class="voice-title-group">
          <div class="voice-badge-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
          </div>
          <div>
            <h2 class="section-title">Google Home Voice Assistant Briefing</h2>
            <p class="section-subtitle">Spoken daily & weekly yard briefing for your smart speaker & home automation</p>
          </div>
        </div>

        <div class="voice-actions">
          <button id="btnPlayVoice" class="btn-pill btn-ai-sparkle">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            <span id="playVoiceLabel">Listen to Briefing</span>
          </button>
          <button id="btnViewConfig" class="btn-pill">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            Google Home Setup
          </button>
        </div>
      </div>

      <!-- Spoken Audio Transcript Card -->
      <div class="voice-transcript-card">
        <div class="transcript-header">
          <span class="transcript-badge">🎙️ Spoken Briefing Transcript:</span>
          <div id="voiceWave" class="voice-wave hidden">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
        <p class="transcript-text" id="transcriptText">${briefing.plainText}</p>
      </div>

      <!-- Key Briefing Action Cards -->
      <div class="briefing-cards-grid">
        ${briefing.summaryCards.map(c => `
          <div class="briefing-mini-card">
            <div class="mini-card-icon">${c.icon}</div>
            <div class="mini-card-content">
              <h4 class="mini-card-title">${c.title}</h4>
              <p class="mini-card-text">${c.text}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Voice Triggers Bar -->
      <div class="voice-triggers-bar">
        <span class="triggers-label">Compatible Google Home Voice Commands:</span>
        <div class="triggers-pills">
          <span class="trigger-pill">"Hey Google, ask LawnPulse for my garden briefing"</span>
          <span class="trigger-pill">"Hey Google, when should I cut the grass?"</span>
          <span class="trigger-pill">"Hey Google, what garden tasks are due this week?"</span>
        </div>
      </div>
    </section>

    <!-- Google Home Setup Modal -->
    <div id="googleHomeModal" class="modal-overlay hidden">
      <div class="modal-content glass-card" style="max-width: 600px;">
        <div class="modal-header">
          <h3>Google Home & Home Assistant Integration</h3>
          <button id="btnCloseVoiceModal" class="btn-icon">&times;</button>
        </div>
        
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px;">
          Connect LawnPulse to your Google Assistant Routine or Home Assistant automation webhook.
        </p>

        <div class="code-box-wrapper" style="margin-bottom: 16px;">
          <label style="font-size: 0.78rem; font-weight: 700; color: var(--emerald-primary); display: block; margin-bottom: 6px;">JSON Payload Schema:</label>
          <pre class="json-code-block">${JSON.stringify(homeConfig, null, 2)}</pre>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <button id="btnCopyJson" class="btn-pill">📋 Copy JSON Schema</button>
          <button id="btnDoneVoiceModal" class="btn-pill btn-ai-sparkle">Done</button>
        </div>
      </div>
    </div>
  `;

  // Attach Voice Playback Listeners
  const btnPlay = container.querySelector('#btnPlayVoice');
  const playLabel = container.querySelector('#playVoiceLabel');
  const wave = container.querySelector('#voiceWave');
  const modal = container.querySelector('#googleHomeModal');
  const btnViewConfig = container.querySelector('#btnViewConfig');
  const btnCloseModal = container.querySelector('#btnCloseVoiceModal');
  const btnDoneModal = container.querySelector('#btnDoneVoiceModal');
  const btnCopy = container.querySelector('#btnCopyJson');

  btnPlay.addEventListener('click', () => {
    voiceService.speakBriefing(
      briefing.plainText,
      () => {
        playLabel.textContent = 'Speaking... (Click to Stop)';
        wave.classList.remove('hidden');
        btnPlay.classList.add('playing');
      },
      () => {
        playLabel.textContent = 'Listen to Briefing';
        wave.classList.add('hidden');
        btnPlay.classList.remove('playing');
      }
    );
  });

  btnViewConfig.addEventListener('click', () => modal.classList.remove('hidden'));
  btnCloseModal.addEventListener('click', () => modal.classList.add('hidden'));
  btnDoneModal.addEventListener('click', () => modal.classList.add('hidden'));

  btnCopy.addEventListener('click', () => {
    navigator.clipboard.writeText(JSON.stringify(homeConfig, null, 2));
    btnCopy.textContent = '✅ Copied!';
    setTimeout(() => { btnCopy.textContent = '📋 Copy JSON Schema'; }, 2000);
  });
}
