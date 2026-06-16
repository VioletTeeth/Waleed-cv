/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Plane, Sun, Moon } from "lucide-react";

interface TopNavBarProps {
  onInquireClick: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export default function TopNavBar({ onInquireClick, activeSection, onNavigate, theme, onToggleTheme }: TopNavBarProps) {
  const navItems = [
    { id: "portfolio", label: "Portfolio" },
    { id: "profile", label: "Profile" },
    { id: "journey", label: "Timeline" },
    { id: "foundation", label: "Credentials" },
  ];

  const isLight = theme === "light";

  return (
    <header className={`fixed top-0 w-full z-45 transition-colors duration-500 backdrop-blur-md ${
      isLight 
        ? "bg-[#F5F6F8]/95 border-b border-[#CCCCCC] text-[#111111]" 
        : "bg-[#0A0A0A]/95 border-b border-[#444748] text-[#e5e2e1]"
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Brand Logo with Structural Icon */}
        <div 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} 
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo"
        >
          <Plane className={`w-5 h-5 transition-transform group-hover:translate-x-1 duration-300 ${
            isLight ? "text-black" : "text-white"
          }`} />
          <span className={`font-sans text-xl font-extrabold tracking-widest uppercase sm:text-2xl ${
            isLight ? "text-black" : "text-white"
          }`}>
            RAC • CHIEF PMO
          </span>
        </div>

        {/* Navigation Items (smooth scroll mapping) */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`font-sans text-xs font-bold uppercase tracking-widest pb-1 transition-all duration-300 ${
                  isActive
                    ? isLight 
                      ? "text-black border-b border-black" 
                      : "text-white border-b border-white"
                    : isLight
                      ? "text-neutral-500 hover:text-black border-b border-transparent"
                      : "text-[#c4c7c8] hover:text-white border-b border-transparent"
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Theme Toggle & Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Elegant theme selector button */}
          <button
            onClick={onToggleTheme}
            className={`p-2.5 border transition-all duration-300 flex items-center justify-center ${
              isLight 
                ? "border-[#CCCCCC] hover:border-black text-neutral-700 hover:text-black" 
                : "border-[#444748] hover:border-white text-[#c4c7c8] hover:text-white"
            }`}
            title={isLight ? "Activate Dark Mode" : "Activate Light Mode"}
            id="theme-toggler"
          >
            {isLight ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          {/* Action button */}
          <button
            onClick={onInquireClick}
            className={`px-6 py-2.5 font-sans text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${
              isLight 
                ? "bg-black text-white border-transparent hover:bg-transparent hover:border-black hover:text-black" 
                : "bg-white text-black border-transparent hover:bg-transparent hover:border-white hover:text-white"
            }`}
            id="cta-inquire-trigger"
          >
            Inquire
          </button>
        </div>
      </div>
    </header>
  );
}
