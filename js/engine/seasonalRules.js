/**
 * LawnPulse - Seasonal Garden Planner & Monthly Agronomic Rules Engine
 */

export const SEASONS = {
  SPRING: 'Spring',
  SUMMER: 'Summer',
  AUTUMN: 'Autumn',
  WINTER: 'Winter'
};

export const MONTHLY_CALENDAR = [
  {
    monthIndex: 0,
    name: 'January',
    season: SEASONS.WINTER,
    summary: 'Winter Dormancy & Tool Maintenance',
    focus: 'Protect turf from frost damage and prepare machinery.',
    tasks: [
      { id: 'jan_1', title: 'Avoid Walking on Frozen Turf', desc: 'Walking on frosted grass fractures leaf cell walls and leaves black footprints that persist into spring.', priority: 'High', completed: false },
      { id: 'jan_2', title: 'Service Lawn Mower', desc: 'Sharpen blades, replace spark plug, change oil, and clean air filters.', priority: 'Medium', completed: false },
      { id: 'jan_3', title: 'Check Stored Bulbs & Seeds', desc: 'Inspect stored summer bulbs (dahlias, begonias) for rot or dryness.', priority: 'Low', completed: false }
    ]
  },
  {
    monthIndex: 1,
    name: 'February',
    season: SEASONS.WINTER,
    summary: 'Late Winter Preparation & Soil Testing',
    focus: 'Test soil pH and clear winter storm debris.',
    tasks: [
      { id: 'feb_1', title: 'Test Soil pH Level', desc: 'Ideal lawn pH is 6.0–7.0. If soil is acidic (<5.5), plan a dolomitic garden lime application.', priority: 'Medium', completed: false },
      { id: 'feb_2', title: 'Rake Fallen Twigs & Debris', desc: 'Clear branches brought down by winter storms to allow early light penetration.', priority: 'Medium', completed: false },
      { id: 'feb_3', title: 'Prune Dormant Fruit Trees & Shrubs', desc: 'Remove dead, diseased, or crossing branches before sap rises.', priority: 'High', completed: false }
    ]
  },
  {
    monthIndex: 2,
    name: 'March',
    season: SEASONS.SPRING,
    summary: 'Spring Awakening & First Mowing',
    focus: 'First gentle cut and light moss treatment as soil warms (>8°C).',
    tasks: [
      { id: 'mar_1', title: 'First Spring Mowing (High Blade)', desc: 'Only cut when grass is dry and only remove the top 1/3 of blade height (highest mower setting).', priority: 'High', completed: false },
      { id: 'mar_2', title: 'Treat Spring Lawn Moss', desc: 'Apply ferrous sulphate on a dry day to desiccate winter moss before scarifying.', priority: 'High', completed: false },
      { id: 'mar_3', title: 'Edge Garden Borders', desc: 'Use a half-moon edger to cut clean crisp lines along garden beds.', priority: 'Medium', completed: false }
    ]
  },
  {
    monthIndex: 3,
    name: 'April',
    season: SEASONS.SPRING,
    summary: 'Spring Renovation & Overseeding',
    focus: 'Scarify, hollow-tine aerate compacted areas, overseed, and apply spring feed.',
    tasks: [
      { id: 'apr_1', title: 'Light Spring Scarification', desc: 'Gently remove dead thatch and moss once grass is actively growing.', priority: 'High', completed: false },
      { id: 'apr_2', title: 'Spring Overseeding & Patch Repair', desc: 'Sow quality grass seed on bare patches and topdress lightly with fine compost.', priority: 'High', completed: false },
      { id: 'apr_3', title: 'Apply Balanced Spring Lawn Feed', desc: 'Use a high-nitrogen feed (e.g. 15-5-10) to fuel vigorous early season growth.', priority: 'Medium', completed: false }
    ]
  },
  {
    monthIndex: 4,
    name: 'May',
    season: SEASONS.SPRING,
    summary: 'Peak Growth & Weed Management',
    focus: 'Regular mowing (1x/week), weed control, and border planting.',
    tasks: [
      { id: 'may_1', title: 'Regular Mowing & Height Adjustment', desc: 'Mow weekly. Gradually lower blades to 3.5–4.5 cm for cool-season turf.', priority: 'High', completed: false },
      { id: 'may_2', title: 'Spot-Treat Broadleaf Weeds', desc: 'Target dandelions, clover, and plantain with selective herbicide or manual taproot weeder.', priority: 'Medium', completed: false },
      { id: 'may_3', title: 'Plant Summer Annuals & Hanging Baskets', desc: 'Plant out bedding plants once risk of late frost has passed.', priority: 'High', completed: false }
    ]
  },
  {
    monthIndex: 5,
    name: 'June',
    season: SEASONS.SUMMER,
    summary: 'Summer Care & Smart Irrigation',
    focus: 'Deep watering habits and raising blade height as temperatures climb.',
    tasks: [
      { id: 'jun_1', title: 'Switch to Deep, Infrequent Watering', desc: 'Water early in morning (5–8 AM) once or twice weekly (25mm total) rather than shallow daily sprinkling.', priority: 'High', completed: false },
      { id: 'jun_2', title: 'Raise Mower Blades', desc: 'Raise cutting height to 5–6 cm to shade root zones and retain soil moisture.', priority: 'High', completed: false },
      { id: 'jun_3', title: 'Deadhead Flowering Shrubs & Roses', desc: 'Encourage continuous blooms throughout summer by removing spent flowers.', priority: 'Medium', completed: false }
    ]
  },
  {
    monthIndex: 6,
    name: 'July',
    season: SEASONS.SUMMER,
    summary: 'Heatwave Protection & Dormancy Care',
    focus: 'Protect turf against heat stress and prevent summer leaf scorch.',
    tasks: [
      { id: 'jul_1', title: 'Hold Off Mowing During Heatwaves', desc: 'Never mow brown/yellow dormant turf in extreme heat (>28°C) to prevent root crown damage.', priority: 'High', completed: false },
      { id: 'jul_2', title: 'Mulch Garden Flower Beds', desc: 'Apply 5–7cm of organic bark mulch to lock moisture into soil and suppress weeds.', priority: 'Medium', completed: false },
      { id: 'jul_3', title: 'Check for Turf Pests (Grubs / Chafers)', desc: 'Inspect yellowing turf patches that peel back easily like carpet for chafer grub larvae.', priority: 'Medium', completed: false }
    ]
  },
  {
    monthIndex: 7,
    name: 'August',
    season: SEASONS.SUMMER,
    summary: 'Late Summer Preparation & Renovation Planning',
    focus: 'Prepare materials for major autumn aeration and overseeding.',
    tasks: [
      { id: 'aug_1', title: 'Order Autumn Lawn Renovation Supplies', desc: 'Stock up on premium grass seed, hollow-tine aerator, and 70/30 sand-loam topdressing.', priority: 'High', completed: false },
      { id: 'aug_2', title: 'Prune Summer-Flowering Shrubs (Wisteria/Lavender)', desc: 'Prune side shoots back to 5–6 leaves to promote next year flower buds.', priority: 'Medium', completed: false },
      { id: 'aug_3', title: 'Collect & Dry Flower Seeds', desc: 'Harvest seeds from poppies, marigolds, and sweet peas on dry sunny afternoons.', priority: 'Low', completed: false }
    ]
  },
  {
    monthIndex: 8,
    name: 'September',
    season: SEASONS.AUTUMN,
    summary: 'The Golden Month: Core Aeration & Full Renovation',
    focus: 'Major lawn overhaul: scarify, hollow-tine core aerate, overseed, and topdress.',
    tasks: [
      { id: 'sep_1', title: 'Hollow-Tine Core Aeration', desc: 'Pull 5–8cm soil cores on moist ground to permanently relieve compaction and let air reach roots.', priority: 'High', completed: false },
      { id: 'sep_2', title: 'Heavy Scarification / Dethatching', desc: 'Aggressively cut out dead moss and thatch buildup before overseeding.', priority: 'High', completed: false },
      { id: 'sep_3', title: 'Overseed & Topdress with 70/30 Sand-Loam', desc: 'Spread 35g/m² seed, topdress with sand/soil mix to fill aerator holes, and roll lightly.', priority: 'High', completed: false },
      { id: 'sep_4', title: 'Apply Autumn/Winter Pre-Seeder Fertilizer', desc: 'Use low-nitrogen, high-phosphorus & potassium fertilizer (e.g. 6-9-16) for root development.', priority: 'High', completed: false }
    ]
  },
  {
    monthIndex: 9,
    name: 'October',
    season: SEASONS.AUTUMN,
    summary: 'Leaf Clearance & Pre-Winter Conditioning',
    focus: 'Regular leaf raking after wind events and planting spring bulbs.',
    tasks: [
      { id: 'oct_1', title: 'Rake Fallen Leaves Weekly', desc: 'Do not allow wet leaves to smother newly germinated grass or create moss breeding grounds.', priority: 'High', completed: false },
      { id: 'oct_2', title: 'Plant Spring-Flowering Bulbs', desc: 'Plant daffodils, tulips, alliums, and crocuses at 2–3x their bulb depth.', priority: 'High', completed: false },
      { id: 'oct_3', title: 'Final Mower Height Raise', desc: 'Keep mower at 5–6 cm for final autumn cuts to maximize solar leaf absorption in lower light.', priority: 'Medium', completed: false }
    ]
  },
  {
    monthIndex: 10,
    name: 'November',
    season: SEASONS.AUTUMN,
    summary: 'Winterization & Garden Tidy',
    focus: 'Drain irrigation lines, protect tender plants, and clean gutters.',
    tasks: [
      { id: 'nov_1', title: 'Drain Outdoor Taps & Sprinkler Lines', desc: 'Shut off external water valves and blow out sprinkler lines to prevent winter frost freeze bursts.', priority: 'High', completed: false },
      { id: 'nov_2', title: 'Fleece Tender Exotic Plants', desc: 'Wrap tree ferns, palms, and olive trees in breathable horticultural fleece before hard frosts.', priority: 'Medium', completed: false },
      { id: 'nov_3', title: 'Clear Garden Drainage & Guttering', desc: 'Ensure surface runoff flows freely to prevent lawn waterlogging.', priority: 'Medium', completed: false }
    ]
  },
  {
    monthIndex: 11,
    name: 'December',
    season: SEASONS.WINTER,
    summary: 'Winter Rest & Garden Planning',
    focus: 'Minimize lawn traffic and plan next season projects.',
    tasks: [
      { id: 'dec_1', title: 'Keep Off Waterlogged & Frosty Lawns', desc: 'Compaction on wet winter soil causes anaerobic root decay.', priority: 'High', completed: false },
      { id: 'dec_2', title: 'Clean & Oil Hand Garden Tools', desc: 'Sterilize shears, secateurs, and spades with rubbing alcohol and coat with camellia/mineral oil.', priority: 'Low', completed: false },
      { id: 'dec_3', title: 'Feed Garden Birds', desc: 'Keep bird feeders stocked with high-energy suet and sunflower seeds.', priority: 'Low', completed: false }
    ]
  }
];

