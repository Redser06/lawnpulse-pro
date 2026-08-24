/**
 * LawnPulse PRO - Master Application Entry Controller
 */

import { WeatherService } from './services/weather.js';
import { AIYardAdvisorService } from './services/aiAdvisor.js';
import { PlantVisionService } from './services/plantVision.js';
import { VoiceBriefingService } from './services/voiceBriefing.js';

import { renderHeader } from './components/Header.js';
import { renderWindAlerts } from './components/WindAlerts.js';
import { renderOptimalWindows } from './components/OptimalWindows.js';
import { renderHourlyTimeline } from './components/HourlyTimeline.js';
import { renderYardAssistantChat } from './components/YardAssistantChat.js';
import { renderPlantDoctor } from './components/PlantDoctor.js';
import { renderSeasonalPlanner } from './components/SeasonalPlanner.js';
import { renderVoiceAssistantCard } from './components/VoiceAssistantCard.js';
import { renderToolsAndGuides } from './components/ToolsAndGuides.js';

class LawnPulseApp {
  constructor() {
    this.weatherService = new WeatherService();
    this.aiAdvisor = new AIYardAdvisorService();
    this.plantVision = new PlantVisionService();
    this.voiceService = new VoiceBriefingService();

    // Default location: Dublin, Ireland
    this.currentLocation = {
      name: 'Dublin',
      displayName: 'Dublin, Ireland',
      lat: 53.3498,
      lon: -6.2603
    };

    this.units = 'metric'; // 'metric' (°C, km/h) or 'imperial' (°F, mph)
    this.activeActivity = 'mow';
    this.activeTab = 'weather'; // 'weather', 'doctor', 'seasonal', 'voice', 'guides'
    this.weatherData = null;

    this.init();
  }

  async init() {
    this.setupEventListeners();
    await this.loadWeather();
  }

  async loadWeather() {
    try {
      this.weatherData = await this.weatherService.getWeather(
        this.currentLocation.lat,
        this.currentLocation.lon
      );
      this.renderApp();
    } catch (err) {
      console.error('Failed to load weather data:', err);
      alert('Could not fetch weather data. Please check internet connection.');
    }
  }

  renderApp() {
    // 1. Header & Nav Tabs
    const headerContainer = document.getElementById('headerContainer');
    renderHeader(headerContainer, {
      currentLocation: this.currentLocation,
      currentUnits: this.units,
      activeTab: this.activeTab,
      onSelectTab: (tab) => {
        this.activeTab = tab;
        this.switchTab(tab);
      },
      onSelectLocation: {
        search: (q) => this.weatherService.searchLocation(q),
        select: (loc) => {
          this.currentLocation = loc;
          this.loadWeather();
        }
      },
      onToggleUnits: () => {
        this.units = this.units === 'metric' ? 'imperial' : 'metric';
        this.renderApp();
      },
      onOpenSettings: () => {
        document.getElementById('settingsModal').classList.remove('hidden');
        document.getElementById('inputGeminiKey').value = this.aiAdvisor.apiKey || '';
      }
    });

    // 2. Weather View Components
    this.renderHeroSnapshot();

    const alertsContainer = document.getElementById('alertsContainer');
    renderWindAlerts(alertsContainer, this.weatherData);

    const windowsContainer = document.getElementById('windowsContainer');
    renderOptimalWindows(windowsContainer, this.weatherData, {
      activeActivity: this.activeActivity,
      onSelectActivity: (act) => {
        this.activeActivity = act;
        const timelineContainer = document.getElementById('timelineContainer');
        renderHourlyTimeline(timelineContainer, this.weatherData, this.activeActivity);
      }
    });

    const timelineContainer = document.getElementById('timelineContainer');
    renderHourlyTimeline(timelineContainer, this.weatherData, this.activeActivity);

    const aiChatContainer = document.getElementById('aiChatContainer');
    renderYardAssistantChat(
      aiChatContainer,
      this.aiAdvisor,
      this.weatherData,
      this.currentLocation.displayName
    );

    // 3. Plant & Turf Doctor View
    const doctorContainer = document.getElementById('tabDoctorView');
    renderPlantDoctor(doctorContainer, this.plantVision, this.weatherData);

    // 4. Seasonal Calendar View
    const seasonalContainer = document.getElementById('tabSeasonalView');
    renderSeasonalPlanner(seasonalContainer, this.weatherData);

    // 5. Voice Assistant Card View
    const voiceContainer = document.getElementById('tabVoiceView');
    renderVoiceAssistantCard(voiceContainer, this.voiceService, this.weatherData, this.currentLocation.displayName);

    // 6. Tools & Guides View
    const guidesContainer = document.getElementById('tabGuidesView');
    renderToolsAndGuides(guidesContainer);

    this.switchTab(this.activeTab);
  }

