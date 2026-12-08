import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countriesAtlas from "world-atlas/countries-110m.json";

export interface EarthTextureBundle {
  dayMap: THREE.CanvasTexture;
  specularMap: THREE.CanvasTexture;
  nightLightsMap: THREE.CanvasTexture;
  cloudsMap: THREE.CanvasTexture;
}

// Convert geographic lat/lon to equirectangular UV pixel coordinates
function lonToX(lon: number, width: number): number {
  return ((lon + 180) / 360) * width;
}

function latToY(lat: number, height: number): number {
  return ((90 - lat) / 180) * height;
}

// Convert lat/lon to 3D sphere coordinates matching Three.js SphereGeometry UV mapping
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

const MAJOR_CITY_CLUSTERS: Array<{ lat: number; lon: number; weight: number }> = [
  // India & Ongole region
  { lat: 15.5057, lon: 80.0499, weight: 1.0 }, // Ongole
  { lat: 17.385, lon: 78.4867, weight: 1.2 }, // Hyderabad
  { lat: 13.0827, lon: 80.2707, weight: 1.2 }, // Chennai
  { lat: 12.9716, lon: 77.5946, weight: 1.2 }, // Bengaluru
  { lat: 19.076, lon: 72.8777, weight: 1.3 }, // Mumbai
  { lat: 28.6139, lon: 77.209, weight: 1.3 }, // Delhi
  { lat: 22.5726, lon: 88.3639, weight: 1.1 }, // Kolkata
  { lat: 16.5062, lon: 80.648, weight: 0.9 }, // Vijayawada
  { lat: 17.6868, lon: 83.2185, weight: 0.9 }, // Visakhapatnam
  // Global hubs
  { lat: 25.2048, lon: 55.2708, weight: 1.1 }, // Dubai
  { lat: 1.3521, lon: 103.8198, weight: 1.1 }, // Singapore
  { lat: 35.6762, lon: 139.6503, weight: 1.3 }, // Tokyo
  { lat: 31.2304, lon: 121.4737, weight: 1.3 }, // Shanghai
  { lat: 22.3193, lon: 114.1694, weight: 1.1 }, // Hong Kong
  { lat: 37.5665, lon: 126.978, weight: 1.1 }, // Seoul
  { lat: 51.5072, lon: -0.1276, weight: 1.3 }, // London
  { lat: 48.8566, lon: 2.3522, weight: 1.2 }, // Paris
  { lat: 52.52, lon: 13.405, weight: 1.1 }, // Berlin
  { lat: 40.7128, lon: -74.006, weight: 1.4 }, // New York
  { lat: 37.7749, lon: -122.4194, weight: 1.2 }, // San Francisco
  { lat: 34.0522, lon: -118.2437, weight: 1.2 }, // Los Angeles
  { lat: 43.6532, lon: -79.3832, weight: 1.0 }, // Toronto
  { lat: -23.5505, lon: -46.6333, weight: 1.2 }, // Sao Paulo
  { lat: -33.8688, lon: 151.2093, weight: 1.0 }, // Sydney
  { lat: 30.0444, lon: 31.2357, weight: 1.1 }, // Cairo
  { lat: -26.2041, lon: 28.0473, weight: 1.0 }, // Johannesburg
];

function drawRing(
  ctx: CanvasRenderingContext2D,
  ring: number[][],
  width: number,
  height: number
) {
  if (ring.length === 0) return;
  ctx.moveTo(lonToX(ring[0][0], width), latToY(ring[0][1], height));
  for (let i = 1; i < ring.length; i++) {
    const prevLon = ring[i - 1][0];
    const currLon = ring[i][0];
    // Avoid anti-meridian wrap artifact lines
    if (Math.abs(currLon - prevLon) > 180) {
      ctx.moveTo(lonToX(currLon, width), latToY(ring[i][1], height));
    } else {
      ctx.lineTo(lonToX(currLon, width), latToY(ring[i][1], height));
    }
  }
  ctx.closePath();
}