/**
 * Get dynamic weekly tasks combining current month and live weather context
 */
export function getSeasonalTasks(monthIndex = new Date().getMonth(), weatherContext = {}) {
  const currentMonthData = MONTHLY_CALENDAR[monthIndex] || MONTHLY_CALENDAR[7];
  const temp = weatherContext?.current?.temperature_2m || 20;
  const recentRain = (weatherContext?.hourly || []).slice(0, 24).reduce((acc, h) => acc + (h.precipitation || 0), 0);

  // Dynamic Weather-Adaptive Injections
  const dynamicTasks = [...currentMonthData.tasks];

  if (temp > 28) {
    dynamicTasks.unshift({
      id: 'weather_heat',
      title: '☀️ Active Heatwave Warning: Pause Mowing & Aerating',
      desc: `High air temperature (${temp.toFixed(1)}°C) detected. Do not aerate or cut dormant yellow turf now. Wait for cooler autumn weather.`,
      priority: 'Urgent',
      completed: false
    });
  } else if (recentRain > 12) {
    dynamicTasks.unshift({
      id: 'weather_rain',
      title: '🌧️ Heavy Rain Detected: Skip Watering & Check Drainage',
      desc: `Lawn received ${recentRain.toFixed(1)}mm rain. Soil is saturated; hold off on heavy garden traffic to prevent compaction.`,
      priority: 'Medium',
      completed: false
    });
  }

  return {
    currentMonth: currentMonthData,
    tasks: dynamicTasks,
    allMonths: MONTHLY_CALENDAR
  };
}
