import React from "react";
import Info from "../Info";
import { motion } from "framer-motion";
import { splitStringChar } from "@/app/utils/SplitStringChar";

const Jobs: React.FC = () => {
  const text1 = splitStringChar("AGI Alpha Jobs");
  const text2 = splitStringChar("First Deployment Component");

  const charVariants = {
    hidden: { opacity: 0 },
    reveal: { opacity: 1 },
  };

  return (
    <section className="py-20 sm:py-25 px-[20px] overflow-hidden">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            className="mb-5 w-full flex justify-center items-center"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Info text="AGI Alpha Jobs" />
          </motion.div>
          <motion.h1
            className="md:mb-[-10px] mb-2 font-degular text-[50px] leading-[45px] sm:text-[60px] sm:leading-[55px] md:text-[80px] md:leading-[90px] text-heading tracking-wide"
            style={{ textShadow: "2px 2px 40px #f8e2fe7c" }}
            initial="hidden"
            whileInView="reveal"
            transition={{ staggerChildren: 0.04, delayChildren: 0.5 }}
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
            className="mb-8 font-degular-thin text-[30px] leading-[30px] sm:text-[40px] md:text-[50px] sm:leading-[40px] md:leading-[60px] text-text/70 tracking-wide"
            style={{ textShadow: "2px 2px 40px #f8e2fe7c" }}
            initial="hidden"
            whileInView="reveal"
            transition={{ staggerChildren: 0.02, delayChildren: 0.8 }}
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
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="text-[16px] sm:text-xl text-text max-w-4xl mx-auto leading-relaxed font-degular tracking-wide"
          >
            The first component of the AGI Alpha ecosystem to be deployed is AGI
            Jobs
          </motion.p>
        </div>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="grid grid-cols-1 gap-8 mb-16"
        >
          <div className="dark:hidden h-[800px] bg-white border border-gray-300 rounded-2xl p-8"></div>
          <div className="hidden dark:block h-[800px] hologram-card morphing-container rounded-2xl"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Jobs;