  switchTab(tabName) {
    const tabs = {
      weather: document.getElementById('tabWeatherView'),
      doctor: document.getElementById('tabDoctorView'),
      seasonal: document.getElementById('tabSeasonalView'),
      voice: document.getElementById('tabVoiceView'),
      guides: document.getElementById('tabGuidesView')
    };

    Object.keys(tabs).forEach(k => {
      if (tabs[k]) {
        if (k === tabName) tabs[k].classList.remove('hidden');
        else tabs[k].classList.add('hidden');
      }
    });

    // Update active tab buttons in header
    document.querySelectorAll('.nav-tab').forEach(btn => {
      if (btn.dataset.tab === tabName) btn.classList.add('active-tab');
      else btn.classList.remove('active-tab');
    });
  }

  renderHeroSnapshot() {
    if (!this.weatherData) return;
    const current = this.weatherData.current;
    const hourly = this.weatherData.hourly || [];
    const daily = this.weatherData.daily || [];

    const temp = this.convertTemp(current.temperature_2m);
    const tempSymbol = this.units === 'metric' ? '°C' : '°F';

    document.getElementById('heroTemp').textContent = `${Math.round(temp)}${tempSymbol}`;
    document.getElementById('heroLocation').textContent = this.currentLocation.displayName;
    document.getElementById('heroWeatherDesc').textContent = current.weatherDescription || 'Clear Sky';

    // Soil Temp
    const soilTemp = hourly[0]?.soil_temperature_0cm || current.temperature_2m;
    document.getElementById('metricSoilTemp').textContent = `${Math.round(this.convertTemp(soilTemp))}${tempSymbol}`;

    // 24h Rain
    const recent24hRain = hourly.slice(0, 24).reduce((acc, h) => acc + (h.precipitation || 0), 0);
    document.getElementById('metricRain').textContent = `${recent24hRain.toFixed(1)} mm`;

    // Wind Gusts
    const maxGust = Math.max(...hourly.map(h => h.wind_gusts_10m || h.wind_speed_10m || 0), 0);
    const speedUnit = this.units === 'metric' ? 'km/h' : 'mph';
    const gustVal = this.units === 'metric' ? maxGust : maxGust * 0.621371;
    document.getElementById('metricGusts').textContent = `${Math.round(gustVal)} ${speedUnit}`;

    // Humidity
    document.getElementById('metricHumidity').textContent = `${current.relative_humidity_2m}%`;

    // Evapotranspiration
    const evap = daily[0]?.evapotranspiration || 2.5;
    document.getElementById('metricEvap').textContent = `${evap.toFixed(1)} mm/d`;
  }

  convertTemp(celsius) {
    if (this.units === 'imperial') {
      return (celsius * 9 / 5) + 32;
    }
    return celsius;
  }

  setupEventListeners() {
    const modal = document.getElementById('settingsModal');
    const btnClose = document.getElementById('btnCloseModal');
    const btnSave = document.getElementById('btnSaveModal');
    const inputKey = document.getElementById('inputGeminiKey');

    btnClose.addEventListener('click', () => modal.classList.add('hidden'));
    btnSave.addEventListener('click', () => {
      const key = inputKey.value.trim();
      this.aiAdvisor.setApiKey(key);
      this.plantVision.setApiKey(key);
      modal.classList.add('hidden');
      alert('AI Key Saved! Gemini Multimodal Vision and LLM features are active.');
    });
  }
}

// Instantiate application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new LawnPulseApp();
});
