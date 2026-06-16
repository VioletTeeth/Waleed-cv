/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  CheckCircle, 
  Award, 
  Cpu, 
  ArrowRight, 
  Calendar, 
  ChevronRight, 
  CornerDownRight, 
  Sliders, 
  Layout, 
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Download,
  AlertCircle,
  Check,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Types
import { MetricDetail, InfrastructureProject, CareerMilestone } from "./types";

// Static Data
import { 
  METRICS_DATA, 
  PROJECTS_DATA, 
  MILESTONES_DATA,
  COMPETENCY_BADGES,
  COMPETENCY_DEFINITIONS,
  ACADEMIC_CREDENTIALS,
  EXECUTIVE_PROGRAMS,
  CONTACT_METADATA 
} from "./data";

// Components
import TopNavBar from "./components/TopNavBar";
import InquireModal from "./components/InquireModal";
import MetricDrawer from "./components/MetricDrawer";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  const [activeSection, setActiveSection] = useState("hero");
  const [inquireOpen, setInquireOpen] = useState(false);
  const [selectedMetric, setSelectedMetric] = useState<MetricDetail | null>(null);
  
  // Signature Projects Expandable States (Primary default to Row 01 expanded!)
  const [expandedProject, setExpandedProject] = useState<string | null>("proj_01");
  
  // Career Timeline top-3 expanded state (Default to top role active)
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>("m_01");
  
  const [hoveredProject, setHoveredProject] = useState<InfrastructureProject | null>(null);
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  
  // Competency definition state
  const [hoveredCompetency, setHoveredCompetency] = useState<string | null>(null);

  // Message form state
  const [contactForm, setContactForm] = useState({ name: "", email: "", msg: "" });
  const [sendingForm, setSendingForm] = useState(false);

  // References to section elements for smooth navigation and tracking
  const heroRef = useRef<HTMLElement>(null);
  const profileRef = useRef<HTMLElement>(null);
  const portfolioRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLElement>(null);
  const foundationRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // High-fidelity cursor follower and WebGL refs
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const floatingPreviewRef = useRef<HTMLDivElement>(null);
  const floatingPreviewInnerRef = useRef<HTMLDivElement>(null);
  const profileCanvasRef = useRef<HTMLCanvasElement>(null);

  // Download Resume Trigger
  const handleDownloadCV = () => {
    const cvText = `===========================================================
ENG. WALEED A. AL DAYEL
CHIEF ENGINEERING & PROJECT MANAGEMENT OFFICER
===========================================================
Email: ${CONTACT_METADATA.email}
Tel: ${CONTACT_METADATA.tel}
Location: ${CONTACT_METADATA.location}

EXECUTIVE PLAN & SUMMARY
------------------------
21 years of delivering multibillion-dollar capital programs in aviation and infrastructure across Saudi Arabia — on time, within budget, and built for the long term. Driven by strategic vision, data-driven financial acumen, and rigorous PMO standards.

METRICS OF IMPACT
-----------------
* 21+ Years of Engineering Leadership
* SAR 26B+ Capital Programs Delivered
* 90% Passenger Capacity Growth at KKIA (29M -> 54M)
* 200+ Water & Wastewater Projects Managed

CORE COMPETENCIES
-----------------
${COMPETENCY_BADGES.map(badge => ` - ${badge}`).join("\n")}

SIGNATURE RE-ENGINEERED PORTFOLIOS
----------------------------------
1. SAR 15B Airport Expansion — KKIA
   - Challenge: Delivery under active 24/7 aviation flights.
   - Outcome: Expanded capacity from 29M to 54M passengers (+90%).
2. Re-Engineering the PM Group at RAC
   - Challenge: Removing unstandardized bottlenecks.
   - Outcome: 30% improvement in project delivery timelines.
3. 5-Year Airport Infrastructure Masterplan
   - Challenge: Modeling asset degradation over 1.2M sqm hardstands.
   - Outcome: Board and Government approved, governs all CAPEX.
4. SAR 11B Water & Wastewater Program
   - Challenge: High-density arterial boring and sand aquifers.
   - Outcome: >93% water coverage, >85% wastewater coverage in Riyadh.

CHRONOLOGICAL TIMELINE PROGRESSION
----------------------------------
${MILESTONES_DATA.map(m => `* ${m.years} | ${m.title}\n  Overview: ${m.description}\n  Accomplishments:\n${m.achievements.map(a => `   - ${a}`).join("\n")}`).join("\n\n")}

ACADEMIC & CERTIFICATE CREDENTIALS
----------------------------------
* Lawrence Technological University (2008) | Master of Engineering (MEng) in Construction
* King Saud University (2003) | Bachelor of Science (BSc) in Civil Engineering
* Wharton School Executive Programs (2024):
  - Global C-Suite Program
  - Merger & Acquisition Strategy
  - Corporate Governance
  - Driving Strategic Innovation
* London Business School:
  - Finance for Non-Finance Executives

===========================================================
RIYADH, SAUDI ARABIA — SECURED SYSTEM DIGITIZED ARCHIVE
===========================================================`;

    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Eng_Waleed_Al_Dayel_Executive_CV.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setToastNotice("Executive CV document transferred successfully.");
  };

  // Submit mock inquiry
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.msg) {
      setToastNotice("Required fields are incomplete.");
      return;
    }
    setSendingForm(true);
    setTimeout(() => {
      setToastNotice(`Message received. Logged as secure entry for: ${contactForm.name}`);
      setContactForm({ name: "", email: "", msg: "" });
      setSendingForm(false);
    }, 1200);
  };

  // GSAP Entry load timeline, Magnetic cursor listener, and Three.js Metallic render loop
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Name letter animation
      gsap.fromTo(".hero-char", 
        { y: "150%", opacity: 0 },
        { 
          y: "0%", 
          opacity: 1, 
          duration: 0.9, 
          ease: "power3.out", 
          stagger: 0.03,
          delay: 0.1
        }
      );

      // Cascading overlapping cards and layouts
      gsap.fromTo(".hero-card", 
        { 
          x: (idx) => 60 + idx * 25,
          y: (idx) => 100 + idx * 20,
          rotation: (idx) => 5 + idx * 3,
          opacity: 0,
          scale: 0.85
        },
        { 
          x: 0,
          y: 0,
          rotation: (idx) => (idx - 1) * -2.5,
          opacity: 1, 
          scale: 1, 
          duration: 1.5, 
          ease: "power4.inOut", 
          stagger: 0.15,
          delay: 0.2
        }
      );
    });

    // Cursor Ring tracking logic
    let mouseMoveHandler: ((e: MouseEvent) => void) | null = null;
    
    if (!window.matchMedia("(pointer: coarse)").matches) {
      const ring = cursorRingRef.current;
      const preview = floatingPreviewRef.current;
      
      if (ring) {
        gsap.set(ring, { xPercent: -50, yPercent: -50 });
        if (preview) {
          gsap.set(preview, { xPercent: -50, yPercent: -50 });
        }

        const ringXTo = gsap.quickTo(ring, "x", { duration: 0.15, ease: "power3" });
        const ringYTo = gsap.quickTo(ring, "y", { duration: 0.15, ease: "power3" });

        const previewXTo = preview ? gsap.quickTo(preview, "x", { duration: 0.35, ease: "power2" }) : null;
        const previewYTo = preview ? gsap.quickTo(preview, "y", { duration: 0.35, ease: "power2" }) : null;

        let lastMouseX = 0;
        let lastMouseY = 0;

        mouseMoveHandler = (e: MouseEvent) => {
          const mouseX = e.clientX;
          const mouseY = e.clientY;

          ringXTo(mouseX);
          ringYTo(mouseY);

          if (previewXTo && previewYTo) {
            previewXTo(mouseX + 25);
            previewYTo(mouseY + 25);
          }

          const dX = mouseX - lastMouseX;
          const dY = mouseY - lastMouseY;
          lastMouseX = mouseX;
          lastMouseY = mouseY;

          const tX = Math.max(Math.min(dX * 0.15, 10), -10);
          const tY = Math.max(Math.min(dY * 0.15, 10), -10);

          if (floatingPreviewInnerRef.current) {
            gsap.to(floatingPreviewInnerRef.current, {
              rotationY: tX,
              rotationX: -tY,
              transformPerspective: 1000,
              duration: 0.4,
              ease: "power2.out"
            });
          }
        };

        window.addEventListener("mousemove", mouseMoveHandler);
      }
    }

    // ThreeJS Liquid Wave Shaders (Abstract Metallic mesh backing behind the Profile & Competencies)
    let renderer: THREE.WebGLRenderer | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let animationFrameId: number;

    const setupThree = () => {
      const canvas = profileCanvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width || window.innerWidth;
      const height = rect.height || 600;

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const vertexShader = `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `;

      const fragmentShader = `
        uniform float uTime;
        uniform float uScrollVelocity;
        uniform float uIsLight;
        varying vec2 vUv;

        float getWave(vec2 p, float time, float vFactor) {
          // Combination of primary sin/cos waves
          float wave1 = sin(p.x * 6.0 + time * 0.5) * cos(p.y * 4.0 + time * 0.3) * 0.7;
          float wave2 = sin(p.y * 8.0 - time * 0.7) * cos(p.x * 6.0 + time * 0.5) * 0.4 * vFactor;
          return (wave1 + wave2) * 0.25;
        }

        void main() {
          vec2 uv = vUv;
          
          // Speed boost with scroll velocity
          float vFactor = clamp(1.0 + abs(uScrollVelocity) * 15.0, 1.0, 6.0);
          
          float h = getWave(uv, uTime, vFactor);
          
          // Numerical normal computation for liquid lighting
          vec2 eps = vec2(0.008, 0.0);
          float hR = getWave(uv + eps.xy, uTime, vFactor);
          float hU = getWave(uv + eps.yx, uTime, vFactor);
          
          vec3 dx = vec3(eps.x, 0.0, hR - h);
          vec3 dy = vec3(0.0, eps.x, hU - h);
          vec3 Normal = normalize(cross(dx, dy));
          
          // Light calculation (Specular highlight & Ambient reflection)
          vec3 LightDir = normalize(vec3(0.25, 0.45, 0.85));
          vec3 ViewDir = vec3(0.0, 0.0, 1.0);
          vec3 HalfDir = normalize(LightDir + ViewDir);
          
          float diffuse = clamp(dot(Normal, LightDir) * 0.5 + 0.5, 0.0, 1.0);
          float specular = pow(max(dot(Normal, HalfDir), 0.0), 40.0);
          float fresnel = pow(1.0 - max(dot(Normal, ViewDir), 0.0), 4.0);
          
          // 1. LIGHT MODE: Reflective Silver Liquid Mercury Page
          vec3 silverBase = vec3(0.90, 0.91, 0.93);
          vec3 darkGrayValleys = vec3(0.18, 0.20, 0.23);
          // Highlight curves, creating rich mercury reflections
          vec3 metalColor = mix(darkGrayValleys, silverBase, diffuse + fresnel * 0.5);
          metalColor += vec3(specular * 2.2); // Powerful specular reflection intensity boost
          
          // 2. DARK MODE: Luminescent Topology Grids
          vec3 darkBase = vec3(0.02, 0.02, 0.03);
          
          // Mathematical contour line structure: creates sharp glowing topographic rings
          float contourWidth = 0.006;
          float contours = sin(h * 38.0);
          float contourLine = smoothstep(1.0 - contourWidth * 50.0, 1.0, 1.0 - abs(contours));
          
          // Ambient dynamic crest glow along wave peaks
          float peakGlow = smoothstep(0.0, 0.18, h);
          float crestGlow = contourLine * 0.85 + peakGlow * 0.55;
          
          // Dynamic luminescent white-slate color profile
          vec3 glowColor = mix(vec3(0.35, 0.42, 0.52), vec3(0.95, 0.97, 1.00), peakGlow);
          vec3 darkColor = mix(darkBase, glowColor, crestGlow);
          
          // Final composite blend based on Light/Dark active mode
          vec3 color = mix(darkColor, metalColor, uIsLight);
          
          gl_FragColor = vec4(color, 1.0);
        }
      `;

      material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uScrollVelocity: { value: 0 },
          uIsLight: { value: theme === "light" ? 1.0 : 0.0 }
        }
      });

      materialRef.current = material;

      const geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const delta = clock.getDelta();
        
        if (material) {
          material.uniforms.uTime.value += delta;
          const currentVelocity = material.uniforms.uScrollVelocity.value;
          material.uniforms.uScrollVelocity.value = currentVelocity * 0.93;
        }

        renderer?.render(scene, camera);
      };

      animate();

      const resizeObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
          const { width, height } = entry.contentRect;
          renderer?.setSize(width, height, false);
        }
      });
      resizeObserver.observe(canvas.parentElement || canvas);

      return () => {
        resizeObserver.disconnect();
        geometry.dispose();
        material?.dispose();
        renderer?.dispose();
      };
    };

    const cleanupThree = setupThree();

    // Scroll tracker
    let lastY = window.scrollY;
    const scrollTracker = () => {
      const currentY = window.scrollY;
      const velocity = Math.abs(currentY - lastY) * 0.03;
      
      if (material) {
        material.uniforms.uScrollVelocity.value = Math.min(velocity, 3.5);
      }
      
      lastY = currentY;
    };

    window.addEventListener("scroll", scrollTracker, { passive: true });

    return () => {
      ctx.revert();
      if (mouseMoveHandler) {
        window.removeEventListener("mousemove", mouseMoveHandler);
      }
      if (cleanupThree) cleanupThree();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", scrollTracker);
    };
  }, []);

  // Update active section highlight based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;

      const profilePos = profileRef.current?.offsetTop || 0;
      const portfolioPos = portfolioRef.current?.offsetTop || 0;
      const journeyPos = journeyRef.current?.offsetTop || 0;
      const foundationPos = foundationRef.current?.offsetTop || 0;

      if (scrollPos >= foundationPos - 40) {
        setActiveSection("foundation");
      } else if (scrollPos >= journeyPos - 40) {
        setActiveSection("journey");
      } else if (scrollPos >= portfolioPos - 40) {
        setActiveSection("portfolio");
      } else if (scrollPos >= profilePos - 40) {
        setActiveSection("profile");
      } else {
        setActiveSection("hero");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync theme changes with ThreeJS shader inputs
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uIsLight.value = theme === "light" ? 1.0 : 0.0;
    }
  }, [theme]);

  // Navigate to explicit anchors with smooth tracking offset adjustments
  const handleNavigate = (sectionId: string) => {
    let targetRef;
    if (sectionId === "hero") targetRef = heroRef;
    if (sectionId === "profile") targetRef = profileRef;
    if (sectionId === "portfolio") targetRef = portfolioRef;
    if (sectionId === "journey") targetRef = journeyRef;
    if (sectionId === "foundation") targetRef = foundationRef;
    if (sectionId === "contact") targetRef = contactRef;

    if (targetRef && targetRef.current) {
      const offsetTop = targetRef.current.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  useEffect(() => {
    if (toastNotice) {
      const timer = setTimeout(() => setToastNotice(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toastNotice]);

  return (
    <div className={`min-h-screen transition-colors duration-500 flex flex-col font-sans ${
      theme === "light" 
        ? "bg-[#F5F6F8] text-[#111111] selection:bg-black selection:text-white" 
        : "bg-[#0A0A0A] text-[#e5e2e1] selection:bg-white selection:text-black"
    }`}>
      
      {/* Top Navigation Panel */}
      <TopNavBar 
        onInquireClick={() => setInquireOpen(true)} 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
      />

      {/* Main Core Body */}
      <main className="flex-grow pt-20">
        
        {/* SECTION 1 — HERO */}
        <section 
          ref={heroRef}
          className={`min-h-screen flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto px-6 py-12 gap-12 border-b transition-colors duration-500 ${
            theme === "light" ? "border-neutral-200" : "border-[#444748]"
          }`}
          id="hero"
        >
          <div className="w-full lg:w-1/2 space-y-8 text-left">
            <div className="space-y-4">
              <span className="text-[11px] font-extrabold text-[#8e9192] tracking-[0.25em] uppercase block font-sans">
                CHIEF ENGINEERING & PROJECT MANAGEMENT OFFICER
              </span>
              <h1 className={`text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter uppercase leading-[0.95] font-sans flex flex-wrap select-none overflow-hidden pb-1 ${
                theme === "light" ? "text-black" : "text-white"
              }`} id="hero-headline">
                {"Building Infrastructure | That Shapes Nations.".split(" ").map((word, idx) => (
                  <span key={idx} className="inline-block mr-3 overflow-hidden pb-1">
                    <span className="inline-block hero-char origin-bottom">
                      {word}
                    </span>
                  </span>
                ))}
              </h1>
              <p className={`font-serif text-lg leading-relaxed ${
                theme === "light" ? "text-neutral-700" : "text-neutral-300"
              }`}>
                21 years of delivering multibillion-dollar capital programs in aviation and infrastructure across Saudi Arabia — on time, within budget, and built for the long term.
              </p>
            </div>
            
            {/* Action Call-to-actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => handleNavigate("portfolio")}
                className={`px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest transition-all duration-300 ${
                  theme === "light"
                    ? "bg-black text-white hover:bg-neutral-800"
                    : "bg-white text-black hover:bg-neutral-200"
                }`}
                id="hero-cta-portfolio"
              >
                View My Work →
              </button>
              <button
                onClick={handleDownloadCV}
                className={`px-6 py-3.5 text-xs font-semibold uppercase tracking-widest transition-all duration-300 border flex items-center gap-2 ${
                  theme === "light"
                    ? "border-neutral-400 text-neutral-800 hover:border-black hover:text-black bg-white"
                    : "border-neutral-700 text-[#c4c7c8] hover:border-white hover:text-white bg-[#121212]"
                }`}
                id="hero-cta-cv"
              >
                <Download className="w-4 h-4" />
                Download CV
              </button>
            </div>
          </div>

          {/* Graphical Stacking/Oversight Portals & Gritty Executive Headshot Portrait */}
          <div className="w-full lg:w-1/2 h-[520px] relative select-none flex items-center justify-center">
            
            {/* Prominent High-Contrast Executive Headshot Portrait Container */}
            <div className={`hero-card relative w-[310px] h-[410px] border p-2 z-30 shadow-2xl transition-all ${
              theme === "light" ? "border-black/35 bg-white" : "border-white/20 bg-neutral-950"
            }`}>
              <div className={`absolute inset-x-0 top-0 z-10 p-2.5 flex justify-between font-mono text-[8px] border-b ${
                theme === "light" 
                  ? "bg-white/90 text-neutral-800 border-neutral-300" 
                  : "bg-black/80 text-neutral-400 border-neutral-800/65"
              }`}>
                <span>EXEC-CPMO / DIGITAL SYST</span>
                <span>RIYADH, SAUDI ARABIA</span>
              </div>
              <div className="w-full h-full overflow-hidden relative grayscale contrast-125 brightness-95">
                <img 
                  alt="Eng. Waleed A. Al Dayel Portfolio Headshot" 
                  src="https://i.imgur.com/CeThbwQ.png"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" 
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 z-10">
                <p className="text-[10px] text-white tracking-widest font-mono uppercase leading-tight font-extrabold text-center">
                  ENG. WALEED A. AL DAYEL
                </p>
              </div>
              <div className="absolute inset-0 pointer-events-none border border-neutral-600/25 m-4 border-dashed" />
            </div>

            {/* Absolute Stacking Technical Cards */}
            {/* Absolute Card 1: Airfield Systems / Runway Blueprint */}
            <div className={`hero-card absolute top-4 left-[2%] w-[190px] h-[130px] border overflow-hidden z-10 shadow-xl transition-all ${
              theme === "light" ? "border-neutral-350 bg-neutral-100" : "border-neutral-850 bg-neutral-950"
            }`}>
              <div className="absolute top-1 left-2 text-[7px] font-mono tracking-widest text-neutral-400 z-10">
                AIRSPACE/RUNWAY OVERLAY KKIA
              </div>
              <img 
                alt="Runways Airside map" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQgwHxZC3hey7X3G1V1VEEK1BeozxKHb0x5up9F65-35WaOyc_xwB4rx-bpn79d1gDdJV-77nhhVmiDKzZQGXBnE0d9TUsfUEjmD12ceZCoRwesJ-ZVZXdRhEqoqbJmfV_bge_9FD26HKYVB8x3SdNq8ibqM5AA8bbCn0V5TxGieL6MD-euINBHI4bjSnBeNWuCKsKc-Q4E0CVmlLLXE3LhU6EF-Q2ekwjIY3YnswWKFqLNwAbV5pUTeQ_AHKLV0dRU0kvACVPgfTn"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-35 brightness-[0.6] contrast-120" 
              />
            </div>

            {/* Absolute Card 2: Regional Water infrastructure scheme */}
            <div className={`hero-card absolute bottom-4 right-[2%] w-[210px] h-[140px] border overflow-hidden z-20 shadow-xl transition-all ${
              theme === "light" ? "border-neutral-400 bg-neutral-100" : "border-neutral-800 bg-neutral-950"
            }`}>
              <div className="absolute top-1 left-2 text-[7px] font-mono tracking-widest text-neutral-400 z-10">
                MUNICIPAL UTILITIES CENTRAL CLUSTER
              </div>
              <img 
                alt="Municipal Water Fluid Net Blueprint" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaGK9KDBK1eMuswOlwWe_uMIa3MpaKMDnT_SOQyDx3CsQDW5swblpr9dxOglgleb4Rjv8wGX1N-ujIG7OADD8tYf9tFX97Z7GnDnk6BrvWSzriUgTgpAy4cs8k4FWGLRASvgpu4FIEAFXjxjpMi_lFgX8yAtbp6pHygTo447feIgVv3Q4VoopkY7-5Y8MVcrnYvgPMIIHmeLdM8F0iG9Ir3OUVdLLmkYrBYqsovz6uMR4I3hf0cTbZIKzv0WDTRIPslOAxGXgs2QXF"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-35 brightness-[0.6] contrast-120" 
              />
            </div>
          </div>
        </section>


        {/* SECTION 2 — METRICS STRIP */}
        <section 
          className={`max-w-7xl mx-auto px-6 py-12 border-b transition-colors duration-500 ${
            theme === "light" ? "border-neutral-200" : "border-[#444748]"
          }`} 
          id="metrics-strip"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {METRICS_DATA.map((metric) => (
              <div 
                key={metric.id} 
                onClick={() => setSelectedMetric(metric)}
                className="text-left group cursor-pointer border-l-2 border-transparent hover:border-[#8e9192] pl-3 transition-all"
                id={`metrics-cell-${metric.id}`}
              >
                <div className={`text-4xl sm:text-5xl font-black font-sans tracking-tighter leading-none mb-1 transition-colors ${
                  theme === "light" ? "text-black group-hover:text-neutral-800" : "text-white group-hover:text-neutral-200"
                }`}>
                  {metric.value}
                </div>
                <p className={`text-xs font-semibold uppercase tracking-wider font-sans leading-tight ${
                  theme === "light" ? "text-neutral-600" : "text-[#8e9192]"
                }`}>
                  {metric.title}
                </p>
                <span className="text-[9px] font-mono text-neutral-500 block uppercase tracking-widest mt-1">
                  View Detail →
                </span>
              </div>
            ))}
          </div>
        </section>


        {/* SECTION 3 — EXECUTIVE PROFILE */}
        <section 
          ref={profileRef}
          className={`relative py-24 px-6 scroll-mt-20 overflow-hidden transition-colors duration-500 border-b ${
            theme === "light" ? "bg-white border-neutral-200" : "bg-[#0e0e0e] border-[#444748]"
          }`} 
          id="profile"
        >
          {/* Subtle fluid wave background layer */}
          <canvas 
            ref={profileCanvasRef} 
            className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 opacity-100"
          />
          
          <div className="relative z-10 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
              
              {/* Profile headings with premium reflective card layer */}
              <div 
                className={`lg:col-span-5 p-8 border rounded-none backdrop-blur-md shadow-2xl transition-all duration-300 relative z-10 ${
                  theme === "light" 
                    ? "bg-white/90 border-neutral-300/80 shadow-black/5" 
                    : "bg-[#0A0A0B]/85 border-[#2E3031] shadow-black/85"
                }`} 
                id="profile-heading"
              >
                <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.3em] uppercase block font-sans mb-3">
                  03 // EXECUTIVE BRAND
                </span>
                <h2 className={`text-3xl sm:text-4xl font-black uppercase tracking-tight leading-[1.05] ${
                  theme === "light" ? "text-black" : "text-white"
                }`}>
                  Engineering leader.<br />
                  Strategic thinker.<br />
                  Nation builder.
                </h2>
              </div>

              {/* Profile narrative body inside high-contrast protective glass container */}
              <div 
                className={`lg:col-span-7 p-8 border rounded-none backdrop-blur-md shadow-2xl transition-all duration-300 relative z-10 space-y-6 ${
                  theme === "light" 
                    ? "bg-white/90 border-neutral-300/80 shadow-black/5" 
                    : "bg-[#0A0A0B]/85 border-[#2E3031] shadow-black/85"
                }`}
              >
                <p className={`font-serif text-lg leading-relaxed ${
                  theme === "light" ? "text-neutral-800" : "text-neutral-300"
                }`}>
                  Eng. Waleed A. Al Dayel is a visionary civil engineering executive with over 21 years of multi-billion dollar capital program governance, directing the physical landmarks and infrastructure systems that frame Saudi Arabia's future.
                </p>
                <p className={`font-serif text-base leading-relaxed ${
                  theme === "light" ? "text-neutral-700" : "text-neutral-400"
                }`}>
                  He drives excellence by integrating absolute financial oversight, detailed operational manuals (PMM v2.6), and cutting-edge Project Management Information Systems (PMIS). This structured alignment accelerates average program execution timelines by 30% while ensuring complete international compliance.
                </p>
                <p className={`font-serif text-base leading-relaxed ${
                  theme === "light" ? "text-neutral-700" : "text-neutral-400"
                }`}>
                  Currently championing macro-scale aviation expansions, high-load airside runways, smart city telemetry twins, and environmental wastewater utilities in Riyadh, establishing the core foundations supporting Saudi Vision 2030.
                </p>

                {/* Resposive raw competency chips */}
                <div className="pt-6 space-y-3 relative z-20">
                  <span className="text-[10px] font-mono text-neutral-450 uppercase tracking-widest block font-bold dark:text-neutral-300">
                    Interactive Portfolio Skills & Toolkits:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {COMPETENCY_BADGES.map((comp) => (
                      <button
                        key={comp}
                        onMouseEnter={() => setHoveredCompetency(comp)}
                        onMouseLeave={() => setHoveredCompetency(null)}
                        onClick={() => setHoveredCompetency(hoveredCompetency === comp ? null : comp)}
                        className={`px-3 py-1.5 border transition-all text-[10px] uppercase font-mono tracking-wider text-left ${
                          hoveredCompetency === comp 
                            ? theme === "light"
                              ? "bg-black text-white border-black font-semibold"
                              : "bg-white text-black border-white font-semibold"
                            : theme === "light"
                              ? "bg-neutral-150 border-neutral-300 text-neutral-800 hover:border-black hover:text-black"
                              : "bg-neutral-900 border-[#444748] text-neutral-300 hover:border-white hover:text-white"
                        }`}
                        id={`competency-chip-${comp.replace(/\s+/g, "-").toLowerCase()}`}
                      >
                        {comp}
                      </button>
                    ))}
                  </div>

                  {/* Interactive definitions panel with extreme legibility assurance */}
                  <div className={`mt-4 h-16 flex items-center px-4 py-3 relative overflow-hidden transition-all border ${
                    theme === "light"
                      ? "bg-[#F9FAFB] border-neutral-300 text-[#111111]"
                      : "bg-[#141416]/95 border-[#2E3031]"
                  }`}>
                    {hoveredCompetency ? (
                      <div>
                        <span className="text-[9px] text-[#8e9192] uppercase font-bold tracking-widest block font-mono leading-none">
                          {hoveredCompetency} Detail:
                        </span>
                        <p className={`text-xs font-mono leading-tight mt-1 ${
                          theme === "light" ? "text-black font-semibold" : "text-white"
                        }`}>
                          {COMPETENCY_DEFINITIONS[hoveredCompetency]}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-neutral-450 font-mono italic dark:text-neutral-400">
                        * Select or hover over any professional competence brick above to analyze corporate implementations and structural governance impact.
                      </p>
                    )}
                  </div>
                </div>

              </div>

            </div>
          </div>
        </section>


        {/* SECTION 4 — SIGNATURE PROJECTS (Click inline expanders + Custom trajectory mouse preview) */}
        <section 
          ref={portfolioRef} 
          className={`max-w-7xl mx-auto px-6 py-24 scroll-mt-20 border-b transition-colors duration-500 ${
            theme === "light" ? "border-neutral-200" : "border-[#444748]"
          }`} 
          id="portfolio"
        >
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.3em] uppercase block mb-1 font-sans">
                04 // PORTFOLIO ARCHIVES
              </span>
              <h2 className={`text-3xl font-black uppercase tracking-tight ${
                theme === "light" ? "text-black" : "text-white"
              }`}>
                Signature Projects
              </h2>
            </div>
            <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest sm:text-right">
              * Tap row for detailed Challenge → Actions → Outcome
            </p>
          </div>

          <div className={`flex flex-col border-t ${
            theme === "light" ? "border-neutral-200" : "border-[#444748]"
          }`}>
            {PROJECTS_DATA.map((project) => {
              const isExpanded = expandedProject === project.id;
              
              return (
                <div key={project.id} className="flex flex-col">
                  {/* Primary Row Grid Link */}
                  <div
                    onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      if (floatingPreviewRef.current) {
                        gsap.to(floatingPreviewRef.current, {
                          clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
                          opacity: 0.95,
                          scale: 1,
                          duration: 0.45,
                          ease: "power3.out"
                        });
                      }
                      if (cursorRingRef.current) {
                        gsap.to(cursorRingRef.current, {
                          scale: 1.5,
                          borderColor: theme === "light" ? "rgba(0,0,0,1)" : "rgba(255,255,255,1)",
                          backgroundColor: theme === "light" ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.1)",
                          duration: 0.25
                        });
                      }
                    }}
                    onMouseLeave={() => {
                      setHoveredProject(null);
                      if (floatingPreviewRef.current) {
                        gsap.to(floatingPreviewRef.current, {
                          clipPath: "polygon(15% 15%, 85% 15%, 85% 85%, 15% 85%)",
                          opacity: 0,
                          scale: 0.75,
                          duration: 0.35,
                          ease: "power3.inOut"
                        });
                      }
                      if (cursorRingRef.current) {
                        gsap.to(cursorRingRef.current, {
                          scale: 1,
                          borderColor: theme === "light" ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.4)",
                          backgroundColor: "transparent",
                          duration: 0.25
                        });
                      }
                    }}
                    className={`py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 cursor-pointer group px-4 transition-all duration-300 border-b ${
                      isExpanded 
                        ? theme === "light" ? "bg-white border-black" : "bg-[#141414] border-white"
                        : theme === "light" ? "border-neutral-200 hover:bg-white" : "border-[#444748] hover:bg-[#121212]"
                    }`}
                    id={`project-row-${project.id}`}
                  >
                    {/* Numeric indicator */}
                    <div className={`text-2xl sm:text-3xl font-extrabold font-mono w-12 transition-colors duration-300 ${
                      isExpanded 
                        ? "text-neutral-900 dark:text-white" 
                        : theme === "light" ? "text-neutral-300 group-hover:text-black" : "text-neutral-600 group-hover:text-white"
                    }`}>
                      {project.num}
                    </div>

                    {/* Left text summaries */}
                    <div className="flex-grow max-w-2xl">
                      <h3 className={`text-xl sm:text-2xl font-black font-sans tracking-tight leading-tight group-hover:translate-x-1 transition-transform duration-300 ${
                        theme === "light" ? "text-neutral-900" : "text-white"
                      }`}>
                        {project.title}
                      </h3>
                      <p className={`text-sm italic font-serif leading-relaxed mt-2 ${
                        theme === "light" ? "text-neutral-600" : "text-neutral-300"
                      }`}>
                        {project.description}
                      </p>
                      <p className="text-[10px] text-[#8e9192] font-semibold uppercase tracking-wider block mt-2.5 font-sans">
                        {project.scale}
                      </p>
                    </div>

                    {/* Expanding visual state anchors */}
                    <div className="flex items-center gap-6 self-end md:self-auto">
                      <div className={`w-36 h-20 overflow-hidden hidden sm:block relative border ${
                        theme === "light" ? "bg-neutral-150 border-neutral-300" : "bg-neutral-950 border-[#444748]"
                      }`}>
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-[8px] tracking-widest font-mono text-white font-bold uppercase">
                            {isExpanded ? "[ CLOSE ]" : "[ EXPAND ]"}
                          </span>
                        </div>
                      </div>
                      
                      {/* Rotating Chevron toggle */}
                      <div className={`w-10 h-10 border rounded-none flex items-center justify-center transition-all ${
                        isExpanded
                          ? theme === "light" ? "border-black bg-black text-white" : "border-white bg-white text-black"
                          : theme === "light" ? "border-neutral-300 bg-neutral-100 text-black hover:bg-black hover:text-white" : "border-neutral-850 bg-neutral-950 text-white hover:bg-white hover:text-black"
                      }`}>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* RESTURED EXPANDABLE SECTION (Challenge → Actions → Outcome) */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.45, ease: "easeInOut" }}
                        className={`overflow-hidden border-b ${
                          theme === "light" ? "bg-[#F9FAFB] border-neutral-300" : "bg-[#0E0E0E] border-neutral-800"
                        }`}
                      >
                        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                          
                          {/* Challenge Panel */}
                          <div className="lg:col-span-4 space-y-3">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-3.5 bg-red-500 inline-block rounded-none" />
                              <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.15em] ${
                                theme === "light" ? "text-neutral-900" : "text-white"
                              }`}>
                                Challenge
                              </h4>
                            </div>
                            <p className={`font-serif text-sm leading-relaxed ${
                              theme === "light" ? "text-neutral-700" : "text-neutral-300"
                            }`}>
                              {project.challenge}
                            </p>
                          </div>

                          {/* Strategic Actions Panel */}
                          <div className="lg:col-span-4 space-y-3">
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-3.5 bg-blue-500 inline-block rounded-none" />
                              <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.15em] ${
                                theme === "light" ? "text-neutral-900" : "text-white"
                              }`}>
                                Executive Actions
                              </h4>
                            </div>
                            <ul className="space-y-2">
                              {project.actions?.map((act, idx) => (
                                <li key={idx} className="flex gap-2 items-start text-xs leading-relaxed font-mono">
                                  <span className="text-[#8e9192] shrink-0 font-bold">▸</span>
                                  <span className={theme === "light" ? "text-neutral-700" : "text-neutral-300"}>{act}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Quantified Outcome display Card */}
                          <div className={`lg:col-span-4 space-y-3 p-5 border ${
                            theme === "light" ? "bg-white border-neutral-200" : "bg-[#141414] border-neutral-800"
                          }`}>
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-3.5 bg-emerald-500 inline-block rounded-none" />
                              <h4 className={`text-xs font-mono font-bold uppercase tracking-[0.15em] ${
                                theme === "light" ? "text-neutral-950" : "text-neutral-200"
                              }`}>
                                Outcome
                              </h4>
                            </div>
                            <p className="text-base sm:text-lg font-black font-sans uppercase tracking-normal leading-snug text-emerald-500">
                              {project.outcome}
                            </p>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>


        {/* SECTION 5 — CAREER TIMELINE */}
        <section 
          ref={journeyRef} 
          className="max-w-7xl mx-auto px-6 py-24 scroll-mt-20 border-b border-transparent" 
          id="journey"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Timeline Left block */}
            <div className="space-y-12">
              <div id="milestones-heading">
                <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.3em] uppercase block mb-1 font-sans">
                  05 // CAREER INTEGRATIONS
                </span>
                <h2 className={`text-3xl font-black uppercase tracking-tight ${
                  theme === "light" ? "text-black" : "text-white"
                }`}>
                  Career Timeline
                </h2>
              </div>

              {/* Vertical Chronological list */}
              <div className={`relative pl-8 space-y-8 border-l ${
                theme === "light" ? "border-neutral-300" : "border-[#444748]"
              }`}>
                {MILESTONES_DATA.map((milestone) => {
                  const isExpandable = milestone.id === "m_01" || milestone.id === "m_02" || milestone.id === "m_03";
                  const isCurrentExpanded = isExpandable && expandedMilestone === milestone.id;
                  
                  return (
                    <div 
                      key={milestone.id}
                      onClick={() => {
                        if (isExpandable) {
                          setExpandedMilestone(isCurrentExpanded ? null : milestone.id);
                        } else {
                          setToastNotice(`${milestone.title} logged concisely as requested.`);
                        }
                      }}
                      className={`relative cursor-pointer group p-4 border border-transparent transition-all duration-300 ${
                        theme === "light"
                          ? "bg-white hover:border-neutral-200"
                          : "bg-neutral-900/30 hover:border-neutral-800"
                      }`}
                      id={`milestone-item-${milestone.id}`}
                    >
                      {/* Anchor Timeline Ring dot */}
                      <div className={`absolute -left-[38px] top-5 w-3.5 h-3.5 border-2 transition-all rounded-none ${
                        isCurrentExpanded 
                          ? theme === "light" ? "bg-black border-black" : "bg-white border-white"
                          : theme === "light" ? "bg-[#F5F6F8] border-neutral-300 group-hover:border-black" : "bg-[#0A0A0A] border-[#444748] group-hover:border-white"
                      }`} />

                      <span className="text-[10px] font-mono font-bold text-[#8e9192] uppercase tracking-[0.15em] block leading-none">
                        {milestone.years}
                      </span>
                      
                      <div className="flex justify-between items-center mt-2.5">
                        <h4 className={`text-base sm:text-lg font-bold font-sans uppercase tracking-tight leading-tight ${
                          theme === "light" ? "text-black" : "text-white"
                        }`}>
                          {milestone.title}
                        </h4>
                        
                        {isExpandable ? (
                          <span className="text-[9px] text-[#8e9192] uppercase tracking-widest font-mono">
                            {isCurrentExpanded ? "[CLOSE]" : "[EXPAND SUMMARY]"}
                          </span>
                        ) : (
                          <span className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">
                            [ CONCISE ROLE ]
                          </span>
                        )}
                      </div>

                      <p className={`font-serif text-sm mt-3 leading-relaxed ${
                        theme === "light" ? "text-[#444444]" : "text-neutral-400"
                      }`}>
                        {milestone.description}
                      </p>

                      {/* Expandable Project summaries (Top 3 roles only) */}
                      {isExpandable && (
                        <AnimatePresence>
                          {isCurrentExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className={`overflow-hidden mt-4 pt-4 border-t space-y-3 ${
                                theme === "light" ? "border-neutral-200" : "border-neutral-800"
                              }`}
                            >
                              <span className="text-[9px] font-extrabold text-[#8e9192] uppercase tracking-wider block font-mono">
                                Verified Project Summaries / Milestones:
                              </span>
                              <div className="space-y-2">
                                {milestone.achievements.map((ach, idx) => (
                                  <div key={idx} className={`flex gap-2.5 items-start text-xs p-3 border transition-all ${
                                    theme === "light"
                                      ? "text-black bg-neutral-100/40 border-neutral-250"
                                      : "text-neutral-200 bg-[#161616] border-neutral-800"
                                  }`}>
                                    <CornerDownRight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8e9192]" />
                                    <span className="font-mono">{ach}</span>
                                  </div>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}

                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 6 — EDUCATION & CREDENTIALS */}
            <div 
              ref={foundationRef} 
              className="space-y-12 scroll-mt-20" 
              id="foundation"
            >
              <div>
                <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.3em] uppercase block mb-1 font-sans">
                  06 // INTELLECTUAL FOUNDATION
                </span>
                <h2 className={`text-3xl font-black uppercase tracking-tight ${
                  theme === "light" ? "text-black" : "text-white"
                }`}>
                  Academic Credentials
                </h2>
              </div>

              {/* Two Column Grid layout */}
              <div className="space-y-6">
                
                {/* Academic Degree Cards */}
                {ACADEMIC_CREDENTIALS.map((cred, idx) => (
                  <div 
                    key={idx}
                    className={`p-6 border transition-all duration-300 ${
                      theme === "light" ? "bg-white border-neutral-250 hover:border-black" : "bg-neutral-900 border-[#444748] hover:border-white"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-3">
                      <div>
                        <span className="text-[9px] font-mono text-neutral-400 uppercase tracking-widest block font-bold leading-none mb-1">
                          NATIVE CREDENTIAL
                        </span>
                        <h4 className={`text-base sm:text-lg font-black uppercase font-sans tracking-tight leading-tight ${
                          theme === "light" ? "text-black" : "text-white"
                        }`}>
                          {cred.degree}
                        </h4>
                      </div>
                      <span className="text-xs font-mono font-bold bg-neutral-950 border border-neutral-800 text-white px-2.5 py-1 whitespace-nowrap">
                        {cred.school} • {cred.year}
                      </span>
                    </div>
                    <p className={`font-serif text-sm leading-relaxed ${
                      theme === "light" ? "text-neutral-700" : "text-neutral-400"
                    }`}>
                      {cred.detail}
                    </p>
                  </div>
                ))}

                {/* Executive Wharton Grid Ledger */}
                <div className={`p-6 border space-y-5 ${
                  theme === "light" ? "bg-white border-neutral-250" : "bg-neutral-900 border-[#444748]"
                }`}>
                  <div className="border-b pb-3 flex justify-between items-center">
                    <span className="text-[10px] font-extrabold text-[#8e9192] tracking-widest uppercase block font-sans">
                      Executive Programs Grid Ledger
                    </span>
                    <span className="text-[9px] text-[#8e9192] font-mono block">
                      IVY LEAGUE & FIRST-TIER PRESTIGE
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {EXECUTIVE_PROGRAMS.map((prog, idx) => (
                      <div 
                        key={idx}
                        className={`p-4 border transition-all duration-300 flex justify-between items-center sm:gap-6 gap-3 ${
                          theme === "light" 
                            ? "bg-neutral-50 hover:bg-neutral-100 border-neutral-200 hover:border-black" 
                            : "bg-[#181818] hover:bg-[#1f1f1f] border-[#444748] hover:border-neutral-400"
                        }`}
                      >
                        <div>
                          <h5 className={`text-xs sm:text-sm font-bold uppercase tracking-tight ${
                            theme === "light" ? "text-neutral-900" : "text-white"
                          }`}>
                            {prog.title}
                          </h5>
                          <span className="text-[9px] text-[#8e9192] uppercase font-mono tracking-wider">
                            {prog.school}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-neutral-500 font-extrabold tracking-widest uppercase whitespace-nowrap">
                          {prog.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>


        {/* SECTION 7 — CONTACT */}
        <section 
          ref={contactRef}
          className={`py-24 border-t transition-colors duration-500 max-w-7xl mx-auto px-6 ${
            theme === "light" ? "bg-white border-neutral-200" : "bg-[#0c0c0c] border-[#444748]"
          }`} 
          id="contact"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Header and Corporate metadata grids */}
            <div className="lg:col-span- così space-y-6 lg:col-span-5 text-left">
              <span className="text-[10px] font-bold text-[#8e9192] tracking-[0.3em] uppercase block font-sans">
                07 // SECURE COMMUNICATION PORT DEV
              </span>
              <h2 className={`text-4xl font-extrabold uppercase tracking-tight leading-[1.05] ${
                theme === "light" ? "text-black" : "text-white"
              }`}>
                {CONTACT_METADATA.heading}
              </h2>
              <p className={`font-serif text-base leading-relaxed ${
                theme === "light" ? "text-neutral-700" : "text-neutral-300"
              }`}>
                {CONTACT_METADATA.subtext}
              </p>

              {/* Verified Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-y py-6 border-neutral-800">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                    SECURED INBOX MAIL
                  </span>
                  <a 
                    href={`mailto:${CONTACT_METADATA.email}`}
                    className={`text-sm font-sans tracking-tight block font-semibold hover:underline ${
                      theme === "light" ? "text-neutral-900" : "text-white"
                    }`}
                  >
                    {CONTACT_METADATA.email}
                  </a>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                    SECURED TELEPHONE POINT
                  </span>
                  <a 
                    href={`tel:${CONTACT_METADATA.tel.replace(/\s+/g, "")}`}
                    className={`text-sm font-sans tracking-tight block font-semibold hover:underline ${
                      theme === "light" ? "text-neutral-900" : "text-white"
                    }`}
                  >
                    {CONTACT_METADATA.tel}
                  </a>
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">
                    HEADQUARTERS STATION
                  </span>
                  <span className={`text-sm font-sans tracking-tight block font-semibold ${
                    theme === "light" ? "text-neutral-900" : "text-white"
                  }`}>
                    {CONTACT_METADATA.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Premium client-side message dispatcher */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSendMessage} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest font-semibold block mb-1">
                      Your Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Director General"
                      className={`w-full p-3 font-mono text-xs border rounded-none transition-all outline-none ${
                        theme === "light"
                          ? "bg-neutral-50 border-neutral-300 focus:border-black text-black"
                          : "bg-neutral-900 border-[#444748] focus:border-white text-white"
                      }`}
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest font-semibold block mb-1">
                      Secure Mail Gateway *
                    </label>
                    <input 
                      type="email" 
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="address@domain.gov"
                      className={`w-full p-3 font-mono text-xs border rounded-none transition-all outline-none ${
                        theme === "light"
                          ? "bg-neutral-50 border-neutral-300 focus:border-black text-black"
                          : "bg-neutral-900 border-[#444748] focus:border-white text-white"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest font-semibold block mb-1">
                    Confidential Briefing Message *
                  </label>
                  <textarea 
                    rows={4}
                    required
                    value={contactForm.msg}
                    onChange={(e) => setContactForm({ ...contactForm, msg: e.target.value })}
                    placeholder="Provide secure program requirements or scheduling parameters..."
                    className={`w-full p-3 font-mono text-xs border rounded-none transition-all outline-none ${
                      theme === "light"
                        ? "bg-neutral-50 border-neutral-300 focus:border-black text-black"
                        : "bg-neutral-900 border-[#444748] focus:border-white text-white"
                    }`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sendingForm}
                  className={`w-full py-4 text-xs font-mono font-extrabold uppercase tracking-widest transition-all ${
                    sendingForm
                      ? "opacity-60 cursor-not-allowed bg-neutral-600 text-white"
                      : theme === "light"
                        ? "bg-black text-white hover:bg-neutral-800"
                        : "bg-white text-black hover:bg-neutral-200"
                  }`}
                >
                  {sendingForm ? "DISPATCHING ENCRYPTED DATA..." : "SECURE DISPATCH SIGNAL"}
                </button>
              </form>
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className={`w-full transition-colors duration-500 border-t py-10 px-6 ${
        theme === "light" ? "bg-white border-neutral-200 text-neutral-500" : "bg-[#0e0e0e] border-[#444748] text-[#8e9192]"
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2" id="footer-brand">
            <span className={`text-xs font-bold uppercase tracking-widest ${
              theme === "light" ? "text-black" : "text-white"
            }`}>
              ENG. WALEED AL DAYEL EXECUTIVE SECURE DATABASE
            </span>
          </div>

          <div className="flex flex-wrap gap-6 text-xs uppercase tracking-widest font-bold">
            <button 
              onClick={() => setToastNotice("Privacy standard RAC-SEC-2026 is fully active under Riyadh Airports Company systems.")}
              className={`transition-colors ${theme === "light" ? "hover:text-black" : "hover:text-white"}`}
              id="privacy-trigger"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setToastNotice("Terms of Service is declared active under national civil aviation legal standards.")}
              className={`transition-colors ${theme === "light" ? "hover:text-black" : "hover:text-white"}`}
              id="terms-trigger"
            >
              Terms of Service
            </button>
            <button 
              onClick={() => setToastNotice("The Executive PMO briefing dossier is restricted to approved government wealth delegations.")}
              className={`transition-colors ${theme === "light" ? "hover:text-black" : "hover:text-white"}`}
              id="briefing-trigger"
            >
              Executive Briefing
            </button>
          </div>

          <div className="text-[10px] text-neutral-500 font-mono text-center md:text-right">
            © 2026 ENG. WALEED AL DAYEL — CHIEF PMO. ALL RIGHTS RESERVED.
          </div>

        </div>
      </footer>

      {/* DRAWERS & MODALS */}
      <InquireModal 
        isOpen={inquireOpen} 
        onClose={() => setInquireOpen(false)} 
        theme={theme}
      />

      <MetricDrawer 
        metric={selectedMetric} 
        onClose={() => setSelectedMetric(null)} 
        theme={theme}
      />

      {/* Global follow cursor ring */}
      <div 
        ref={cursorRingRef}
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-50 mix-blend-difference hidden md:block ${
          theme === "light" ? "border-black/50" : "border-white/50"
        }`}
        style={{ transform: "translate3d(-50%, -50%, 0)" }}
      />

      {/* Trailing floating dynamic preview matching Awwwards design layout */}
      <div 
        ref={floatingPreviewRef}
        className={`fixed top-0 left-0 pointer-events-none z-45 w-[310px] h-[190px] border overflow-hidden opacity-0 scale-75 select-none hidden md:block ${
          theme === "light" ? "border-neutral-300 bg-white" : "border-neutral-700 bg-neutral-950"
        }`}
        style={{ 
          clipPath: 'polygon(15% 15%, 85% 15%, 85% 85%, 15% 85%)', 
          transform: "translate3d(0, 0, 0)",
          backfaceVisibility: "hidden"
        }}
      >
        <div ref={floatingPreviewInnerRef} className="w-full h-full relative" style={{ transformStyle: "preserve-3d" }}>
          <img 
            src={hoveredProject?.imageUrl || undefined} 
            alt="Dynamic portfolio preview" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-5">
            <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest block mb-0.5">
              {hoveredProject?.sectorName || "AVIATION"} SYSTEM PROTOCOL
            </span>
            <span className="text-sm font-bold text-white uppercase tracking-tight font-sans">
              {hoveredProject?.title || ""}
            </span>
          </div>
        </div>
      </div>

      {/* Dynamic simulated toast notifications */}
      {toastNotice && (
        <div className={`fixed bottom-6 right-6 z-[60] max-w-sm border p-4 shadow-2xl backdrop-blur-md flex gap-3 items-start select-none font-sans ${
          theme === "light"
            ? "bg-white/95 border-black/10 text-black"
            : "bg-[#121212]/95 border-white/20 text-white"
        }`}>
          <div className={`w-1.5 h-10 shrink-0 ${theme === "light" ? "bg-black" : "bg-white"}`} />
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-[#8e9192] uppercase tracking-[0.2em] block font-mono">
              SYSTEM SECURITY ENGAGEMENT
            </span>
            <p className={`text-xs leading-normal font-mono uppercase ${
              theme === "light" ? "text-neutral-800" : "text-white"
            }`}>
              {toastNotice}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
