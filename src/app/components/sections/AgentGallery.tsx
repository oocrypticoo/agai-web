import React from "react";
import {
  DollarSign,
  Dna,
  Cog,
  FileText,
  Zap,
  Package,
  ShoppingCart,
  Shield,
  Globe,
  Pill,
  Link,
  Users,
} from "lucide-react";

const getStatusColor = (status: string) => {
  switch (status) {
    case "Production":
      return "bg-green-100 text-green-800";
    case "Beta":
      return "bg-yellow-100 text-yellow-800";
    case "Incubator":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const AgentGallery: React.FC = () => {
  const agents = [
    {
      id: 1,
      name: "Finance Agent",
      icon: DollarSign,
      directive: "Multi-factor alpha & RL execution",
      status: "Production",
      envVar: "BROKER_DSN",
      description:
        "Live momentum + risk-parity bot on Binance test-net. Generates real P&L; stress-tested against CVaR.",
      color: "from-green-500 to-green-600",
    },
    {
      id: 2,
      name: "Biotech Agent",
      icon: Dna,
      directive: "CRISPR & assay proposals",
      status: "Production",
      envVar: "OPENAI_API_KEY",
      description:
        "Genetic engineering optimization and bioassay design for pharmaceutical research and development.",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 3,
      name: "Manufacturing Agent",
      icon: Cog,
      directive: "CP-SAT optimizer",
      status: "Production",
      envVar: "SCHED_HORIZON",
      description:
        "Constraint programming for production scheduling and supply chain optimization.",
      color: "from-orange-500 to-orange-600",
    },
    {
      id: 4,
      name: "Policy Agent",
      icon: FileText,
      directive: "Statute QA & diffs",
      status: "Production",
      envVar: "STATUTE_CORPUS_DIR",
      description:
        "Legal document analysis and regulatory compliance monitoring across jurisdictions.",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 5,
      name: "Energy Agent",
      icon: Zap,
      directive: "Spot-vs-forward arbitrage",
      status: "Beta",
      envVar: "ISO_TOKEN",
      description:
        "Energy market analysis and arbitrage opportunities in electricity and commodity markets.",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      id: 6,
      name: "Supply Chain Agent",
      icon: Package,
      directive: "Stochastic MILP routing",
      status: "Beta",
      envVar: "SC_DB_DSN",
      description:
        "Mixed-integer linear programming for optimal logistics and inventory management.",
      color: "from-indigo-500 to-indigo-600",
    },
    {
      id: 7,
      name: "Retail Demand Agent",
      icon: ShoppingCart,
      directive: "SKU forecast & pricing",
      status: "Beta",
      envVar: "POS_DB_DSN",
      description:
        "Demand forecasting and dynamic pricing optimization for retail operations.",
      color: "from-pink-500 to-pink-600",
    },
    {
      id: 8,
      name: "Cyber Security Agent",
      icon: Shield,
      directive: "Predict & patch CVEs",
      status: "Beta",
      envVar: "VT_API_KEY",
      description:
        "Vulnerability assessment and automated security patch deployment.",
      color: "from-red-500 to-red-600",
    },
    {
      id: 9,
      name: "Climate Risk Agent",
      icon: Globe,
      directive: "ESG stress tests",
      status: "Beta",
      envVar: "NOAA_TOKEN",
      description:
        "Environmental risk modeling and ESG compliance monitoring for sustainable operations.",
      color: "from-teal-500 to-teal-600",
    },
    {
      id: 10,
      name: "Drug Design Agent",
      icon: Pill,
      directive: "Diffusion + docking",
      status: "Incubator",
      envVar: "CHEMBL_KEY",
      description:
        "Molecular design using diffusion models and protein-ligand docking simulations.",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      id: 11,
      name: "Smart Contract Agent",
      icon: Link,
      directive: "Formal verification",
      status: "Incubator",
      envVar: "ETH_RPC_URL",
      description:
        "Blockchain smart contract analysis and formal verification for security assurance.",
      color: "from-violet-500 to-violet-600",
    },
    {
      id: 12,
      name: "Talent Match Agent",
      icon: Users,
      directive: "Auto-bounty hiring",
      status: "Incubator",
      envVar: "—",
      description:
        "Automated talent acquisition and skill matching for optimal team composition.",
      color: "from-emerald-500 to-emerald-600",
    },
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="flex items-center justify-center space-x-4 mb-6 sm:mb-8">
            <div className="w-8 sm:w-12 h-px bg-gray-600 dark:bg-[#F5F5F5]"></div>
            <span className="text-xs sm:text-sm uppercase text-gray-600 dark:text-white/80 font-degular tracking-wider">
              Agent Gallery
            </span>
            <div className="w-8 sm:w-12 h-px bg-gray-400"></div>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal text-gray-900 dark:text-[#F5F5F5] mb-6 sm:mb-8 font-degular leading-[0.9] animate-slide-up">
            12 Specialized
            <br />
            <span className="dark:text-[#F5F5F5]">α-AGI Agents</span>
          </h2>

          <p className="text-lg sm:text-xl dark:text-white/80 text-gray-600 max-w-3xl mx-auto font-normal leading-relaxed font-degular tracking-wide">
            Each agent exports signed proof-of-alpha messages to the Kafka bus,
            enabling cross-breeding of opportunities across industries.
          </p>
        </div>

        {/* Agent Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agents.map((agent, index) => (
            <div>
              <CardLight key={`light-${index}`} agent={agent} />
              <CardDark key={`dark-${index}`} agent={agent} />
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <AgentNetworkLight />
        <AgentNetworkDark />
      </div>
    </section>
  );
};

const CardLight = ({ agent }: { agent: any }) => {
  return (
    <div
      key={agent.id}
      className="dark:hidden group h-full bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-all duration-300 hover:scale-105 animate-slide-up"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-11 h-11 bg-gray-100 backdrop-blur-xl rounded-full flex items-center justify-center`}
        >
          <agent.icon size={25} className="text-black" />
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 font-degular tracking-widest">
          {agent.status}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-xl font-normal text-gray-900 font-degular-medium tracking-wide">
          {agent.name}
        </h3>

        <p className="text-sm text-gray-600 font-degular">{agent.directive}</p>

        <p className="text-sm text-gray-600 font-degular tracking-wide leading-relaxed">
          {agent.description}
        </p>

        {agent.envVar !== "—" && (
          <div className="bg-gray-100 rounded-lg p-3">
            <div className="text-xs text-gray-500 mb-1 font-degular tracking-wide">
              Environment Variable
            </div>
            <code className="text-sm text-gray-800 font-degular tracking-wide">
              {agent.envVar}
            </code>
          </div>
        )}
      </div>

      {/* Agent ID */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 font-degular tracking-wide">
            Agent #{agent.id.toString().padStart(2, "0")}
          </span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

const CardDark = ({ agent }: { agent: any }) => {
  return (
    <div
      key={agent.id}
      className="group hidden dark:block h-full hologram-card morphing-container rounded-2xl p-6 sm:p-8 transition-all duration-300 animate-slide-up"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-lg`}
        >
          <agent.icon size={25} className="text-black" />
        </div>
        <span className="px-3 py-1 rounded-full text-xs bg-[#222222] font-degular tracking-widest">
          {agent.status}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="text-xl text-white font-degular-medium tracking-wide">
          {agent.name}
        </h3>

        <p className="text-sm text-white/90 font-degular">{agent.directive}</p>

        <p className="text-sm text-white/80 leading-relaxed font-degular tracking-wide">
          {agent.description}
        </p>

        {agent.envVar !== "—" && (
          <div className="bg-[#222222] rounded-lg p-3">
            <div className="text-xs text-white/80 mb-1 font-degular tracking-wide">
              Environment Variable
            </div>
            <code className="text-sm text-white/70 font-degular tracking-wide">
              {agent.envVar}
            </code>
          </div>
        )}
      </div>

      {/* Agent ID */}
      <div className="mt-4 pt-4">
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/70 font-degular tracking-wide">
            Agent #{agent.id.toString().padStart(2, "0")}
          </span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

const AgentNetworkLight = () => {
  return (
    <div className="mt-16 sm:mt-20 dark:hidden h-full border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-lg rounded-2xl p-8 sm:p-12 hover:scale-102 transition-all duration-300">
      <div className="text-center mb-8">
        <h3 className="text-2xl sm:text-3xl font-normal text-[#060606] mb-4 font-degular-medium tracking-wide">
          Agent Network Status
        </h3>
        <p className="text-[#1C1C1C] font-degular tracking-wide">
          Real-time performance across all specialized agents
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {[
          { value: "4", label: "Production Ready" },
          { value: "5", label: "Beta Testing" },
          { value: "3", label: "Incubator Stage" },
          { value: "99.7%", label: "Network Uptime" },
        ].map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-[35px] font-normal text-[#060606] mb-2 font-degular-medium">
              {stat.value}
            </div>
            <div className="text-[#1C1C1C] text-sm font-degular tracking-widest">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AgentNetworkDark = () => {
  return (
    <div
      className="mt-16 sm:mt-20 hidden dark:block h-full hologram-card morphing-container rounded-2xl p-8 sm:p-12 animate-slide-up"
      style={{ animationDelay: "1.2s" }}
    >
      <div className="text-center mb-8">
        <h3 className="text-2xl sm:text-3xl font-normal text-white mb-4 font-degular-medium tracking-wide">
          Agent Network Status
        </h3>
        <p className="text-gray-300 font-degular tracking-wide">
          Real-time performance across all specialized agents
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {[
          { value: "4", label: "Production Ready" },
          { value: "5", label: "Beta Testing" },
          { value: "3", label: "Incubator Stage" },
          { value: "99.7%", label: "Network Uptime" },
        ].map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-[35px] font-normal text-white mb-2 font-degular-medium">
              {stat.value}
            </div>
            <div className="text-white/75 text-sm font-degular tracking-widest">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentGallery;
