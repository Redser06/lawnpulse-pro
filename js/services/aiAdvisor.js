/**
 * LawnPulse - AI Yard Assistant Service
 * Context-aware intelligent advisory engine for scenario-based lawn care Q&A.
 */

export class AIYardAdvisorService {
  constructor() {
    this.apiKey = localStorage.getItem('lawn_pulse_gemini_key') || '';
  }

  setApiKey(key) {
    this.apiKey = key;
    localStorage.setItem('lawn_pulse_gemini_key', key);
  }

  /**
   * Analyze custom user scenario against live weather context
   */
  async askAdvisor(userQuery, weatherContext, locationName = 'Your Location') {
    const q = userQuery.toLowerCase();
    const current = weatherContext?.current || {};
    const daily = weatherContext?.daily || [];
    const hourly = weatherContext?.hourly || [];

    const temp = current.temperature_2m || 20;
    const precip = current.precipitation || 0;
    const wind = current.wind_speed_10m || 10;
    const recent24hRain = hourly.slice(0, 24).reduce((acc, h) => acc + (h.precipitation || 0), 0);
    const maxGust24h = Math.max(...hourly.map(h => h.wind_gusts_10m || h.wind_speed_10m || 0), 0);
    const forecastRain3Days = daily.slice(0, 3).reduce((acc, d) => acc + (d.precipitation_sum || 0), 0);

    // If Gemini API Key is provided, call Google Gemini 1.5/2.0 API
    if (this.apiKey) {
      try {
        return await this.callGeminiAPI(userQuery, weatherContext, locationName);
      } catch (err) {
        console.warn('Gemini API call failed, using intelligent local agronomy engine:', err);
      }
    }

    // Intelligent local scenario matching engine based on live agronomic context
    return this.generateSmartAgronomyResponse(q, {
      temp,
      precip,
      wind,
      recent24hRain,
      maxGust24h,
      forecastRain3Days,
      locationName,
      weatherDescription: current.weatherDescription || 'Clear'
    });
  }

