"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, Play } from "lucide-react";
import { splitStringChar } from "../../utils/SplitStringChar";
import { useTheme } from "next-themes";
import ButtonPrimary from "../ButtonPrimary";

const Intro = () => {
  const { theme } = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);
  const [onHover, setOnHover] = useState(false);
  const description = `Vincent Boucher was born in Quebec City in 1973 and raised in a Catholic group home after being removed from his mother’s care at age eight. Despite the absence of formal education, Vincent taught himself advanced physics, chemistry, and music, becoming a virtuoso pianist by age 18. At 15, he petitioned the Quebec government to bypass high school and completed a bachelor’s degree in Chemistry and Theoretical Physics at Université Laval in just six weeks, later earning graduate degrees in Aerospace Engineering and Government Policy.
  
From 2000 to 2003, Vincent worked at the Canadian Space Agency, contributing to advanced aerospace research. He left in 2003 to pursue artificial intelligence independently, founding Montréal.AI. During this period, limited computing power constrained his theoretical progress toward Artificial General Intelligence (AGI).
The release of the NVIDIA Tesla K80 GPU in 2014 marked a turning point, enabling him to train deep neural networks and advance his AGI research. Over the following years, Vincent focused on hybrid AI models, reinforcement learning, few-shot learning, and quantum-AI intersections. Through Montréal.AI and Québec.AI, he published early white papers on dynamic learning systems and championed AI alignment and governance. He emphasized a systems-theoretic and ethically grounded approach to machine intelligence.

From 2019 onward, Vincent positioned Montréal.AI as a global platform for AGI thought leadership, hosting seminars, sharing research, and advocating for decentralized, value-aligned development. His current work centers on self-supervised learning, AI safety, interpretability, and long-term alignment. Vincent’s life—from institutional hardship to pioneering AI research—reflects a rare blend of intellectual self-discipline and ethical vision, making him one of the most unconventional figures in the pursuit of AGI.`;

  const text3 = splitStringChar("Vincent Boucher");
  const text4 = splitStringChar("President of MONTREAL.AI & AGI Alpha");

  const charVariants = {
    hidden: { opacity: 0 },
    reveal: { opacity: 1 },
  };

  const onClick = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="w-full py-20 sm:py-25 px-[20px] bg-white dark:bg-[#030303]">
      <div className="mx-auto max-w-7xl w-full">
        <div className="w-full flex flex-col lg:flex-row justify-center gap-10 xl:gap-20">
          <motion.div
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full lg:w-[60%] flex justify-center bg-transparent text-[#4747477b]"
          >
            <div
              className="relative h-fit flex justify-center items-center"
              style={{
                boxShadow: theme === "dark" ? "0 4px 100px #4747477b" : "",
                borderRadius: 20,
              }}
            >
              <Image
                src={"/vincent.png"}
                width={800}
                height={800}
                alt="vincent-interview"
              />
              <div className="absolute right-10">
                <motion.div
                  initial={{ x: -100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Image
                    className=" sm:mb-4 ml-[-5px]"
                    src={"/agai-logo.png"}
                    width={80}
                    height={80}
                    alt="logo"
                  />
                </motion.div>
                <motion.h1
                  className="font-degular text-[22px] leading-[33px] sm:text-[45px] sm:leading-[55px] text-white"
                  initial="hidden"
                  whileInView="reveal"
                  transition={{ staggerChildren: 0.02, delayChildren: 0.3 }}
                >
                  {text3.map((char: string, key: number) => (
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
                  className="mb-4 font-degular text-[12px] sm:text-[14px] text-[#9171e3] tracking-wider"
                  initial="hidden"
                  whileInView="reveal"
                  transition={{ staggerChildren: 0.02, delayChildren: 0.5 }}
                >
                  {text4.map((char: string, key: number) => (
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
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  onMouseEnter={() => setOnHover(true)}
                  onMouseLeave={() => setOnHover(false)}
                  className="group flex items-center gap-2 cursor-pointer"
                >
                  <div className="z-1 relative flex justify-center items-center">
                    <div
                      className={`absolute w-20 h-20 rounded-full bg-[#7842FF] opacity-70 transition-all duration-500 ${
                        onHover ? "blur-[30px] opacity-100" : "blur-[30px]"
                      }`}
                    />
                    <Play
                      fill="#7842FF"
                      className="size-4 sm:size-5 text-[#7842FF] bg-transparent"
                    />
                  </div>
                  <span className="text-white/80 font-degular text-[13px] sm:text-[15px] tracking-wider group-hover:translate-x-1 transition-all duration-500">
                    Watch Interview
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
          <div className="w-full lg:w-[40%] flex flex-col gap-5">
            <div
              className={`transition-all duration-500 lg:truncate ${
                isExpanded ? "h-full" : "lg:h-[360px]"
              }`}
            >
              <motion.span
                initial={{ x: 30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="whitespace-pre-line font-degular text-gray-600 dark:text-white/80 text-[15px] tracking-wide transition-colors duration-300"
              >
                {description}
              </motion.span>
            </div>
            <div className="hidden lg:block">
              <motion.div
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <ButtonPrimary
                  text={isExpanded ? "Collapse" : "Extend Bio"}
                  Icon={isExpanded ? ArrowUp : ArrowRight}
                  onClick={onClick}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
