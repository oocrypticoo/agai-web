"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import Transition from "../Transition";
import ButtonPrimary from "../ButtonPrimary";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";

const Header: React.FC = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { theme } = useTheme();
  const [showTransition, setShowTransition] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {}, [theme]);

  const navigationItems = [
    { name: "Technology", href: "technology" },
    { name: "Whitepaper", link: "whitepaper" },
    { name: "Tokenomics", href: "tokenomics" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/90 dark:bg-transparent"
      >
        <div className="max-w-7xl mx-auto">
          <div className="px-[10px] flex justify-between items-center h-16 sm:h-20">
            {/* Logo */}
            <div className="flex items-center gap-16">
              <img
                src={theme === "light" ? "/AGIBlack.png" : "/AGIWhite.png"}
                alt="AGAI Logo"
                className="h-8 sm:h-10 w-auto"
              />
              <div className="w-[1.5px] h-[18px] bg-[#929292] dark:bg-[#858585] rounded-full hidden lg:block" />
              <nav className="hidden lg:flex items-center gap-10">
                {navigationItems.map((item) => (
                  <div
                    key={item.name}
                    className="font-degular text-[14px] text-[#393939] dark:text-[#CFCFCF] tracking-widest hover:text-[#805abe] dark:hover:text-[#805abe] transition-colors duration-300 cursor-pointer"
                    onClick={() => {
                      if (item.href) {
                        document
                          .getElementById(item.href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      } else if (item.link) {
                        router.push(`/${item.link}`);
                      }
                    }}
                  >
                    {item.name}
                  </div>
                ))}
              </nav>
            </div>
            {/* CTA Button - Desktop */}
            <div className="hidden lg:flex justify-center items-center gap-3">
              <ButtonPrimary text="AGI Jobs" Icon={ArrowRight} />
              <button
                className="p-2.5 transition-all duration-500 cursor-pointer !outline-none"
                onClick={() => {
                  setShowTransition(true);
                }}
              >
                {theme === "dark" && <Sun className="size-5 text-white" />}
                {theme === "light" && (
                  <Moon className="size-5 text-[#060606]" />
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="cursor-pointer lg:hidden p-2 text-heading hover:text-[#805abe] transition-colors duration-200 !outline-none"
            >
              {isMobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden border-y border-black/20 dark:border-white/20 rounded-b-2xl bg-heading-invert transition-all duration-500 shadow-lg ${
              isMobileMenuOpen ? "h-[280px] opacity-100" : "h-0 opacity-0"
            }`}
          >
            <div className="h-full px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-between">
              <div className="space-y-6">
                {navigationItems.map((item) => (
                  <div
                    key={item.name}
                    className="font-degular text-[14px] text-heading tracking-widest hover:text-[#805abe] dark:hover:text-[#805abe] transition-colors duration-300 cursor-pointer"
                    onClick={() => {
                      if (item.href) {
                        document
                          .getElementById(item.href)
                          ?.scrollIntoView({ behavior: "smooth" });
                      } else if (item.link) {
                        router.push(`/${item.link}`);
                      }

                      setIsMobileMenuOpen(false);
                    }}
                  >
                    {item.name}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <ButtonPrimary text="AGI Jobs" Icon={ArrowRight} />
                <button
                  className="p-2.5 transition-all duration-500 cursor-pointer !outline-none"
                  onClick={() => {
                    setShowTransition(true);
                    setIsMobileMenuOpen(false);
                  }}
                >
                  {theme === "dark" && <Sun className="size-5 text-white" />}
                  {theme === "light" && (
                    <Moon className="size-5 text-[#060606]" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.header>
      <Transition show={showTransition} setShow={setShowTransition} />
    </>
  );
};

export default Header;
