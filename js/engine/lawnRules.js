/**
 * LawnPulse - Agronomic Weather Scoring Engine
 * Evaluates weather conditions (temperature, moisture, wind, precipitation history)
 * against lawn care best practices.
 */

export const LAWN_ACTIVITIES = {
  MOW: 'mow',
  SEED: 'seed',
  WATER: 'water',
  RAKE: 'rake',
  FERTILIZE: 'fertilize'
};

/**
 * Score Mowing conditions (0 - 100)
 */
export function evaluateMowing(current, hourly24h = []) {
  let score = 100;
  const reasons = [];
  const warnings = [];

  const temp = current.temperature_2m;
  const precip = current.precipitation || 0;
  const humidity = current.relative_humidity_2m;
  const windSpeed = current.wind_speed_10m;

  // 1. Precipitation & Wet Surface Check (The Golden Rule)
  if (precip > 0.5) {
    score -= 60;
    warnings.push("Currently raining. Wet grass clumps, tears, and spreads fungal disease.");
  } else if (humidity > 90) {
    score -= 25;
    reasons.push("High humidity means heavy morning dew; grass blades may be wet.");
  } else {
    reasons.push("Grass surface is dry for a clean cut.");
  }

  // Check recent 6h precipitation
  const recentRain = hourly24h.slice(0, 6).reduce((acc, h) => acc + (h.precipitation || 0), 0);
  if (recentRain > 3) {
    score -= 35;
    warnings.push(`Recent rainfall (${recentRain.toFixed(1)}mm in last 6h) leaves soil soggy.`);
  }

  // 2. Temperature & Heat Stress
  if (temp > 30) {
    score -= 40;
    warnings.push("Extreme heat (>30°C). Mowing now causes severe turf heat shock.");
  } else if (temp > 26) {
    score -= 15;
    reasons.push("Warm conditions: Set mower height higher (6–8cm) to protect roots.");
  } else if (temp < 5) {
    score -= 40;
    warnings.push("Cold temperature (<5°C). Grass is dormant; mowing can damage blades.");
  } else if (temp >= 12 && temp <= 24) {
    reasons.push("Ideal growth temperature (12–24°C).");
  }

  // 3. Wind
  if (windSpeed > 30) {
    score -= 15;
    reasons.push("High winds (>30 km/h) make clipping collection difficult.");
  }

  // Time of day consideration
  const hour = new Date(current.time * 1000).getHours();
  if (hour >= 12 && hour <= 15 && temp > 24) {
    score -= 10;
    reasons.push("Midday heat: Better to mow in late afternoon (4 PM - 7 PM).");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return {
    activity: LAWN_ACTIVITIES.MOW,
    title: 'Mow the Lawn',
    score,
    status: getStatusBadge(score),
    reasons,
    warnings,
    optimalTimeSlot: '4:00 PM - 7:00 PM (Dry surface, cooler air)'
  };
}

/**
 * Score Lawn Seeding / Overseeding (0 - 100)
 */
export function evaluateSeeding(current, daily7d = []) {
  let score = 100;
  const reasons = [];
  const warnings = [];

  const temp = current.temperature_2m;

  // Temperature germination sweet spot (10°C - 22°C soil/air temp)
  if (temp >= 12 && temp <= 22) {
    reasons.push("Optimal seed germination temperature range (12–22°C).");
  } else if (temp < 8) {
    score -= 50;
    warnings.push("Cold air/soil (<8°C). Grass seed will lie dormant or rot.");
  } else if (temp > 28) {
    score -= 45;
    warnings.push("High heat (>28°C) will dry out vulnerable germinating seeds.");
  } else {
    score -= 15;
    reasons.push("Acceptable temperature, but keep soil continuously moist.");
  }

  // Check 3-day rainfall forecast
  const next3DaysPrecip = daily7d.slice(0, 3).reduce((acc, d) => acc + (d.precipitation_sum || 0), 0);
  const maxSingleDayPrecip = Math.max(...daily7d.slice(0, 3).map(d => d.precipitation_sum || 0));

  if (maxSingleDayPrecip > 20) {
    score -= 50;
    warnings.push(`Heavy rain forecast (${maxSingleDayPrecip.toFixed(1)}mm) will wash away grass seed!`);
  } else if (next3DaysPrecip >= 5 && next3DaysPrecip <= 18) {
    score += 10;
    reasons.push(`Gentle upcoming rain (${next3DaysPrecip.toFixed(1)}mm over 3 days) supports seed hydration.`);
  } else if (next3DaysPrecip < 2) {
    reasons.push("Dry forecast ahead: Manual light watering 2x daily will be required.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return {
    activity: LAWN_ACTIVITIES.SEED,
    title: 'Sprinkle Lawn Seed',
    score,
    status: getStatusBadge(score),
    reasons,
    warnings,
    optimalTimeSlot: 'Early Morning (Soil holds moisture well)'
  };
}

/**
 * Score Sprinklers / Irrigation (0 - 100)
 */
export function evaluateWatering(current, hourly24h = [], daily7d = []) {
  let score = 100;
  const reasons = [];
  const warnings = [];

  const hour = new Date(current.time * 1000).getHours();
  const windSpeed = current.wind_speed_10m;
  const recent24hRain = hourly24h.slice(0, 24).reduce((acc, h) => acc + (h.precipitation || 0), 0);
  const forecastRain24h = daily7d[0]?.precipitation_sum || 0;

  // 1. Skip Sprinklers if it rained or will rain
  if (recent24hRain > 8) {
    score = 10;
    warnings.push(`SKIP SPRINKLERS: Lawn received ${recent24hRain.toFixed(1)}mm rain in past 24h.`);
  } else if (forecastRain24h > 6) {
    score = 20;
    warnings.push(`SKIP SPRINKLERS: Rain forecast today (${forecastRain24h.toFixed(1)}mm). Save water!`);
  } else {
    reasons.push("No significant natural rainfall detected. Irrigation recommended.");
  }

  // 2. Wind Drift Check
  if (windSpeed > 18) {
    score -= 35;
    warnings.push(`High wind (${windSpeed} km/h) causes severe sprinkler water drift and uneven coverage.`);
  } else if (windSpeed < 10) {
    reasons.push("Calm winds ensure target watering efficiency.");
  }

  // 3. Time of Day Efficiency (5 AM - 9 AM optimal, 6 PM - 9 PM fair, 11 AM - 3 PM avoid)
  if ((hour >= 5 && hour <= 9)) {
    score += 10;
    reasons.push("Optimal timing: Early morning watering minimizes evaporation and prevents fungus.");
  } else if (hour >= 11 && hour <= 16) {
    score -= 40;
    warnings.push("Midday watering loses up to 40% of water to heat evaporation and can scorch leaves.");
  } else if (hour >= 19 || hour <= 4) {
    score -= 15;
    reasons.push("Night watering leaves grass wet overnight, increasing fungal risk.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return {
    activity: LAWN_ACTIVITIES.WATER,
    title: 'Activate Sprinklers',
    score,
    status: getStatusBadge(score),
    reasons,
    warnings,
    optimalTimeSlot: '5:00 AM - 8:30 AM (Lowest evaporation & wind)'
  };
}

/**
 * Score Leaf Raking & Debris Clearing (0 - 100)
 */
export function evaluateRaking(current, hourly24h = []) {
  let score = 100;
  const reasons = [];
  const warnings = [];

  const precip = current.precipitation || 0;
  const humidity = current.relative_humidity_2m;
  
  // Find max wind gusts in past 24h
  const maxGust = Math.max(...hourly24h.map(h => h.wind_gusts_10m || h.wind_speed_10m || 0));
  const month = new Date(current.time * 1000).getMonth(); // 0 - 11

  // Seasonality check (Autumn: Sept-Nov in N. Hemisphere, Mar-May S. Hemisphere)
  const isAutumn = (month >= 8 && month <= 10) || (month >= 2 && month <= 4);

  if (maxGust > 35) {
    score += 15;
    reasons.push(`High wind event detected (gusts up to ${maxGust.toFixed(0)} km/h)! Leaves have fallen.`);
  } else if (isAutumn) {
    reasons.push("Autumn season: Regular leaf raking prevents grass smothering.");
  } else {
    reasons.push("Standard debris check.");
  }

  // Wet leaf check
  if (precip > 0.5) {
    score -= 50;
    warnings.push("Currently wet. Raking heavy, matted leaves damages turf roots.");
  } else if (humidity > 85) {
    score -= 20;
    reasons.push("Damp conditions make leaves stick together; wait for midday sun.");
  } else {
    reasons.push("Leaves are dry and light for effortless raking.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return {
    activity: LAWN_ACTIVITIES.RAKE,
    title: 'Rake Leaves & Debris',
    score,
    status: getStatusBadge(score),
    reasons,
    warnings,
    optimalTimeSlot: 'Mid-Afternoon (Dry foliage)'
  };
}

/**
 * Score Lawn Fertilizing (0 - 100)
 */
export function evaluateFertilizing(current, daily7d = []) {
  let score = 100;
  const reasons = [];
  const warnings = [];

  const temp = current.temperature_2m;
  const forecastRain24h = daily7d[0]?.precipitation_sum || 0;
  const next3DaysPrecip = daily7d.slice(0, 3).reduce((acc, d) => acc + (d.precipitation_sum || 0), 0);

  if (temp < 10 || temp > 28) {
    score -= 40;
    warnings.push("Avoid fertilizing in extreme cold (<10°C) or heat (>28°C). Turf root absorption is low.");
  } else {
    reasons.push("Temperature range (10–28°C) is ideal for fertilizer absorption.");
  }

  if (forecastRain24h > 15) {
    score -= 60;
    warnings.push("Heavy rain expected! Fertilizer will be washed off into storm drains.");
  } else if (next3DaysPrecip >= 2 && next3DaysPrecip <= 12) {
    score += 15;
    reasons.push(`Light upcoming rain (${next3DaysPrecip.toFixed(1)}mm) will wash granules into root zone.`);
  } else if (next3DaysPrecip < 1) {
    reasons.push("Dry period ahead: Light sprinkler watering required after application.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  return {
    activity: LAWN_ACTIVITIES.FERTILIZE,
    title: 'Apply Lawn Fertilizer',
    score,
    status: getStatusBadge(score),
    reasons,
    warnings,
    optimalTimeSlot: 'Late Afternoon + Light Watering'
  };
}

function getStatusBadge(score) {
  if (score >= 80) return { label: 'Optimal', code: 'optimal', color: '#10b981' };
  if (score >= 60) return { label: 'Good', code: 'good', color: '#3b82f6' };
  if (score >= 40) return { label: 'Fair', code: 'fair', color: '#f59e0b' };
  return { label: 'Avoid', code: 'avoid', color: '#ef4444' };
}
