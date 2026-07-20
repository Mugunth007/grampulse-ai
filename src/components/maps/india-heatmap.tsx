"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { getEnterprises } from "@/lib/data";
import { getRiskColor } from "@/lib/utils";

// Mock coordinates for districts (simplified for demo)
const DISTRICT_COORDS: Record<string, [number, number]> = {
  'Coimbatore': [11.0168, 76.9558],
  'Salem': [11.6643, 78.1460],
  'Madurai': [9.9252, 78.1198],
  'Mysuru': [12.2958, 76.6394],
  'Pune': [18.5204, 73.8567],
  'Jaipur': [26.9124, 75.7873],
  'Wayanad': [11.6854, 76.1320],
  'Indore': [22.7196, 75.8577],
  'Varanasi': [25.3176, 82.9739],
  'Darjeeling': [27.0360, 88.2627],
  'Ganjam': [19.3800, 84.9751],
  'Anantapur': [14.6819, 77.6006],
};

export default function IndiaHeatmap() {
  const enterprises = getEnterprises();

  // Aggregate by district
  const districtData = enterprises.reduce((acc, ent) => {
    if (!acc[ent.district]) {
      acc[ent.district] = { count: 0, totalRisk: 0, highRisk: 0 };
    }
    acc[ent.district].count++;
    acc[ent.district].totalRisk += ent.riskScore;
    if (ent.riskLevel === 'high' || ent.riskLevel === 'critical') {
      acc[ent.district].highRisk++;
    }
    return acc;
  }, {} as Record<string, { count: number, totalRisk: number, highRisk: number }>);

  const mapData = Object.keys(districtData)
    .filter(d => DISTRICT_COORDS[d])
    .map(d => ({
      name: d,
      coords: DISTRICT_COORDS[d],
      avgRisk: Math.round(districtData[d].totalRisk / districtData[d].count),
      count: districtData[d].count,
      highRisk: districtData[d].highRisk
    }));

  return (
    <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: '100%', width: '100%', background: '#09090B' }} zoomControl={false}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      {mapData.map((d, i) => (
        <CircleMarker
          key={i}
          center={d.coords}
          radius={Math.max(8, d.count * 1.5)}
          fillColor={getRiskColor(d.avgRisk > 60 ? 'high' : d.avgRisk > 40 ? 'medium' : 'low')}
          color="#09090B"
          weight={1}
          fillOpacity={0.7}
        >
          <Tooltip direction="top" offset={[0, -10]} opacity={1} className="custom-tooltip">
            <div className="bg-card border border-border p-3 rounded-lg shadow-xl text-text">
              <div className="font-bold text-sm mb-1">{d.name}</div>
              <div className="text-xs text-text-secondary">Enterprises: <span className="text-text">{d.count}</span></div>
              <div className="text-xs text-text-secondary">Avg Risk: <span style={{ color: getRiskColor(d.avgRisk > 60 ? 'high' : d.avgRisk > 40 ? 'medium' : 'low') }}>{d.avgRisk}</span></div>
              <div className="text-xs text-danger mt-1">{d.highRisk} High/Critical Risk</div>
            </div>
          </Tooltip>
        </CircleMarker>
      ))}
    </MapContainer>
  );
}
