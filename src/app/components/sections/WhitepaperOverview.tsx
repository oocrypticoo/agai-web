import React from "react";
import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import ButtonPrimary from "../ButtonPrimary";
import ButtonSecondary from "../ButtonSecondary";
import { splitStringChar } from "@/app/utils/SplitStringChar";

const WhitePaperOverview: React.FC = () => {
  const text1 = splitStringChar("AGI Alpha");
  const text2 = splitStringChar("The Overview");

  const charVariants = {
    hidden: { opacity: 0 },
    reveal: { opacity: 1 },
  };

  return (
    <section className="py-20 sm:py-25 px-[20px] bg-white dark:bg-[#030303] overflow-hidden">
      <div className="mx-auto max-w-7xl relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h1
            className="md:mb-[-10px] mb-2 font-degular text-[50px] leading-[45px] sm:text-[60px] sm:leading-[55px] md:text-[80px] md:leading-[90px] text-heading tracking-wide"
            style={{ textShadow: "2px 2px 40px #f8e2fe7c" }}
            initial="hidden"
            whileInView="reveal"
            transition={{ staggerChildren: 0.04 }}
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
            className="mb-14 font-degular-thin text-[40px] leading-[35px] sm:text-[50px] md:text-[70px] sm:leading-[50px] md:leading-[80px] text-text/70 tracking-wide"
            style={{ textShadow: "2px 2px 40px #f8e2fe7c" }}
            initial="hidden"
            whileInView="reveal"
            transition={{ staggerChildren: 0.04, delayChildren: 0.4 }}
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
          <div className="max-w-6xl mx-auto">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-8 text-[22px] md:text-[26px] text-text font-degular leading-tight text-center tracking-wide"
            >
              <span className="text-heading font-semibold tracking-wider">
                Artificial General Intelligence (AGI)
              </span>{" "}
              will unlock unprecedented economic and strategic opportunities.
              Experts project that AGI‑driven innovations may catalyze a global
              economic shift on the order of{" "}
              <br className="md:block hidden"/>
              <span className="text-heading font-semibold tracking-wider">
                $15 quadrillion USD
              </span>
              .  
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[16px] md:text-[20px] text-text font-degular leading-relaxed text-center tracking-wide"
            >
              <span className="text-heading font-semibold tracking-wider">
                α-AGI (Alpha AGI) project
              </span>{" "}
              aims to realize this opportunity through a proprietary approach
              built from first principles: a{" "}
              <span className="text-heading font-semibold tracking-wider">
                Meta‑Agentic
              </span>{" "}
              AGI architecture.   In simple terms, a meta‑agentic system is an
              AI agent whose primary role is to{" "}
              <span className="text-heading font-semibold tracking-wider">
                create, evaluate, and orchestrate other AI agents
              </span>{" "}
              — exercising second‑order agency over a population of first‑order
              agents.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-[16px] md:text-[20px] text-text font-degular leading-relaxed text-center tracking-wide mt-6"
            >
              This enables a higher‑order intelligence that can dynamically
              evolve by{" "}
              <span className="text-heading font-semibold tracking-wider">
                spawning specialized subsidiary agents
              </span>{" "}
              and reconfiguring their interactions to solve complex problems
              beyond the scope of any single agent. By empowering an AI to{" "}
              <span className="text-heading font-semibold tracking-wider">
                design and coordinate other AIs
              </span>
              , the α–AGI Meta‑Agentic framework harnesses a form of collective
              super‑intelligence that transcends conventional single‑agent
              capabilities.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-[16px] md:text-[20px] text-text font-degular leading-relaxed text-center tracking-wide mt-6"
            >
              $AGIAlpha leverages{" "}
              <span className="text-heading font-semibold tracking-wider">
                blockchain smart contracts, DAO principles, and advanced AI
              </span>{" "}
              to coordinate autonomous economic activities with minimal human
              oversight. Central to this system is the utility token{" "}
              <span className="text-heading font-semibold tracking-wider">
                $AGIALPHA
              </span>
              , which fuels the ecosystem’s transactions and aligns incentives
              without conferring any equity or ownership rights. In the
              following sections, we present the α–AGI vision — dubbed{" "}
              <span className="text-heading font-semibold tracking-wider">
                “α–AGI Ascension”
              </span>{" "}
              — and outline its key components, illustrating how they interlock
              to drive the rise of AGI mastery
            </motion.p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-5">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <ButtonPrimary text="Read Full White paper" Icon={ArrowRight} />
          </motion.div>
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <ButtonSecondary text="Experience α-AGI Insight" Icon={Eye} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhitePaperOverview;
