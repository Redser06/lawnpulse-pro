/**
 * LawnPulse - Advanced Tools, Tricks & Agronomic Guides Component
 */

export function renderToolsAndGuides(container) {
  container.innerHTML = `
    <section class="guides-section glass-card">
      <div class="guides-header">
        <div class="guides-title-group">
          <div class="guides-badge-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
            </svg>
          </div>
          <div>
            <h2 class="section-title">Masterclass: Tools, Tricks & Core Aeration</h2>
            <p class="section-subtitle">Science-backed agronomic guides for lawn renovation, aeration, and topdressing</p>
          </div>
        </div>
      </div>

      <div class="guides-grid">
        <!-- Guide 1: Core Aeration & The Heatwave Truth -->
        <div class="guide-card guide-featured">
          <div class="guide-card-header">
            <span class="guide-tag tag-aeration">🚜 Core Aeration & Soil De-compaction</span>
            <span class="guide-read-time">5 min read</span>
          </div>
          
          <h3 class="guide-title">The Agronomic Truth: When to Core Aerate</h3>
          <p class="guide-intro">
            Should you aerate after a long dry heatwave? <strong>No — here is why timing and moisture make all the difference.</strong>
          </p>

          <div class="guide-alert-box alert-heat">
            <strong>⚠️ The Heatwave Warning:</strong> Never core aerate bone-dry, baked soil during or immediately following a summer drought. Punching holes in dry soil breaks aerator tines, fractures dry root crowns, and allows hot scorching air deep into the subsoil, rapidly killing grass root systems.
          </div>

          <div class="guide-steps-breakdown">
            <h4>The 4 Golden Rules of Core Aeration:</h4>
            <div class="guide-rule-item">
              <div class="rule-num">1</div>
              <div>
                <strong>The Screwdriver Moisture Test:</strong> Soil must be moist but not soggy. Push a standard 6-inch screwdriver into the turf; it should slide in smoothly without excessive force. Water deeply 24–48 hours prior if necessary.
              </div>
            </div>

            <div class="guide-rule-item">
              <div class="rule-num">2</div>
              <div>
                <strong>Hollow Tines vs Solid Spikes:</strong> Always use <em>hollow tines</em> that physically extract 5–8cm soil cores. Solid spikes simply push soil sideways, creating compaction around the hole.
              </div>
            </div>

            <div class="guide-rule-item">
              <div class="rule-num">3</div>
              <div>
                <strong>Optimal Season:</strong> Early to mid Autumn (September–October for cool-season turf) or mid Spring. Grass is actively growing and recovers rapidly.
              </div>
            </div>
          </div>
        </div>

        <!-- Guide 2: Topdressing Recipe -->
        <div class="guide-card">
          <div class="guide-card-header">
            <span class="guide-tag tag-topdressing">🌱 Topdressing & Leveling</span>
          </div>
          <h3 class="guide-title">The 70/30 Sand-Loam Formula</h3>
          <p class="guide-intro">
            How to dress your lawn after aerating to permanently improve drainage, smooth undulations, and feed root biology.
          </p>

          <div class="recipe-box">
            <div class="recipe-stat">
              <span class="stat-pct">70%</span>
              <span class="stat-lbl">Medium-Coarse Washed Silica Sand (Drainage & pore channels)</span>
            </div>
            <div class="recipe-stat">
              <span class="stat-pct">30%</span>
              <span class="stat-lbl">Screened Organic Loam / Sterilized Compost (Nutrients & moisture)</span>
            </div>
          </div>

          <ul class="guide-bullet-list">
            <li>Spread at a rate of <strong>2–3 kg per square meter</strong> immediately following aeration.</li>
            <li>Use a lawn leveling lute or stiff yard brush to sweep the mix directly into the open core holes.</li>
            <li>Overseed with fresh grass seed right after brushing so seeds drop into the sand-filled channels.</li>
          </ul>
        </div>

        <!-- Guide 3: Scarifying & Dethatching -->
        <div class="guide-card">
          <div class="guide-card-header">
            <span class="guide-tag tag-scarify">🌿 Scarifying & Thatch Control</span>
          </div>
          <h3 class="guide-title">Dethatching Depth & Spore Prevention</h3>
          <p class="guide-intro">
            Thatch over 1.5 cm thick acts as an impermeable sponge, starving roots of water and oxygen.
          </p>

          <ul class="guide-bullet-list">
            <li><strong>Spring:</strong> Light scarification with spring tines to clear moss.</li>
            <li><strong>Autumn:</strong> Deep scarification with steel blades penetrating 2–3 mm into the soil to slice lateral stolons and stimulate new shoots.</li>
            <li>Treat moss with iron sulphate 10 days before scarifying so you don't spread live spores.</li>
          </ul>
        </div>

        <!-- Guide 4: Mower Blade Heights -->
        <div class="guide-card">
          <div class="guide-card-header">
            <span class="guide-tag tag-mow">✂️ Mowing Dynamics</span>
          </div>
          <h3 class="guide-title">The One-Third Rule & Seasonal Heights</h3>
          <p class="guide-intro">
            Never remove more than 1/3 of the total grass blade length in a single cut to prevent physiological shock.
          </p>

          <div class="height-strip">
            <div class="height-item">
              <span class="height-season">Spring</span>
              <span class="height-val">3.5–4.5 cm</span>
            </div>
            <div class="height-item">
              <span class="height-season">Summer Heat</span>
              <span class="height-val">6.0–8.0 cm</span>
            </div>
            <div class="height-item">
              <span class="height-season">Autumn</span>
              <span class="height-val">4.5–5.5 cm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
