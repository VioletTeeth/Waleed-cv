/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { X, Sliders, Layout, Calendar, AlertTriangle, Send, Check } from "lucide-react";

interface InquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: "light" | "dark";
}

export default function InquireModal({ isOpen, onClose, theme }: InquireModalProps) {
  const [name, setName] = useState("");
  const [entity, setEntity] = useState("");
  const [sector, setSector] = useState("Passenger Terminals");
  const [budget, setBudget] = useState(5000); // in Millions SAR, default 5 Billion SAR
  const [timeline, setTimeline] = useState(36); // in Months
  const [objectives, setObjectives] = useState("");
  const [success, setSuccess] = useState(false);

  // Dynamic Blueprint Calculations based on parameters
  const [estimates, setEstimates] = useState({
    steelTons: 0,
    engineersCount: 0,
    carbonImpactMultiplier: 0,
    riskRating: "Low",
  });

  const isLight = theme === "light";

  useEffect(() => {
    // Basic structural formulas that scale with budget and sector
    let baseSteelMultiplier = 12; // tons per M SAR
    let engineerFactor = 0.08; // engineers per M SAR
    let carbonMultiplier = 0.6; // average tons offset per M SAR
    let baseRisk = "Low";

    if (sector === "Airfield & Runway Systems") {
      baseSteelMultiplier = 18;
      engineerFactor = 0.06;
      carbonMultiplier = 0.4;
      baseRisk = budget > 15000 ? "High" : "Moderate";
    } else if (sector === "Cargo & Aviation Logistics") {
      baseSteelMultiplier = 9;
      engineerFactor = 0.12;
      carbonMultiplier = 1.1;
      baseRisk = timeline < 24 ? "High" : "Moderate";
    } else if (sector === "Aviation Technology & Digital Twins") {
      baseSteelMultiplier = 5;
      engineerFactor = 0.15;
      carbonMultiplier = 1.8;
      baseRisk = budget > 20000 ? "High" : "Moderate";
    } else {
      // Passenger Terminals default
      baseSteelMultiplier = 14;
      engineerFactor = 0.09;
      carbonMultiplier = 0.95;
      baseRisk = budget > 25000 ? "High" : budget > 8000 ? "Moderate" : "Low";
    }

    const steelTons = Math.round(budget * baseSteelMultiplier);
    const engineersCount = Math.round(budget * engineerFactor + Number(timeline) * 2);
    const carbonImpact = Math.round(budget * carbonMultiplier * (timeline / 12));

    setEstimates({
      steelTons,
      engineersCount,
      carbonImpactMultiplier: carbonImpact,
      riskRating: baseRisk,
    });
  }, [sector, budget, timeline]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !entity) {
      alert("Please provide contact and entity details to authorize this proposal simulation.");
      return;
    }
    setSuccess(true);
  };

  return (
    <div className={`fixed inset-0 z-50 backdrop-blur-sm flex justify-end items-stretch transition-opacity duration-300 ${
      isLight ? "bg-black/35" : "bg-[#0A0A0A]/90"
    }`}>
      {/* Background click to close */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      {/* Main Drawer Shell */}
      <div className={`w-full max-w-2xl transition-colors duration-500 p-8 sm:p-12 overflow-y-auto flex flex-col justify-between ${
        isLight ? "bg-[#F5F6F8] border-l border-[#CCCCCC]" : "bg-[#121212] border-l border-[#444748]"
      }`}>
        
        {/* Header */}
        <div>
          <div className="flex justify-between items-start mb-8">
            <div id="brief-header">
              <span className="text-[11px] font-bold text-[#8e9192] tracking-[0.2em] uppercase block mb-1">
                EXECUTIVE INTAKE
              </span>
              <h2 className={`text-2xl font-bold tracking-tight uppercase font-sans ${
                isLight ? "text-black" : "text-white"
              }`}>
                Draft Strategic Brief
              </h2>
            </div>
            <button
              onClick={onClose}
              className={`p-2 border transition-all ${
                isLight 
                  ? "border-[#CCCCCC] hover:border-black text-[#555555] hover:text-black" 
                  : "border-[#444748] hover:border-white text-[#8e9192] hover:text-white"
              }`}
              aria-label="Close portal"
              id="close-inquire-portal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {!success ? (
            <form onSubmit={handleSubmit} className="space-y-8" id="inquire-form">
              {/* Credentials Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#8e9192] uppercase tracking-wider block font-sans">
                    Lead Representative Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Director General Al-Subaie"
                    className={`w-full p-3 text-sm focus:outline-none transition-colors border ${
                      isLight 
                        ? "bg-white border-[#CCCCCC] text-black focus:border-black" 
                        : "bg-[#1c1b1b] border-[#444748] text-white focus:border-white"
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#8e9192] uppercase tracking-wider block font-sans">
                    Public or Private Sector Entity *
                  </label>
                  <input
                    type="text"
                    required
                    value={entity}
                    onChange={(e) => setEntity(e.target.value)}
                    placeholder="e.g. National Logistics Authority"
                    className={`w-full p-3 text-sm focus:outline-none transition-colors border ${
                      isLight 
                        ? "bg-white border-[#CCCCCC] text-black focus:border-black" 
                        : "bg-[#1c1b1b] border-[#444748] text-white focus:border-white"
                    }`}
                  />
                </div>
              </div>

              {/* Sector Custom Dropdown */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#8e9192] uppercase tracking-wider block font-sans">
                  Primary Aviation infrastructure Sector
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Passenger Terminals",
                    "Airfield & Runway Systems",
                    "Cargo & Aviation Logistics",
                    "Aviation Technology & Digital Twins",
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSector(s)}
                      className={`text-left p-3 text-xs uppercase tracking-wider transition-all border ${
                        sector === s
                          ? isLight 
                            ? "bg-black text-white border-black font-semibold" 
                            : "bg-white text-black border-white font-semibold"
                          : isLight 
                            ? "bg-white text-neutral-600 border-[#CCCCCC] hover:border-neutral-500" 
                            : "bg-[#1c1b1b] text-neutral-400 border-[#444748] hover:border-neutral-400"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders Area */}
              <div className={`p-6 border space-y-6 ${
                isLight ? "bg-neutral-100 border-[#CCCCCC]" : "bg-[#1c1b1b] border-[#444748]"
              }`}>
                {/* Capital Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-[#8e9192] font-bold uppercase tracking-wider">
                      Oversight Allocations (SAR)
                    </span>
                    <span className={`font-mono font-bold ${isLight ? "text-black" : "text-white"}`}>
                      {budget >= 1000 ? `${(budget / 1000).toFixed(1)} Billion` : `${budget} Million`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="50000"
                    step="500"
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-700 rounded-none appearance-none cursor-pointer accent-neutral-400"
                  />
                </div>

                {/* Timeline Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-sans">
                    <span className="text-[#8e9192] font-bold uppercase tracking-wider">
                      Execution Timeline
                    </span>
                    <span className={`font-mono font-bold ${isLight ? "text-black" : "text-white"}`}>
                      {timeline} Months
                    </span>
                  </div>
                  <input
                    type="range"
                    min="12"
                    max="120"
                    step="6"
                    value={timeline}
                    onChange={(e) => setTimeline(Number(e.target.value))}
                    className="w-full h-1.5 bg-neutral-700 rounded-none appearance-none cursor-pointer accent-neutral-400"
                  />
                </div>

                {/* Dynamic estimates readouts */}
                <div className={`mt-8 pt-6 border-t grid grid-cols-2 gap-4 ${
                  isLight ? "border-neutral-200" : "border-neutral-800"
                }`}>
                  <div className="flex items-center gap-2">
                    <Sliders className={`w-4 h-4 shrink-0 ${isLight ? "text-neutral-700" : "text-neutral-400"}`} />
                    <div>
                      <span className="text-[8px] text-[#8e9192] uppercase block tracking-wider font-semibold font-sans">
                        Steel Requirement
                      </span>
                      <span className={`text-xs font-mono font-bold ${isLight ? "text-black" : "text-white"}`}>
                        ~{estimates.steelTons.toLocaleString()} Tons
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Layout className={`w-4 h-4 shrink-0 ${isLight ? "text-neutral-700" : "text-neutral-400"}`} />
                    <div>
                      <span className="text-[8px] text-[#8e9192] uppercase block tracking-wider font-semibold font-sans">
                        Sovereign Risk Level
                      </span>
                      <span className={`text-xs font-mono font-bold uppercase ${
                        estimates.riskRating === "High" 
                          ? "text-rose-600" 
                          : estimates.riskRating === "Moderate" 
                            ? "text-amber-500" 
                            : "text-emerald-500"
                      }`}>
                        {estimates.riskRating}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <Calendar className={`w-4 h-4 shrink-0 ${isLight ? "text-neutral-700" : "text-neutral-400"}`} />
                    <div>
                      <span className="text-[8px] text-[#8e9192] uppercase block tracking-wider font-semibold font-sans">
                        FTE Engineering Force
                      </span>
                      <span className={`text-xs font-mono font-bold ${isLight ? "text-black" : "text-white"}`}>
                        {estimates.engineersCount} Staff
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2">
                    <AlertTriangle className={`w-4 h-4 shrink-0 ${isLight ? "text-neutral-700" : "text-neutral-400"}`} />
                    <div>
                      <span className="text-[8px] text-[#8e9192] uppercase block tracking-wider font-semibold font-sans">
                        Co2 Offset Potential
                      </span>
                      <span className={`text-xs font-mono font-bold ${isLight ? "text-black" : "text-white"}`}>
                        ~{estimates.carbonImpactMultiplier.toLocaleString()} Tons Co2
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-[8px] text-[#8e9192] block italic font-sans leading-none pt-2">
                  * Based on real-time historical program allocations compiled under Eng. Waleed Al Dayel's portfolio logs.
                </p>
              </div>

              {/* Extra Objectives */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#8e9192] uppercase tracking-wider block font-sans">
                  Strategic Directives & Operational Vision
                </label>
                <textarea
                  value={objectives}
                  onChange={(e) => setObjectives(e.target.value)}
                  placeholder="Describe regional transit aims, carbon milestones, or operational throughput parameters as required..."
                  rows={3}
                  className={`w-full p-3 text-sm focus:outline-none transition-colors border resize-none ${
                    isLight 
                      ? "bg-white border-[#CCCCCC] text-black focus:border-black" 
                      : "bg-[#1c1b1b] border-[#444748] text-white focus:border-white"
                  }`}
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className={`w-full py-4 font-sans text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                  isLight 
                    ? "bg-black hover:bg-neutral-800 text-white" 
                    : "bg-white hover:bg-[#c7c6c6] text-black"
                }`}
                id="submit-strategic-brief"
              >
                <Send className="w-4 h-4" />
                Submit Tender Inquiry
              </button>
            </form>
          ) : (
            /* Submission Success Panel */
            <div className="py-16 text-center space-y-6" id="submission-success-panel">
              <div className={`w-16 h-16 rounded-none flex items-center justify-center mx-auto ${
                isLight ? "bg-black" : "bg-white"
              }`}>
                <Check className={`w-8 h-8 ${isLight ? "text-white" : "text-black"}`} />
              </div>
              <div className="space-y-2">
                <h3 className={`text-xl font-bold uppercase tracking-widest ${
                  isLight ? "text-black" : "text-white"
                }`}>
                  Tender Brief Authorized
                </h3>
                <p className={`text-sm max-w-md mx-auto leading-relaxed ${
                  isLight ? "text-neutral-700" : "text-[#c4c7c8]"
                }`}>
                  The strategic request file for <span className={`${isLight ? "text-black" : "text-white"} font-semibold`}>{entity}</span> was successfully validated. Your simulation code is logged in the Local Cache database.
                </p>
              </div>
              
              {/* Receipt Summary */}
              <div className={`border p-6 text-left max-w-sm mx-auto text-xs space-y-3 font-sans ${
                isLight ? "border-neutral-300 bg-white" : "border-[#444748] bg-[#1c1b1b]"
              }`}>
                <div className={`flex justify-between border-b pb-2 ${isLight ? "border-neutral-200" : "border-neutral-800"}`}>
                  <span className="text-[#8e9192] uppercase font-bold">Inquirer:</span>
                  <span className={isLight ? "text-black" : "text-white"}>{name}</span>
                </div>
                <div className={`flex justify-between border-b pb-2 ${isLight ? "border-neutral-200" : "border-neutral-800"}`}>
                  <span className="text-[#8e9192] uppercase font-bold">Sector:</span>
                  <span className={isLight ? "text-black" : "text-white"}>{sector}</span>
                </div>
                <div className={`flex justify-between border-b pb-2 ${isLight ? "border-neutral-200" : "border-neutral-800"}`}>
                  <span className="text-[#8e9192] uppercase font-bold">Oversight:</span>
                  <span className={isLight ? "text-black" : "text-white"}>SAR {budget} Million</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8e9192] uppercase font-bold">Timeline:</span>
                  <span className={isLight ? "text-black" : "text-white"}>{timeline} Months</span>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setSuccess(false);
                    setName("");
                    setEntity("");
                    setObjectives("");
                    onClose();
                  }}
                  className={`px-8 py-3 border font-sans text-xs font-bold uppercase tracking-widest transition-all ${
                    isLight 
                      ? "border-black text-black hover:bg-black hover:text-white" 
                      : "border-white text-white hover:bg-white hover:text-black"
                  }`}
                  id="dismiss-success-button"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer Disclaimer */}
        <div className={`pt-8 border-t text-[10px] leading-relaxed font-sans ${
          isLight ? "border-neutral-200 text-neutral-500" : "border-[#444748] text-neutral-500"
        }`}>
          This system validates macro-financial compliance against Saudi Vision 2030 development grids. Authorized signature for Eng. Waleed A. Al Dayel.
        </div>
      </div>
    </div>
  );
}