export function createEarthTextures(highRes = true): EarthTextureBundle {
  const width = highRes ? 2048 : 1024;
  const height = highRes ? 1024 : 512;

  const topology = countriesAtlas as unknown as Topology<{
    land: GeometryCollection;
    countries: GeometryCollection;
  }>;
  const landGeo = feature(topology, topology.objects.land);
  const countriesGeo = feature(topology, topology.objects.countries);

  // 1. Day Surface Canvas
  const dayCanvas = document.createElement("canvas");
  dayCanvas.width = width;
  dayCanvas.height = height;
  const dayCtx = dayCanvas.getContext("2d")!;

  // Natural deep ocean bathymetry gradient
  const oceanGrad = dayCtx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#0b2a4a");
  oceanGrad.addColorStop(0.14, "#061d3b");
  oceanGrad.addColorStop(0.5, "#082952");
  oceanGrad.addColorStop(0.86, "#061d3b");
  oceanGrad.addColorStop(1, "#0b2a4a");
  dayCtx.fillStyle = oceanGrad;
  dayCtx.fillRect(0, 0, width, height);

  // Subtle oceanic depth variation patches
  for (let i = 0; i < 42; i++) {
    const cx = ((i * 197) % 100) * 0.01 * width;
    const cy = ((i * 89 + 17) % 100) * 0.01 * height;
    const r = width * (0.04 + (i % 5) * 0.015);
    const g = dayCtx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, "rgba(18, 72, 128, 0.24)");
    g.addColorStop(1, "rgba(6, 29, 59, 0)");
    dayCtx.fillStyle = g;
    dayCtx.beginPath();
    dayCtx.arc(cx, cy, r, 0, Math.PI * 2);
    dayCtx.fill();
  }

  // 2. Specular Map Canvas (water = reflective, land = matte)
  const specCanvas = document.createElement("canvas");
  specCanvas.width = width;
  specCanvas.height = height;
  const specCtx = specCanvas.getContext("2d")!;
  specCtx.fillStyle = "#525252"; // ocean specular
  specCtx.fillRect(0, 0, width, height);

  // Draw Landmasses with natural biome gradient
  const landGrad = dayCtx.createLinearGradient(0, 0, 0, height);
  landGrad.addColorStop(0, "#dbeafe"); // Arctic ice
  landGrad.addColorStop(0.11, "#6b7d65"); // Boreal
  landGrad.addColorStop(0.28, "#3e623d"); // Temperate forest
  landGrad.addColorStop(0.4, "#8a7a56"); // Subtropical arid belt
  landGrad.addColorStop(0.5, "#265330"); // Equatorial lush green
  landGrad.addColorStop(0.62, "#6c6f4b"); // Southern savanna
  landGrad.addColorStop(0.84, "#4b6149");
  landGrad.addColorStop(0.92, "#e2e8f0"); // Antarctic ice
  landGrad.addColorStop(1, "#f8fafc");

  const traceFeature = (
    ctx: CanvasRenderingContext2D,
    geo: ReturnType<typeof feature>
  ) => {
    ctx.beginPath();
    if (geo.type === "FeatureCollection") {
      for (const feat of geo.features) {
        if (!feat.geometry) continue;
        if (feat.geometry.type === "Polygon") {
          for (const ring of feat.geometry.coordinates) {
            drawRing(ctx, ring, width, height);
          }
        } else if (feat.geometry.type === "MultiPolygon") {
          for (const poly of feat.geometry.coordinates) {
            for (const ring of poly) {
              drawRing(ctx, ring, width, height);
            }
          }
        }
      }
    } else if (geo.type === "Feature" && geo.geometry) {
      if (geo.geometry.type === "Polygon") {
        for (const ring of geo.geometry.coordinates) {
          drawRing(ctx, ring, width, height);
        }
      } else if (geo.geometry.type === "MultiPolygon") {
        for (const poly of geo.geometry.coordinates) {
          for (const ring of poly) {
            drawRing(ctx, ring, width, height);
          }
        }
      }
    }
  };

  // Shallow coastal shelf glow
  traceFeature(dayCtx, landGeo);
  dayCtx.save();
  dayCtx.strokeStyle = "rgba(38, 130, 175, 0.45)";
  dayCtx.lineWidth = highRes ? 6 : 3;
  dayCtx.stroke();
  dayCtx.restore();

  // Fill land biome base
  traceFeature(dayCtx, landGeo);
  dayCtx.fillStyle = landGrad;
  dayCtx.fill();

  // Matte land on specular map
  traceFeature(specCtx, landGeo);
  specCtx.fillStyle = "#080808";
  specCtx.fill();

  // Subtle country borders for crisp geopolitical definition
  traceFeature(dayCtx, countriesGeo);
  dayCtx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  dayCtx.lineWidth = highRes ? 0.9 : 0.6;
  dayCtx.stroke();

  // Subtle natural terrain texture speckles on land
  dayCtx.save();
  traceFeature(dayCtx, landGeo);
  dayCtx.clip();
  for (let i = 0; i < (highRes ? 1600 : 700); i++) {
    const px = ((i * 7919) % width);
    const py = ((i * 3571) % height);
    const rad = 1 + (i % 4);
    dayCtx.fillStyle =
      i % 2 === 0 ? "rgba(255,255,255,0.045)" : "rgba(0,0,0,0.065)";
    dayCtx.fillRect(px, py, rad, rad);
  }
  dayCtx.restore();

  // 3. Night City Lights Canvas
  const nightCanvas = document.createElement("canvas");
  nightCanvas.width = width;
  nightCanvas.height = height;
  const nightCtx = nightCanvas.getContext("2d")!;
  nightCtx.fillStyle = "#000000";
  nightCtx.fillRect(0, 0, width, height);

  for (const city of MAJOR_CITY_CLUSTERS) {
    const cx = lonToX(city.lon, width);
    const cy = latToY(city.lat, height);
    const radius = (highRes ? 18 : 10) * city.weight;
    const grad = nightCtx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, "rgba(255, 220, 145, 0.95)");
    grad.addColorStop(0.3, "rgba(255, 165, 68, 0.55)");
    grad.addColorStop(1, "rgba(255, 120, 30, 0)");
    nightCtx.fillStyle = grad;
    nightCtx.beginPath();
    nightCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    nightCtx.fill();

    // Fine scattered urban satellite points
    for (let k = 0; k < 14; k++) {
      const angle = k * 2.39996;
      const dist = ((k + 1) / 14) * radius * 0.85;
      const sx = cx + Math.cos(angle) * dist;
      const sy = cy + Math.sin(angle) * dist * 0.7;
      nightCtx.fillStyle = "rgba(255, 215, 130, 0.75)";
      nightCtx.fillRect(sx, sy, highRes ? 1.8 : 1.1, highRes ? 1.8 : 1.1);
    }
  }

  // 4. Animated Cloud Layer Canvas (transparent white wisps)
  const cloudsCanvas = document.createElement("canvas");
  cloudsCanvas.width = width;
  cloudsCanvas.height = height;
  const cloudsCtx = cloudsCanvas.getContext("2d")!;
  cloudsCtx.clearRect(0, 0, width, height);

  for (let i = 0; i < (highRes ? 260 : 140); i++) {
    const cx = ((i * 5381) % width);
    const cy = height * 0.08 + ((i * 2213) % Math.floor(height * 0.84));
    const rx = (highRes ? 28 : 16) + (i % 7) * (highRes ? 18 : 9);
    const ry = (highRes ? 8 : 5) + (i % 4) * (highRes ? 5 : 3);
    const alpha = 0.06 + (i % 5) * 0.025;

    cloudsCtx.save();
    cloudsCtx.translate(cx, cy);
    cloudsCtx.rotate(((i % 9) - 4) * 0.09);
    const cGrad = cloudsCtx.createRadialGradient(0, 0, 0, 0, 0, rx);
    cGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    cGrad.addColorStop(0.65, `rgba(235, 245, 255, ${alpha * 0.45})`);
    cGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    cloudsCtx.fillStyle = cGrad;
    cloudsCtx.scale(1, ry / rx);
    cloudsCtx.beginPath();
    cloudsCtx.arc(0, 0, rx, 0, Math.PI * 2);
    cloudsCtx.fill();
    cloudsCtx.restore();
  }

  const dayMap = new THREE.CanvasTexture(dayCanvas);
  dayMap.colorSpace = THREE.SRGBColorSpace;
  dayMap.anisotropy = 4;

  const specularMap = new THREE.CanvasTexture(specCanvas);
  const nightLightsMap = new THREE.CanvasTexture(nightCanvas);
  nightLightsMap.colorSpace = THREE.SRGBColorSpace;

  const cloudsMap = new THREE.CanvasTexture(cloudsCanvas);
  cloudsMap.colorSpace = THREE.SRGBColorSpace;

  return { dayMap, specularMap, nightLightsMap, cloudsMap };
}
