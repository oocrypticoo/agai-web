import React from "react";
import {
  Brain,
  Sprout,
  Building2,
  Store,
  Users,
  Shield,
  Droplets,
} from "lucide-react";

const EmergentEcosystem: React.FC = () => {
  const architectureComponents = [
    {
      id: "nova-seeds",
      icon: Sprout,
      label: "Nova-Seeds",
      angle: 0, // Top
    },
    {
      id: "sovereign-daos",
      icon: Building2,
      label: "Sovereign DAOs",
      angle: 60, // Top Right
    },
    {
      id: "marketplace",
      icon: Store,
      label: "Marketplace",
      angle: 120, // Bottom Right
    },
    {
      id: "agi-agents",
      icon: Brain,
      label: "α-AGI Agents",
      angle: 180, // Bottom
    },
    {
      id: "validator-council",
      icon: Users,
      label: "Validator Council",
      angle: 240, // Bottom Left
    },
    {
      id: "value-reservoir",
      icon: Droplets,
      label: "Value Reservoir",
      angle: 300, // Top Left
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-white dark:bg-[#0A0A0A] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="mb-16 sm:mb-20 lg:mb-24">
          <div className="flex items-center space-x-4 mb-6 sm:mb-8">
            <div className="w-8 sm:w-12 h-px bg-gray-600 dark:bg-[#F5F5F5] transition-colors duration-300"></div>
            <span className="text-xs sm:text-sm uppercase tracking-wider text-gray-600 dark:text-[#F5F5F5] font-degular transition-colors duration-300">
              The Emergent Ecosystem
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-degular text-gray-900 dark:text-[#F5F5F5] mb-6 sm:mb-8 leading-[0.9] animate-slide-up transition-colors duration-300">
            Vincent Boucher
            <br />
            <span className="text-gray-900 dark:text-[#888888] transition-colors duration-300">
              AI Pioneer
            </span>
          </h2>

          <p
            className="text-lg sm:text-xl text-black/80 dark:text-[#888888] max-w-4xl font-degular tracking-wide leading-relaxed animate-slide-up transition-colors duration-300"
            style={{ animationDelay: "0.2s" }}
          >
            President of MONTREAL.AI and QUEBEC.AI since 2003, reshaped the AI
            landscape by dominating the OpenAI Gym with his AI Agents in 2016
            (#1 worldwide). In 2017, he unveiled the groundbreaking "Multi-Agent
            AI DAO" blueprint. Historical comparables include Alan Turing's
            Turing Machine (1936), DARPA's ARPANET (1969), and Satoshi
            Nakamoto's Bitcoin Whitepaper (2008).
          </p>
        </div>

        {/* MATHEMATICALLY PERFECT HEXAGONAL ECOSYSTEM */}
        <div
          className="relative bg-black/90 dark:bg-[#F5F5F5]/5 backdrop-blur-xl border border-[#F5F5F5]/10 rounded-3xl p-12 sm:p-16 lg:p-20 animate-slide-up transition-colors duration-300"
          style={{ animationDelay: "0.4s" }}
        >
          {/* Perfect Hexagon Container - Exact Mathematical Layout */}
          <div
            className="relative w-full mx-auto"
            style={{ height: "700px", maxWidth: "700px" }}
          >
            {/* CENTRAL α-AGI INSIGHT CORE - ABSOLUTE CENTER */}
            <div
              className="absolute z-20 flex items-center justify-center"
              style={{
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: "120px",
                height: "120px",
              }}
            >
              <div className="relative">
                {/* Central Core Circle - Signal White */}
                <div className="w-24 h-24 bg-[#F5F5F5]/20 rounded-full flex items-center justify-center shadow-2xl border-2 border-[#F5F5F5]/40 animate-unified-breathe">
                  <Shield size={32} className="text-[#F5F5F5]" />
                </div>

                {/* Central Core Label - Below */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-8 text-center">
                  <div className="text-base font-degular-medium tracking-wide text-[#F5F5F5] whitespace-nowrap">
                    α-AGI Insight
                  </div>
                  <div className="text-sm text-[#888888] whitespace-nowrap mt-1">
                    Living Core
                  </div>
                </div>
              </div>
            </div>

            {/* PERFECT HEXAGON - SIX OUTER COMPONENTS WITH MATHEMATICAL PRECISION */}
            {architectureComponents.map((component, index) => {
              // PERFECT HEXAGON MATHEMATICS
              // Radius: 220px from center for perfect spacing
              // Each component positioned at exact 60-degree intervals
              const radius = 220;
              const angleRad = (component.angle * Math.PI) / 180;
              const x = Math.sin(angleRad) * radius;
              const y = -Math.cos(angleRad) * radius;

              return (
                <div
                  key={component.id}
                  className="absolute z-10"
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                  }}
                >
                  {/* Component Circle - Signal White (#F5F5F5) */}
                  <div className="w-20 h-20 bg-[#F5F5F5]/15 border-2 border-[#F5F5F5]/30 rounded-full flex items-center justify-center shadow-lg hover:bg-[#F5F5F5]/25 transition-all duration-300 animate-unified-breathe">
                    <component.icon size={24} className="text-[#F5F5F5]" />
                  </div>

                  {/* Component Label - PERFECTLY POSITIONED OUTSIDE HEXAGON */}
                  <div
                    className="absolute text-center"
                    style={{
                      // Mathematical positioning based on exact angle
                      ...(component.angle === 0 && {
                        bottom: "100%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        marginBottom: "16px",
                      }),
                      ...(component.angle === 60 && {
                        left: "100%",
                        top: "50%",
                        transform: "translateY(-50%)",
                        marginLeft: "16px",
                      }),
                      ...(component.angle === 120 && {
                        left: "100%",
                        top: "50%",
                        transform: "translateY(-50%)",
                        marginLeft: "16px",
                      }),
                      ...(component.angle === 180 && {
                        top: "100%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        marginTop: "16px",
                      }),
                      ...(component.angle === 240 && {
                        right: "100%",
                        top: "50%",
                        transform: "translateY(-50%)",
                        marginRight: "16px",
                      }),
                      ...(component.angle === 300 && {
                        right: "100%",
                        top: "50%",
                        transform: "translateY(-50%)",
                        marginRight: "16px",
                      }),
                    }}
                  >
                    <div className="text-sm font-font-degular-medium tracking-wide whitespace-nowrap text-[#F5F5F5]">
                      {component.label}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* SUBTLE CONNECTING LINES - HEXAGON OUTLINE */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none z-5"
              viewBox="0 0 700 700"
            >
              {/* Perfect hexagon outline connecting all six points */}
              <polygon
                points="350,130 480.31,220 480.31,400 350,490 219.69,400 219.69,220"
                fill="none"
                stroke="#F5F5F5"
                strokeWidth="1"
                strokeOpacity="0.2"
                strokeDasharray="4,8"
                className="animate-pulse"
              />

              {/* Lines from center to each point */}
              {architectureComponents.map((component, index) => {
                const radius = 220;
                const angleRad = (component.angle * Math.PI) / 180;
                const x = 350 + Math.sin(angleRad) * radius;
                const y = 350 - Math.cos(angleRad) * radius;

                return (
                  <line
                    key={`line-${component.id}`}
                    x1="350"
                    y1="350"
                    x2={x}
                    y2={y}
                    stroke="#F5F5F5"
                    strokeWidth="1"
                    strokeOpacity="0.15"
                    strokeDasharray="2,6"
                    className="animate-pulse"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  />
                );
              })}
            </svg>

            {/* BREATHING RINGS - CONCENTRIC CIRCLES */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
              {/* Inner breathing ring */}
              <div className="absolute w-96 h-96 border border-[#F5F5F5]/8 rounded-full animate-unified-breathe opacity-50"></div>

              {/* Outer breathing ring */}
              <div
                className="absolute w-[500px] h-[500px] border border-[#F5F5F5]/5 rounded-full animate-unified-breathe opacity-30"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>
          </div>
        </div>

        {/* Living Ecosystem Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mt-12 sm:mt-16 animate-slide-up">
          {[
            { value: "∞", label: "Adaptive Cycles", suffix: "" },
            { value: "24/7", label: "Autonomous Breathing", suffix: "" },
            { value: "99.9", label: "Emergence Rate", suffix: "%" },
            { value: "1.2M", label: "Intelligence Events/Day", suffix: "+" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center bg-black/90 dark:bg-[#F5F5F5]/5 rounded-xl p-4 sm:p-6 shadow-sm border border-[#F5F5F5]/10"
            >
              <div className="text-xl sm:text-2xl lg:text-3xl font-degular-semibold text-[#F5F5F5] mb-2">
                <span className="counter-value">{stat.value}</span>
                {stat.suffix}
              </div>
              <div className="text-[#888888] font-degular tracking-widest text-xs sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmergentEcosystem;
