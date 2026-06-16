/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { X, Check, Target, AlertCircle, Bookmark } from "lucide-react";
import { InfrastructureProject } from "../types";

interface ProjectDrawerProps {
  project: InfrastructureProject | null;
  onClose: () => void;
  theme: "light" | "dark";
}

export default function ProjectDrawer({ project, onClose, theme }: ProjectDrawerProps) {
  if (!project) return null;

  const isLight = theme === "light";

  return (
    <div className={`fixed inset-0 z-50 backdrop-blur-sm flex justify-end items-stretch transition-all duration-300 ${
      isLight ? "bg-black/35" : "bg-[#0A0A0A]/92"
    }`}>
      {/* Background overlay back-click */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      {/* Main Container */}
      <div className={`w-full max-w-3xl transition-colors duration-500 p-8 sm:p-12 overflow-y-auto flex flex-col justify-between ${
        isLight ? "bg-[#F5F6F8] border-l border-[#CCCCCC]" : "bg-[#121212] border-l border-[#444748]"
      }`} id="project-detail-drawer">
        
        <div>
          {/* Header */}
          <div className={`flex justify-between items-start mb-8 border-b pb-6 ${
            isLight ? "border-neutral-200" : "border-neutral-800"
          }`}>
            <div>
              <span className={`font-mono text-3xl font-extrabold mr-3 opacity-30 select-none ${
                isLight ? "text-neutral-400" : "text-white"
              }`}>
                {project.num}
              </span>
              <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.2em] uppercase inline-block font-sans">
                {project.sectorName} PROJECT LOG
              </span>
              <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight uppercase font-sans mt-2 ${
                isLight ? "text-black" : "text-white"
              }`}>
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className={`p-2 border transition-all ${
                isLight 
                  ? "border-[#CCCCCC] hover:border-black text-[#555555] hover:text-black" 
                  : "border-[#444748] hover:border-white text-[#8e9192] hover:text-white"
              }`}
              aria-label="Close panel"
              id="close-project-drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Banner Graphic */}
          <div className={`w-full h-64 overflow-hidden border mb-8 relative bg-black ${
            isLight ? "border-neutral-300" : "border-[#444748]"
          }`}>
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale brightness-75 hover:scale-105 duration-1000 transition-transform"
            />
            <div className={`absolute bottom-4 left-4 bg-black/80 px-4 py-2 border ${
              isLight ? "border-neutral-600" : "border-[#444748]"
            }`}>
              <p className="text-[10px] text-white tracking-widest uppercase font-mono font-bold">
                {project.scale}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-[11px] font-bold text-[#8e9192] tracking-widest uppercase block font-sans">
                Executive Overview
              </span>
              <p className={`font-serif text-lg leading-relaxed italic ${
                isLight ? "text-neutral-800" : "text-neutral-300"
              }`}>
                "{project.description}"
              </p>
            </div>

            {/* Strategic Parameters Grid */}
            <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y ${
              isLight ? "border-neutral-200" : "border-neutral-800"
            }`}>
              {project.parameters.map((param, index) => (
                <div key={index} className={`p-4 border transition-colors ${
                  isLight 
                    ? "bg-neutral-100 border-neutral-300 hover:border-black" 
                    : "bg-[#1c1b1b] border-[#444748] hover:border-neutral-400"
                }`}>
                  <span className="text-[9px] font-bold text-[#8e9192] uppercase block tracking-wider font-sans">
                    {param.label}
                  </span>
                  <span className={`text-sm font-bold uppercase tracking-tight block mt-1 font-sans ${
                    isLight ? "text-neutral-900" : "text-white"
                  }`}>
                    {param.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Challenges and Roadblocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <AlertCircle className={`w-4 h-4 ${isLight ? "text-neutral-800" : "text-white"}`} />
                  <h4 className={`text-xs font-bold uppercase tracking-[0.15em] font-sans ${
                    isLight ? "text-neutral-900" : "text-white"
                  }`}>
                    Critical Engineering Challenges
                  </h4>
                </div>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, idx) => (
                    <li key={idx} className={`flex gap-2 items-start text-xs leading-relaxed ${
                      isLight ? "text-neutral-700" : "text-neutral-400"
                    }`}>
                      <span className={`mt-0.5 shrink-0 font-bold font-mono ${
                        isLight ? "text-neutral-800" : "text-white"
                      }`}>▸</span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Verified Milestones */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Check className={`w-4 h-4 ${isLight ? "text-emerald-700" : "text-white"}`} />
                  <h4 className={`text-xs font-bold uppercase tracking-[0.15em] font-sans ${
                    isLight ? "text-neutral-900" : "text-white"
                  }`}>
                    Physical Milestones Achieved
                  </h4>
                </div>
                <ul className="space-y-3">
                  {project.milestones.map((milestone, idx) => (
                    <li key={idx} className={`flex gap-2 items-start text-xs leading-relaxed p-2.5 border ${
                      isLight 
                        ? "bg-neutral-100/80 text-neutral-800 border-neutral-300" 
                        : "bg-[#1c1b1b] text-neutral-300 border-[#444748]"
                    }`}>
                      <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        isLight ? "text-emerald-600" : "text-white"
                      }`} />
                      <span>{milestone}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

        </div>

        {/* Footer info lockup */}
        <div className={`pt-8 border-t mt-12 flex justify-between items-center text-[10px] font-sans ${
          isLight ? "border-neutral-200 text-neutral-500" : "border-[#444748] text-neutral-500"
        }`}>
          <span>PROJECT SIGN-OFF APPROVED (SAR 15B+ POOL)</span>
          <div className={`flex items-center gap-1.5 ${
            isLight ? "text-black" : "text-white"
          }`}>
            <Bookmark className="w-3 h-3" />
            <span className="uppercase font-bold tracking-widest">W. A. AL DAYEL CO-SIGNED</span>
          </div>
        </div>

      </div>
    </div>
  );
}
