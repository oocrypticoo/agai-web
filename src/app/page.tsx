"use client";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Intro from "./components/sections/Intro";
import Technology from "./components/sections/Technology";
import Governance from "./components/sections/Governance";
import ValueFlywheel from "./components/sections/ValueFlyWheel";
import Footer from "./components/sections/Footer";
import SmoothScrollWrapper from "./utils/SmoothScrollWrapper";
import Tokenomics from "./components/sections/Tokenomics";
import Diagram from "./components/sections/Diagram";
import Jobs from "./components/sections/Jobs";
import VincentBio from "./components/sections/VincentBio";
import AGIFlowchart from "./components/sections/AGIFlowchart";
import WhitePaperOverview from "./components/sections/WhitepaperOverview";
import AGIDiagram from "./components/sections/AGIDiagram";

export default function Home() {
  return (
    <SmoothScrollWrapper>
      <div className="w-full min-h-screen bg-white dark:bg-black">
        <Header />
        <Hero />
        <WhitePaperOverview />
        <VincentBio />
        <AGIDiagram />
        <Jobs />
        <Governance />
        <Technology />
        <Diagram />
        <ValueFlywheel />
        <Intro />
        <Tokenomics />
        <AGIFlowchart />
        <Footer />
      </div>
    </SmoothScrollWrapper>
  );
}
