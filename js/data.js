const DEFAULT_DESTINATIONS = {
  "tokyo": {
    name: "Tokyo, Japan",
    lat: 35.6762,
    lon: 139.6503,
    score: 92,
    overall: "Low",
    health: { level: "Low", note: "Standard hygiene precautions; advanced medical infrastructure available." },
    political: { level: "Low", note: "Stable civic environment; follow local transit guidelines." },
    emergency: "Police: 110 | Ambulance/Fire: 119",
    checklist: ["Register embassy contact", "Download offline transit map", "Keep portable battery pack"]
  },
  "london": {
    name: "London, United Kingdom",
    lat: 51.5074,
    lon: -0.1278,
    score: 84,
    overall: "Low",
    health: { level: "Low", note: "Seasonal flu advisories active; NHS emergency services accessible." },
    political: { level: "Moderate", note: "Occasional transit strikes and central demonstrations." },
    emergency: "Emergency Services: 999 or 112",
    checklist: ["Check TfL strike updates", "Carry waterproof outerwear", "Keep digital passport copy"]
  },
  "mumbai": {
    name: "Mumbai, India",
    lat: 19.0760,
    lon: 72.8777,
    score: 74,
    overall: "Moderate",
    health: { level: "Moderate", note: "Use bottled water; vector-borne precautions advised." },
    political: { level: "Low", note: "Normal civic operations; heavy traffic congestion during peak hours." },
    emergency: "National Emergency: 112 | Police: 100 | Ambulance: 108",
    checklist: ["Drink sealed bottled water", "Use verified app-based cabs", "Save local emergency numbers"]
  },
  "new york": {
    name: "New York, USA",
    lat: 40.7128,
    lon: -74.0060,
    score: 81,
    overall: "Low",
    health: { level: "Low", note: "No active outbreaks; high healthcare costs—carry travel insurance." },
    political: { level: "Low", note: "High security presence in major tourist hubs." },
    emergency: "Emergency Services: 911",
    checklist: ["Verify travel health insurance", "Stay aware in subway stations", "Enable weather push alerts"]
  },
  "cairo": {
    name: "Cairo, Egypt",
    lat: 30.0444,
    lon: 31.2357,
    score: 58,
    overall: "High",
    health: { level: "Moderate", note: "Heat exhaustion risk; strict food and water hygiene advised." },
    political: { level: "High", note: "Heightened regional security advisories; avoid border zones." },
    emergency: "Police: 122 | Ambulance: 123 | Tourist Police: 126",
    checklist: ["Register with consulate", "Avoid unverified tour operators", "Carry hydration salts"]
  }
};

const INITIAL_HISTORY = [
  { date: "2026-11-28", destination: "Cairo, Egypt", category: "Political", severity: "High", summary: "Regional travel advisory updated for border transit corridors." },
  { date: "2026-11-24", destination: "Mumbai, India", category: "Weather", severity: "Moderate", summary: "Coastal wind gust warning issued for 48 hours." },
  { date: "2026-11-19", destination: "London, UK", category: "Political", severity: "Moderate", summary: "Rail union scheduled 24-hour service disruption." },
  { date: "2026-11-12", destination: "Tokyo, Japan", category: "Weather", severity: "Low", summary: "Minor seismic tremor recorded offshore; zero infrastructure impact." }
];