  generateSmartAgronomyResponse(q, ctx) {
    // Scenario 1: Yellow / Heat Stressed / Dormant Grass
    if (q.includes('yellow') || q.includes('hot') || q.includes('dry') || q.includes('dormant') || q.includes('heat') || q.includes('brown')) {
      if (ctx.temp > 25 || ctx.recent24hRain < 2) {
        return {
          answer: `🌱 **Agronomy Recommendation for Yellowing / Heat-Stressed Grass in ${ctx.locationName}:**\n\n` +
            `**Do NOT cut your grass right now.** During hot weather (${ctx.temp.toFixed(1)}°C) and dry spells, grass enters a protective dormant phase and turns yellow/brown to survive.\n\n` +
            `• **Why hold off?** Mowing dormant or heat-stressed grass damages the root crowns, compacts heat-stressed soil, and exposes sensitive lower stems to scorch.\n` +
            `• **Action to take:**\n` +
            `  1. Raise mower blades to the highest setting (7–8 cm / 3 inches) for when you next cut after rain.\n` +
            `  2. Give your lawn a deep watering early in the morning (5:00 AM – 8:30 AM) to soak the root zone 10–15 cm deep.\n` +
            `  3. Wait until temperatures drop below 24°C and natural rain restores green growth before mowing again.`,
          confidence: 'High',
          category: 'Heat & Turf Health'
        };
      }
    }

    // Scenario 2: Seeding / Overseeding timing
    if (q.includes('seed') || q.includes('overseed') || q.includes('sow') || q.includes('germinat')) {
      const idealTemp = ctx.temp >= 10 && ctx.temp <= 22;
      return {
        answer: `🌱 **Lawn Seeding Outlook for ${ctx.locationName}:**\n\n` +
          (idealTemp
            ? `**Great Window!** Current temperature is ${ctx.temp.toFixed(1)}°C, which is within the ideal 10°C–22°C soil germination range.\n\n`
            : `**Current Temp (${ctx.temp.toFixed(1)}°C):** Cool-season grass seed germinates best between 10°C–22°C. ${ctx.temp > 25 ? 'High temperatures will rapidly dry out vulnerable seedlings.' : 'Cold ground will delay germination.'}\n\n`) +
          `• **Rain Forecast Check:** Next 3 days expected rain is **${ctx.forecastRain3Days.toFixed(1)} mm**.\n` +
          (ctx.forecastRain3Days > 20
            ? `⚠️ **Warning:** Heavy torrential rain forecast! Wait until storm passes so seeds aren't washed away into patches.`
            : `✅ Rain level is safe for seeding. Keep soil continuously moist with light daily sprinkling until shoots reach 5 cm.`),
        confidence: 'High',
        category: 'Seeding Guidance'
      };
    }

    // Scenario 3: Mowing wet or after rain
    if (q.includes('wet') || q.includes('rain') || q.includes('mow') || q.includes('cut')) {
      if (ctx.precip > 0.2 || ctx.recent24hRain > 5) {
        return {
          answer: `✂️ **Mowing Decision for ${ctx.locationName}:**\n\n` +
            `**Avoid mowing today.** Lawn has received ${ctx.recent24hRain.toFixed(1)}mm of rain recently.\n\n` +
            `• Wet grass tears cleanly instead of slicing, leaving ragged yellow tips vulnerable to leaf spot fungus.\n` +
            `• Heavy mower wheels will rut soggy soil.\n` +
            `• **Best Time:** Wait until the grass blades feel crisp and dry to the touch (typically tomorrow afternoon).`,
          confidence: 'High',
          category: 'Mowing Timing'
        };
      } else {
        return {
          answer: `✂️ **Mowing Decision for ${ctx.locationName}:**\n\n` +
            `**Conditions look favorable for mowing!**\n\n` +
            `• Current temp: **${ctx.temp.toFixed(1)}°C** | Weather: **${ctx.weatherDescription}**\n` +
            `• Grass surface is dry. For the healthiest cut, mow in late afternoon (4 PM – 7 PM) when direct solar radiation eases, and leave clippings on the lawn (mulching) to retain nitrogen!`,
          confidence: 'High',
          category: 'Mowing Timing'
        };
      }
    }

    // Scenario 4: Raking leaves & high winds
    if (q.includes('rake') || q.includes('leaf') || q.includes('leaves') || q.includes('wind')) {
      return {
        answer: `🍂 **Leaf Raking & Wind Advisory:**\n\n` +
          `• Peak wind gust in past 24h: **${ctx.maxGust24h.toFixed(0)} km/h**.\n` +
          (ctx.maxGust24h > 30
            ? `🌪️ **High Wind Event Detected!** Recent strong winds have likely dislodged significant leaf volume. Now is an ideal time to rake before leaves mat down turf and block sunlight.`
            : `🍃 Light wind conditions. Leaves are easily manageable. Ensure leaves are fully dry before raking so they don't stick to the lawn.`),
        confidence: 'High',
        category: 'Yard Clean-up'
      };
    }

    // Scenario 5: Sprinklers & Irrigation
    if (q.includes('water') || q.includes('sprinkler') || q.includes('irrigation') || q.includes('hose')) {
      if (ctx.recent24hRain > 8 || ctx.forecastRain3Days > 10) {
        return {
          answer: `💧 **Sprinkler Advisory for ${ctx.locationName}:**\n\n` +
            `**SKIP SPRINKLERS TODAY.** Mother Nature has supplied ${ctx.recent24hRain.toFixed(1)}mm of natural rain (or >10mm expected over next 3 days).\n\n` +
            `• Overwatering suffocates roots and encourages dollar spot fungal disease.\n` +
            `• Save water and turn off automatic timer cycles until dry spell returns.`,
          confidence: 'High',
          category: 'Irrigation'
        };
      } else {
        return {
          answer: `💧 **Sprinkler Advisory for ${ctx.locationName}:**\n\n` +
            `**Irrigation Recommended:**\n\n` +
            `• **Optimal Window:** Run sprinklers between **5:00 AM and 8:30 AM** tomorrow morning.\n` +
            `• **Why Early AM?** Cool morning air reduces evaporation by 30–40% compared to afternoon, and leaves dry quickly in morning sun to prevent fungus growth.`,
          confidence: 'High',
          category: 'Irrigation'
        };
      }
    }

    // General default fallback advisor response
    return {
      answer: `🌿 **Yard Intelligence Summary for ${ctx.locationName}:**\n\n` +
        `Current Conditions: **${ctx.temp.toFixed(1)}°C**, **${ctx.weatherDescription}**, Wind **${ctx.wind.toFixed(0)} km/h**.\n\n` +
        `• **Mowing:** ${ctx.temp > 28 ? 'Caution (Heat stress)' : ctx.precip > 0 ? 'Wait for grass to dry' : 'Good condition'}.\n` +
        `• **Watering:** Best early morning (5 AM–9 AM).\n` +
        `• **Seeding:** Soil moisture level is ${ctx.recent24hRain > 2 ? 'adequate' : 'low, supplement with watering'}.\n\n` +
        `*Feel free to ask a specific scenario question like "Should I cut grass during drought?", "When to rake leaves?", or "Is it too hot to seed?"*`,
      confidence: 'Medium',
      category: 'General Yard Care'
    };
  }

  /**
   * Optional Google Gemini API Call if user inputs their API key
   */
  async callGeminiAPI(userQuery, weatherContext, locationName) {
    const current = weatherContext?.current || {};
    const prompt = `You are LawnPulse AI, an expert master agronomist and turfgrass specialist.
Location: ${locationName}
Current Weather: ${current.temperature_2m}°C, ${current.weatherDescription}, Wind: ${current.wind_speed_10m} km/h, Humidity: ${current.relative_humidity_2m}%.

User Scenario Question: "${userQuery}"

Provide a concise, practical, bulleted agronomic recommendation (3 short paragraphs maximum). Give clear, actionable advice (Yes/No/Wait) and explain the underlying biological grass health reasoning.`;

    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (!res.ok) throw new Error('Gemini API Error');
    const data = await res.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
    return {
      answer: text,
      confidence: 'Gemini AI Powered',
      category: 'AI Analysis'
    };
  }
}
