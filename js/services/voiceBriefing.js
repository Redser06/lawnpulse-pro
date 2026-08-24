/**
 * LawnPulse - Google Home & Voice Assistant Briefing Service
 * Formats agronomic yard data into voice briefings, SSML audio, and Google Home Actions / Home Assistant payloads.
 */

export class VoiceBriefingService {
  constructor() {
    this.synth = window.speechSynthesis || null;
    this.isSpeaking = false;
  }

  /**
   * Generate conversational briefing script
   */
  generateBriefingScript(weatherData, locationName = 'your garden') {
    const current = weatherData?.current || {};
    const daily = weatherData?.daily || [];
    const hourly = weatherData?.hourly || [];

    const temp = Math.round(current.temperature_2m || 20);
    const desc = current.weatherDescription || 'fair weather';
    const recentRain = hourly.slice(0, 24).reduce((acc, h) => acc + (h.precipitation || 0), 0);
    const rainTomorrow = daily[1]?.precipitation_sum || 0;
    const maxGust = Math.max(...hourly.map(h => h.wind_gusts_10m || 0), 0);

    let mowAdvice = "";
    if (recentRain > 4) {
      mowAdvice = `Lawn grass is currently damp from ${recentRain.toFixed(1)} millimetres of recent rain. Hold off on mowing until tomorrow afternoon when grass blades dry out.`;
    } else if (temp > 28) {
      mowAdvice = `With temperatures reaching ${temp} degrees, avoid mowing during midday heat to protect grass crowns from heat shock. Raise your mower deck to 7 centimetres.`;
    } else {
      mowAdvice = `Mowing conditions are optimal today between 4:00 PM and 7:00 PM when the lawn surface is dry and air temperature is comfortable.`;
    }

    let sprinklerAdvice = "";
    if (recentRain > 8 || rainTomorrow > 5) {
      sprinklerAdvice = `Automatic sprinklers should be skipped today as natural rainfall is sufficient.`;
    } else {
      sprinklerAdvice = `Run sprinklers for 25 minutes early tomorrow morning between 5:30 AM and 8:00 AM for maximum root penetration without evaporation.`;
    }

    let seasonalTip = "";
    const month = new Date().getMonth(); // 0 - 11
    if (month >= 7 && month <= 9) { // August - October (Late Summer / Autumn)
      seasonalTip = `Autumn is approaching! Prepare your lawn for core aeration and overseeding once steady autumn moisture returns.`;
    } else if (month >= 2 && month <= 4) { // Spring
      seasonalTip = `Spring growth is active. Apply a balanced lawn feed and keep mower blades sharp.`;
    } else {
      seasonalTip = `Keep garden pathways clear of fallen leaves and debris.`;
    }

    const fullSpeech = `Good day! Here is your LawnPulse garden briefing for ${locationName}. Currently it is ${temp} degrees Celsius with ${desc}. ${mowAdvice} ${sprinklerAdvice} Weekly tip: ${seasonalTip} Have a great day in the garden!`;

    const ssml = `<speak>
  <p><s>Good day! Here is your LawnPulse garden briefing for <emphasis level="moderate">${locationName}</emphasis>.</s></p>
  <p><s>Currently it is ${temp} degrees Celsius with ${desc}.</s></p>
  <p><s>${mowAdvice}</s></p>
  <p><s>${sprinklerAdvice}</s></p>
  <p><s><emphasis level="moderate">Weekly tip:</emphasis> ${seasonalTip}</s></p>
</speak>`;

    return {
      plainText: fullSpeech,
      ssml: ssml,
      summaryCards: [
        { title: 'Mowing Recommendation', text: mowAdvice, icon: '✂️' },
        { title: 'Irrigation & Sprinklers', text: sprinklerAdvice, icon: '💧' },
        { title: 'Seasonal Focus', text: seasonalTip, icon: '🌱' }
      ]
    };
  }

  /**
   * Speak briefing using Web Speech API
   */
  speakBriefing(scriptText, onStart, onEnd) {
    if (!this.synth) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    if (this.isSpeaking) {
      this.synth.cancel();
      this.isSpeaking = false;
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(scriptText);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    
    // Select natural English voice if available
    const voices = this.synth.getVoices();
    const naturalVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('Daniel')));
    if (naturalVoice) utterance.voice = naturalVoice;

    utterance.onstart = () => {
      this.isSpeaking = true;
      if (onStart) onStart();
    };

    utterance.onend = () => {
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };

    utterance.onerror = () => {
      this.isSpeaking = false;
      if (onEnd) onEnd();
    };

    this.synth.speak(utterance);
  }

  stopSpeaking() {
    if (this.synth && this.isSpeaking) {
      this.synth.cancel();
      this.isSpeaking = false;
    }
  }

  /**
   * Generate Google Assistant Routine & Home Assistant integration JSON
   */
  generateGoogleHomeConfig(weatherData, locationName) {
    const briefing = this.generateBriefingScript(weatherData, locationName);
    return {
      appName: 'LawnPulse Garden Advisor',
      version: '2.0.0',
      voiceTriggers: [
        'Hey Google, ask LawnPulse for my garden briefing',
        'Hey Google, when should I cut the grass?',
        'Hey Google, what should I do in my garden this week?'
      ],
      googleAssistantActionPayload: {
        intent: 'actions.intent.TEXT',
        fulfillment: {
          speech: briefing.plainText,
          ssml: briefing.ssml
        }
      },
      homeAssistantWebhookPayload: {
        event_type: 'lawnpulse_garden_update',
        data: {
          location: locationName,
          mowing_window: '16:00 - 19:00',
          sprinkler_action: 'SKIP_TODAY',
          briefing_text: briefing.plainText,
          timestamp: new Date().toISOString()
        }
      }
    };
  }
}
