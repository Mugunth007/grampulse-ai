"use client";

import { motion } from "framer-motion";
import { CloudRain, ThermometerSun, AlertTriangle, Droplets } from "lucide-react";
import { getWeatherData } from "@/lib/data";
import { getRiskColor, getRiskBg } from "@/lib/utils";

export default function WeatherImpactPage() {
  const weather = getWeatherData();

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-text flex items-center gap-2">
          <CloudRain className="w-6 h-6 text-primary" /> Weather Impact Analysis
        </h1>
        <p className="text-sm text-text-secondary mt-1">District-level weather alerts and business risk correlation</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {weather.map((data, i) => (
          <motion.div key={data.district} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="stat-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text">{data.district}</h3>
              <span className={`px-2 py-1 rounded text-xs font-medium uppercase border ${getRiskBg(data.riskLevel)}`}>
                {data.forecast.replace('_', ' ')}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4 text-center divide-x divide-border bg-surface rounded-lg p-2 border border-border">
              <div>
                <CloudRain className="w-4 h-4 mx-auto mb-1 text-blue-400" />
                <div className="text-lg font-bold text-text">{data.rainfall}</div>
                <div className="text-[10px] text-text-muted">mm</div>
              </div>
              <div>
                <ThermometerSun className="w-4 h-4 mx-auto mb-1 text-amber-500" />
                <div className="text-lg font-bold text-text">{data.temperature}°</div>
                <div className="text-[10px] text-text-muted">Celsius</div>
              </div>
              <div>
                <Droplets className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
                <div className="text-lg font-bold text-text">{data.humidity}%</div>
                <div className="text-[10px] text-text-muted">Humidity</div>
              </div>
            </div>

            <div className="flex gap-3 mt-4 text-xs text-text-secondary p-3 rounded-lg bg-surface/50">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: getRiskColor(data.riskLevel) }} />
              <p>{data.impact}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
