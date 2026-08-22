export const routes = [
  {
    id: "safest", name: "Safest", emoji: "🛡️", duration: 22, distance: "2.4 km",
    score: 91, recommended: true, lighting: 94, footTraffic: 87,
    openBusinesses: 91, recentSignals: 89, securityPresence: 82, infrastructure: 90,
    reasons: ["Better lighting", "High foot traffic", "Open businesses nearby"]
  },
  {
    id: "balanced", name: "Balanced", emoji: "⚖️", duration: 20, distance: "2.1 km",
    score: 82, recommended: false, lighting: 84, footTraffic: 76,
    openBusinesses: 82, recentSignals: 79, securityPresence: 73, infrastructure: 84,
    reasons: ["Good lighting", "Moderate pedestrian activity", "Shorter journey"]
  },
  {
    id: "fastest", name: "Fastest", emoji: "⚡", duration: 18, distance: "1.8 km",
    score: 64, recommended: false, lighting: 61, footTraffic: 54,
    openBusinesses: 48, recentSignals: 67, securityPresence: 45, infrastructure: 72,
    reasons: ["Shortest journey", "Lower pedestrian activity", "Fewer open businesses"]
  }
];

export const communitySignals = [
  { id: 1, type: "Positive", title: "Main road is well lit tonight.", location: "0.3 km away", time: "8 min ago" },
  { id: 2, type: "Caution", title: "Foot traffic is very low near this stretch.", location: "0.7 km away", time: "21 min ago" },
  { id: 3, type: "Lighting", title: "Streetlights working properly.", location: "0.5 km away", time: "42 min ago" }
];

export const safePoints = [
  { name: "Metro Station", type: "Transit", distance: "0.3 km", icon: "🚇" },
  { name: "24/7 Pharmacy", type: "Pharmacy", distance: "0.5 km", icon: "💊" },
  { name: "Open Café", type: "Safe Point", distance: "0.6 km", icon: "☕" },
  { name: "Police Station", type: "Emergency", distance: "0.8 km", icon: "👮" }
];
