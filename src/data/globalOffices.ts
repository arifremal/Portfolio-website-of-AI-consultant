export type MapMarker = {
  id: string;
  city: string;
  regionId: string;
  lng: number;
  lat: number;
  isHeadOffice?: boolean;
};

export type GlobalOfficeRegion = {
  id: string;
  region: string;
  headline: string;
  badge?: string;
  address: string[];
  cities: string[];
  accent: "primary" | "gold";
  description: string;
};

export const globalOfficeRegions: GlobalOfficeRegion[] = [
  {
    id: "australia",
    region: "Head Office",
    headline: "Perth, Australia",
    badge: "Head Office",
    address: ["Level 28, 140 St Georges Terrace", "Perth WA 6000"],
    cities: ["Perth", "Sydney", "Melbourne"],
    accent: "primary",
    description: "Our foundation for private AI, intelligent delivery and trusted business systems across Australia.",
  },
  {
    id: "uk",
    region: "United Kingdom",
    headline: "Manchester",
    address: [
      "Unit 7 Initial Business Center",
      "Wilson Business Park, Manchester",
      "United Kingdom, M40 8WN",
    ],
    cities: ["Manchester"],
    accent: "gold",
    description: "European hub for enterprise AI consulting, delivery partnerships and cross-market growth.",
  },
  {
    id: "usa",
    region: "United States",
    headline: "Austin, Texas",
    address: ["305 E Huntland Dr", "5th Floor #3018", "Austin, TX 78752, USA"],
    cities: ["Austin"],
    accent: "primary",
    description: "North American presence for AI agents, automation and digital platform expansion.",
  },
  {
    id: "middle-east",
    region: "Saudi Arabia",
    headline: "Jeddah & Riyadh",
    address: [
      "Level 26, King's Road Tower",
      "King Abdul Aziz Road, Jeddah 21499",
      "King Fahd Road, Al Olaya District, Riyadh",
    ],
    cities: ["Jeddah", "Riyadh"],
    accent: "gold",
    description: "Strategic growth market for AI, software, digital transformation and industry innovation.",
  },
];

export const mapMarkers: MapMarker[] = [
  { id: "perth", city: "Perth", regionId: "australia", lng: 115.8605, lat: -31.9505, isHeadOffice: true },
  { id: "sydney", city: "Sydney", regionId: "australia", lng: 151.2093, lat: -33.8688 },
  { id: "melbourne", city: "Melbourne", regionId: "australia", lng: 144.9631, lat: -37.8136 },
  { id: "manchester", city: "Manchester", regionId: "uk", lng: -2.2426, lat: 53.4808 },
  { id: "austin", city: "Austin", regionId: "usa", lng: -97.7431, lat: 30.2672 },
  { id: "jeddah", city: "Jeddah", regionId: "middle-east", lng: 39.1925, lat: 21.4858 },
  { id: "riyadh", city: "Riyadh", regionId: "middle-east", lng: 46.6753, lat: 24.7136 },
];

export const geoToMap = (lng: number, lat: number, width = 1000, height = 500) => ({
  x: ((lng + 180) / 360) * width,
  y: ((90 - lat) / 180) * height,
});

export const getMapViewport = (
  markers: MapMarker[],
  width = 1000,
  height = 500,
  paddingRatio = 0.18,
) => {
  const points = markers.map((marker) => geoToMap(marker.lng, marker.lat, width, height));
  const minX = Math.min(...points.map((p) => p.x));
  const maxX = Math.max(...points.map((p) => p.x));
  const minY = Math.min(...points.map((p) => p.y));
  const maxY = Math.max(...points.map((p) => p.y));

  const boxW = maxX - minX;
  const boxH = maxY - minY;
  const padX = Math.max(boxW * paddingRatio, 48);
  const padY = Math.max(boxH * paddingRatio, 40);

  const x = Math.max(0, minX - padX);
  const y = Math.max(0, minY - padY);
  const w = Math.min(width - x, maxX + padX - x);
  const h = Math.min(height - y, maxY + padY - y);

  return { x, y, width: w, height: h };
};

export const headOfficeMarker = mapMarkers.find((m) => m.isHeadOffice)!;
