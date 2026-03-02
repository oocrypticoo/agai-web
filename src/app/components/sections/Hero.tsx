"use client";
import React from "react";
import { motion } from "framer-motion";
import { splitStringChar } from "../../utils/SplitStringChar";
import { ArrowRight } from "lucide-react";
import ButtonSecondary from "../ButtonSecondary";
import ButtonPrimary from "../ButtonPrimary";
import Info from "../Info";

const Hero: React.FC = () => {
  const text1 = splitStringChar("AGI Ascension");

  const charVariants = {
    hidden: { opacity: 0 },
    reveal: { opacity: 1 },
  };

  return (
    <section className="w-full min-h-screen px-[20px] pt-[200px] bg-white dark:bg-black lg:pt-0 flex items-center overflow-hidden">
      <div className="mx-auto max-w-7xl w-full flex flex-col lg:flex-row justify-center items-center gap-10 sm:gap-0">
        <div className="w-full lg:w-[50%] flex flex-col justify-center">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Info text="AGI Alpha Research Prototype" />
          </motion.div>
          <motion.h1
            className="my-4 font-degular-medium text-[60px] leading-[55px] sm:text-[90px] sm:leading-[85px] text-heading tracking-wide"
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
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mb-[30px] w-full"
          >
            <span className="font-degular text-[15px] tracking-wide text-text">
              The most advanced AI working within an Blockchain Ecosystem and
              Economy
            </span>
          </motion.div>
          <div className="w-full flex items-center gap-3">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <ButtonPrimary text="Call to Action" Icon={ArrowRight} />
            </motion.div>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.2 }}
            >
              <ButtonSecondary text="Call to Action" Icon={ArrowRight} />
            </motion.div>
          </div>
        </div>
        <div className="w-full lg:w-[50%] relative">
          <video
            className="lg:absolute lg:-top-80 scale-150 md:scale-100 lg:scale-150 z-100 pointer-events-none"
            muted
            loop
            autoPlay
          >
            <source src="hero-video.webm" type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default Hero;
