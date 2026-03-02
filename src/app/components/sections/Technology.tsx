"use client";
import React from "react";
import { motion } from "framer-motion";
import { Brain, Shield, Network, ArrowRight } from "lucide-react";
import { splitStringChar } from "../../utils/SplitStringChar";
import Info from "../Info";
import ButtonPrimary from "../ButtonPrimary";
import ButtonSecondary from "../ButtonSecondary";

const Technology: React.FC = () => {
  const text1 = splitStringChar("Meta-Agentic");
  const text2 = splitStringChar("Mastery");

  const charVariants = {
    hidden: { opacity: 0 },
    reveal: { opacity: 1 },
  };

  const features = [
    {
      icon: Brain,
      title: "α-AGI Insight",
      description:
        "Beyond-Human Foresight. Where human foresight reaches its limits, α‑AGI Insight sees beyond, identifying sectors poised for AGI disruption.",
      metric: "Beyond Human",
    },
    {
      icon: Shield,
      title: "α-AGI Nova-Seeds",
      description:
        "Cryptosealed stellar spores of foresight genomes and self-forging FusionPlans (ERC-721 venture spores) that crystallize nascent futures.",
      metric: "ERC-721",
    },
    {
      icon: Network,
      title: "α-AGI Sovereign",
      description:
        "Autonomous Enterprise Transformation. Revolutionary blockchain‑based enterprises deploying advanced Meta‑Agentic frameworks at global scale.",
      metric: "Global Scale",
    },
  ];

  return (
    <section
      id="technology"
      className="py-20 sm:py-25 px-[20px] bg-white dark:bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-16">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-5"
          >
            <Info text="Technology" />
          </motion.div>

          <motion.h1
            className="md:mb-[-15px] mb-1 font-degular text-[50px] leading-[45px] sm:text-[60px] sm:leading-[55px] md:text-[80px] md:leading-[90px] text-heading tracking-wide"
            style={{ textShadow: "2px 2px 40px #f8e2fe7c" }}
            initial="hidden"
            whileInView="reveal"
            transition={{ staggerChildren: 0.03, delayChildren: 0.3 }}
          >
            {text1.map((char: string, key: number) => (
              <motion.span
                key={key}
                transition={{ duration: 0.5 }}
                variants={charVariants}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.h1
            className="mb-5 font-degular-thin text-[50px] leading-[45px] sm:text-[60px] sm:leading-[55px] md:text-[80px] md:leading-[90px] text-text/70 tracking-wide"
            style={{ textShadow: "2px 2px 40px #f8e2fe7c" }}
            initial="hidden"
            whileInView="reveal"
            transition={{ staggerChildren: 0.03, delayChildren: 0.6 }}
          >
            {text2.map((char: string, key: number) => (
              <motion.span
                key={key}
                transition={{ duration: 0.5 }}
                variants={charVariants}
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-[16px] sm:text-lg max-w-xl font-degular leading-relaxed tracking-wide transition-colors duration-300 text-text"
          >
            The term Meta-Agentic was pioneered by Vincent Boucher, President of
            MONTREAL.AI. Revolutionary second-order agency over populations of
            first-order agents.
          </motion.p>
        </div>

        {/* Feature grid - Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full mb-16">
          {features.map((feature, index) => (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index / 2 }}
              key={index}
            >
              <Card key={`technology-card-${index}`} feature={feature} />
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-15 w-full flex justify-center items-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <ButtonPrimary text="Explore Technology" Icon={ArrowRight} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Card = ({ feature }: { feature: any }) => {
  return (
    <div className="flex flex-col justify-between h-full border border-gray-300 dark:border-white/20 hologram-card morphing-container rounded-2xl shadow-sm hover:shadow-lg p-6 sm:p-8 hover:scale-102 transition-all duration-1000 cursor-pointer">
      <div className="w-full">
        <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-heading backdrop-blur-xl border border-[#F5F5F5]/20 rounded-full flex items-center justify-center">
            <feature.icon
              size={20}
              className="text-heading-invert sm:w-6 sm:h-6"
            />
          </div>
          <span className="text-xs sm:text-sm text-text font-degular tracking-widest">
            {feature.metric}
          </span>
        </div>
        <h3 className="text-xl sm:text-2xl font-degular-medium text-heading tracking-wide mb-3 sm:mb-4">
          {feature.title}
        </h3>
        <p className="text-sm sm:text-[16px] text-text leading-relaxed mb-4 sm:mb-6 font-degular tracking-wide">
          {feature.description}
        </p>
      </div>
      <ButtonSecondary text="Learn More" Icon={ArrowRight} />
    </div>
  );
};

export default Technology;
