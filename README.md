# LawnPulse PRO 🌿

> **Smart Agronomic Weather, Plant Doctor & Garden Intelligence Platform**

[![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-FFCA28?logo=firebase&logoColor=black)](https://lawnpulse-pro-a71.web.app)
[![Google Gemini Vision](https://img.shields.io/badge/Gemini%201.5%20%2F%202.0-Flash-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)
[![Open-Meteo API](https://img.shields.io/badge/Open--Meteo-High--Resolution%20Weather-10b981)](https://open-meteo.com/)

---

## 🚀 Overview

**LawnPulse PRO** is a science-backed agronomic yard care assistant that translates hyper-local weather data, soil physics, and plant biology into optimal, actionable lawn maintenance windows. 

It prevents common lawn care mistakes (such as mowing wet grass, scorching dormant turf during heatwaves, or aerating baked dry soil) and provides multimodal AI diagnosis, seasonal garden planning, and Google Home voice integration.

---

## 🌟 Key Features

### 1. 🌦️ Smart Weather Action Windows & Scoring
- **Mowing Conditions**: Evaluates wet surface clumping, recent rainfall, heat stress (>30°C), and optimal 12–24°C cutting windows.
- **Seeding / Overseeding**: Checks 10–22°C soil germination range and 3-day rainfall forecast (avoids heavy >20mm seed washout storms).
- **Sprinklers & Irrigation**: Evaluates evaporation loss & wind drift; automatically activates **SKIP SPRINKLERS** when natural rainfall (>8mm recent or >6mm forecast) is detected.
- **Leaf Raking & Debris**: Detects recent high wind events (gusts >35 km/h) that dislodge leaves, plus foliage dryness checks.
- **Fertilizer Application**: Checks temperature ranges and rain forecast to ensure fertilizer is washed into roots without storm runoff.

### 2. 📸 Plant & Turf Vision Doctor (Multimodal AI)
- Snap or upload photos of yellowed grass, weed patches, moss, or ornamental garden shrubs.
- Diagnoses issues like **Summer Heat Dormancy**, **Red Thread Disease**, **Rose Black Spot**, and **Moss Compaction**.
- Delivers a 3-step curated care & rescue plan with live weather correlation.

### 3. 📅 12-Month Seasonal Garden Calendar
- Month-by-month roadmap (Spring waking, Summer heat defense, Autumn core renovation, Winter dormancy).
- Dynamic **"This Week in Your Garden"** checklist with interactive task completion tracking.

### 4. 🎙️ Google Home Voice Assistant Integration
- Natural spoken briefings via Web Speech API and Google Assistant SSML.
- Supports voice triggers:
  - *"Hey Google, ask LawnPulse for my garden briefing"*
  - *"Hey Google, when should I cut the grass?"*
- Exportable JSON schema for Google Assistant Actions & Home Assistant automation webhooks.

### 5. 🚜 Agronomic Masterclass: Core Aeration & Renovation
- **The Heatwave Truth**: Why core aerating during or after summer heatwaves kills grass crowns, and how to use the 6-inch screwdriver soil moisture test.
- **The 70/30 Sand-Loam Formula**: The optimal topdressing recipe (70% washed silica sand + 30% organic compost) to permanently fix drainage and fill aeration core channels.
- **The 1/3 Mowing Rule**: Seasonal mower deck adjustments (Spring 4cm, Summer heat 7cm, Autumn 5cm).

---

## 🛠️ Tech Stack & Architecture

- **Frontend**: Vanilla JavaScript (ES Modules), HTML5, Modern CSS Glassmorphism Design System.
- **Weather API**: Open-Meteo REST API (Zero-key out-of-the-box global weather & geocoding).
- **Vision & Scenario Intelligence**: Google Gemini 1.5/2.0 Flash Multimodal API + Local Agronomic Diagnostic Fallback.
- **Deployment**: Firebase Hosting (`lawnpulse-pro-a71`).

---

## 💻 Running Locally

```bash
# Clone the repository
git clone https://github.com/Redser06/lawnpulse-pro.git
cd lawnpulse-pro

# Run local HTTP server
python3 -m http.server 8999
# Open http://localhost:8999 in your browser
```

---

## 📄 License
MIT License
