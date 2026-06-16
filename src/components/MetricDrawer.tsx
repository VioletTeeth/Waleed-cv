/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, TrendingUp, Cpu, Award, Milestone } from "lucide-react";
import { MetricDetail } from "../types";

interface MetricDrawerProps {
  metric: MetricDetail | null;
  onClose: () => void;
  theme: "light" | "dark";
}

export default function MetricDrawer({ metric, onClose, theme }: MetricDrawerProps) {
  if (!metric) return null;

  const isLight = theme === "light";

  // Select header icon
  const renderIcon = () => {
    switch (metric.iconName) {
      case "TrendingUp":
        return <TrendingUp className={`w-5 h-5 ${isLight ? "text-black" : "text-white"}`} />;
      case "Award":
        return <Award className={`w-5 h-5 ${isLight ? "text-black" : "text-white"}`} />;
      case "Cpu":
        return <Cpu className={`w-5 h-5 ${isLight ? "text-black" : "text-white"}`} />;
      default:
        return <Milestone className={`w-5 h-5 ${isLight ? "text-black" : "text-white"}`} />;
    }
  };

  return (
    <div className={`fixed inset-0 z-50 backdrop-blur-sm flex justify-end items-stretch transition-opacity duration-300 ${
      isLight ? "bg-black/35" : "bg-[#0A0A0A]/92"
    }`}>
      {/* Background overlay click-to-close */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      {/* Main Drawer Frame */}
      <div className={`w-full max-w-xl transition-colors duration-500 p-8 sm:p-12 overflow-y-auto flex flex-col justify-between ${
        isLight ? "bg-[#F5F6F8] border-l border-[#CCCCCC]" : "bg-[#121212] border-l border-[#444748]"
      }`} id="metric-detail-drawer">
        
        <div>
          {/* Header */}
          <div className={`flex justify-between items-start mb-10 border-b pb-6 ${
            isLight ? "border-neutral-200" : "border-neutral-800"
          }`}>
            <div>
              <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.2em] uppercase inline-block mb-1 font-sans">
                METRIC DRILL-DOWN INDEX
              </span>
              <div className="flex items-center gap-3">
                {renderIcon()}
                <h3 className={`text-xl font-bold tracking-tight uppercase font-sans ${
                  isLight ? "text-black" : "text-white"
                }`}>
                  {metric.title}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className={`p-2 border transition-all ${
                isLight 
                  ? "border-[#CCCCCC] hover:border-black text-[#555555] hover:text-black" 
                  : "border-[#444748] hover:border-white text-[#8e9192] hover:text-white"
              }`}
              aria-label="Close metric modal"
              id="close-metric-drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Value Display Hero */}
          <div className={`p-8 border mb-8 text-center sm:text-left ${
            isLight ? "bg-neutral-100 border-neutral-300" : "bg-[#1c1b1b] border-[#444748]"
          }`}>
            <span className="text-[11px] font-bold text-[#8e9192] tracking-widest uppercase block mb-1 font-sans">
              {metric.subValue}
            </span>
            <div className={`text-4xl sm:text-5xl font-extrabold tracking-tighter font-sans ${
              isLight ? "text-black" : "text-white"
            }`}>
              {metric.value}
            </div>
          </div>

          {/* Subtext description */}
          <div className={`mb-8 font-serif leading-relaxed text-base italic ${
            isLight ? "text-neutral-800" : "text-neutral-300"
          }`}>
            "{metric.description}"
          </div>

          {/* Dynamic Distribution Bar Chart */}
          <div className="space-y-6">
            <h4 className={`text-xs font-bold uppercase tracking-[0.15em] font-sans ${
              isLight ? "text-neutral-900" : "text-white"
            }`}>
              Resource & Weight Distribution
            </h4>
            
            <div className="space-y-4">
              {metric.breakdown.map((item, idx) => (
                <div key={idx} className="space-y-1.5" id={`metric-bar-group-${idx}`}>
                  <div className="flex justify-between text-xs font-sans">
                    <span className={`font-medium ${isLight ? "text-neutral-700" : "text-[#c4c7c8]"}`}>{item.label}</span>
                    <span className={`font-mono font-bold ${isLight ? "text-black" : "text-white"}`}>{item.val}</span>
                  </div>
                  
                  {/* Single horizontal progress line */}
                  <div className={`w-full h-2.5 border ${
                    isLight ? "bg-neutral-200 border-neutral-300" : "bg-[#1c1b1b] border-neutral-800"
                  }`}>
                    <div
                      className={`h-full transition-all duration-1000 ${
                        isLight ? "bg-black" : "bg-white"
                      }`}
                      style={{ width: `${item.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Regulatory footer */}
        <div className={`pt-8 border-t mt-12 text-[10px] font-sans tracking-wide ${
          isLight ? "border-neutral-200 text-neutral-500" : "border-[#444748] text-neutral-500"
        }`}>
          REGULATORY VERIFICATION CODE: WAAD-MET-{metric.id.toUpperCase()}-2026.
        </div>

      </div>
    </div>
  );
}
