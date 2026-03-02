import React, { useEffect, useRef } from "react";
import {
  Terminal,
  Download,
  Play,
  Code,
  ExternalLink,
  Copy,
} from "lucide-react";

const QuickStart: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll(".reveal-on-scroll");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const quickStartSteps = [
    {
      title: "Clone Repository",
      code: `git clone --branch v0.1.0-alpha https://github.com/MontrealAI/AGI-Alpha-Agent-v0.git
cd AGI-Alpha-Agent-v0
python check_env.py --auto-install`,
      description:
        "Get the stable v0.1.0-alpha release and verify dependencies",
    },
    {
      title: "Quick Launch",
      code: `./quickstart.sh
# or using Docker
docker compose up --build`,
      description: "Launch the α-AGI system locally with one command",
    },
    {
      title: "Run Insight Demo",
      code: `alpha-agi-insight-v1 --episodes 5
# or run directly
python -m alpha_factory_v1.demos.alpha_agi_insight_v1 --episodes 5`,
      description: "Launch the α-AGI Insight forecasting demo",
    },
    {
      title: "Docker Alternative",
      code: `# Pre-built image
docker run --pull=always -p 8000:8000 ghcr.io/montrealai/alpha-factory:latest`,
      description: "One-click deployment with pre-built Docker image",
    },
  ];

  const demoLinks = [
    {
      name: "Interactive Demo",
      url: "https://montrealai.github.io/AGI-Alpha-Agent-v0/alpha_agi_insight_v1/",
      description: "Try the browser-based demo with zero setup",
    },
    {
      name: "Full Documentation",
      url: "https://montrealai.github.io/AGI-Alpha-Agent-v0/",
      description: "Complete technical documentation and guides",
    },
    {
      name: "Demo Gallery",
      url: "https://montrealai.github.io/AGI-Alpha-Agent-v0/alpha_factory_v1/demos/",
      description: "Explore all 14 interactive demonstrations",
    },
    {
      name: "GitHub Repository",
      url: "https://github.com/MontrealAI/AGI-Alpha-Agent-v0",
      description: "Source code and development resources",
    },
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <section
      ref={sectionRef}
      id="quickstart"
      className="py-16 sm:py-24 lg:py-32 bg-black relative overflow-hidden cyber-grid"
    >
      {/* Neural Particle System */}
      <div className="particle-system">
        {Array.from({ length: 25 }, (_, i) => (
          <div
            key={i}
            className="particle neural-node"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${12 + Math.random() * 8}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="hologram-card inline-flex items-center space-x-4 rounded-full px-8 py-4 mb-12 reveal-on-scroll morphing-container">
            <Terminal size={16} className="text-white/60 quantum-text" />
            <span className="text-white/80 text-sm font-normal uppercase tracking-wider">
              Neural Initialization
            </span>
            <Code size={16} className="text-white/60 quantum-text" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-6 sm:mb-8 tracking-tight leading-[0.9]">
            <span data-text="Initialize in">
              Initialize in
            </span>
            <br />
            <span className="text-white/70">5 Minutes</span>
          </h2>

          <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto font-normal leading-relaxed reveal-on-scroll">
            Launch the α-AGI system locally or try the interactive demos.
            Requires Python 3.11-3.13 and Docker Compose ≥2.5.
          </p>
        </div>

        {/* Disclaimer */}
        <div className="hologram-card neon-border rounded-2xl p-8 mb-12 reveal-on-scroll morphing-container">
          <div className="flex items-start space-x-3">
            <div className="neural-node w-8 h-8 glass-ultra rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-normal quantum-text">
                !
              </span>
            </div>
            <div>
              <h3 className="text-lg font-normal text-white mb-3">
                Research Prototype Disclaimer
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                This repository is a conceptual research prototype. References
                to "AGI" and "superintelligence" describe aspirational goals and
                do not indicate the presence of a real general intelligence. Use
                at your own risk. Nothing herein constitutes financial advice.
                MontrealAI and the maintainers accept no liability for losses
                incurred from using this software.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Start Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-16 sm:mb-20">
          {quickStartSteps.map((step, index) => (
            <div
              key={index}
              className="hologram-card rounded-2xl p-8 sm:p-10 reveal-on-scroll magnetic floating-3d morphing-container"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="neural-node w-10 h-10 glass-ultra rounded-2xl flex items-center justify-center text-sm font-normal">
                    <span className="text-white cyber-title">{index + 1}</span>
                  </div>
                  <h3 className="text-xl font-normal text-white">
                    {step.title}
                  </h3>
                </div>
                <button
                  onClick={() => copyToClipboard(step.code)}
                  className="hologram-card p-3 rounded-xl text-white/60 hover:text-white transition-colors duration-300 magnetic neural-node"
                  title="Copy to clipboard"
                >
                  <Copy size={16} />
                </button>
              </div>

              <div className="glass-ultra rounded-2xl p-6 mb-6 overflow-x-auto neon-border">
                <pre className="text-white/80 text-sm font-mono whitespace-pre-wrap terminal-text">
                  <code>{step.code}</code>
                </pre>
              </div>

              <p className="text-white/60 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Demo Links */}
        <div className="hologram-card rounded-3xl p-12 sm:p-16 mb-16 sm:mb-20 reveal-on-scroll morphing-container neural-node">
          <h3
            className="text-2xl sm:text-3xl font-normal text-white mb-12 text-center"
            data-text="Neural Demo Matrix"
          >
            Neural Demo Matrix
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {demoLinks.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group hologram-card rounded-2xl p-8 transition-all duration-500 magnetic floating-3d"
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div className="neural-node w-8 h-8 glass-ultra rounded-lg flex items-center justify-center">
                    <ExternalLink
                      size={16}
                      className="text-white/60 group-hover:text-white transition-colors duration-300 quantum-text"
                    />
                  </div>
                  <h4 className="text-lg font-normal text-white">
                    {link.name}
                  </h4>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">
                  {link.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* System Requirements */}
        <div className="hologram-card rounded-3xl p-12 sm:p-16 reveal-on-scroll morphing-container neural-node">
          <div className="text-center mb-8">
            <h3
              className="text-2xl sm:text-3xl font-normal text-white mb-6"
              data-text="System Requirements"
            >
              Neural System Requirements
            </h3>
            <p className="text-white/70">
              Quantum-compatible platforms and neural dependencies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { label: "Python Core", value: "3.11-3.13" },
              { label: "Docker Engine", value: "≥2.5" },
              { label: "Node Runtime", value: "≥22.17" },
              {
                label: "Neural OS",
                value: "Ubuntu 22.04+, macOS 12+, Windows 11 (WSL2)",
              },
            ].map((req, index) => (
              <div
                key={index}
                className="text-center hologram-card p-6 rounded-2xl magnetic"
              >
                <div className="text-xl sm:text-2xl font-normal text-white mb-3">
                  {req.value}
                </div>
                <div className="text-white/60 text-sm font-normal">
                  {req.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickStart;
