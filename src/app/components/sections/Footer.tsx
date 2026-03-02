import React from "react";
import { Twitter, Linkedin, Github, Mail, ArrowUpRight } from "lucide-react";

const Footer: React.FC = () => {
  const navigationLinks = [
    { name: "Whitepaper", href: "#whitepaper" },
    { name: "Technology", href: "#technology" },
    { name: "Governance", href: "#governance" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Mail, href: "#", label: "Email" },
  ];

  return (
    <footer className="bg-[#0A0A0A] border-t border-[#888888]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16">
          {/* Brand */}
          <div className="lg:col-span-6">
            <div className="flex items-center mb-6 sm:mb-8">
              <img
                src={"/AGIWhite.png"}
                alt="AGAI Logo"
                className="h-8 sm:h-10 w-auto"
              />
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-degular text-[#F5F5F5] mb-4 sm:mb-6 leading-tight">
              The Greatest Alpha
              <br />
              <span className="text-[#888888]">Opportunity Ever</span>
            </h3>

            <p className="text-base sm:text-lg text-[#888888] leading-relaxed mb-8 sm:mb-12 max-w-md font-degular tracking-wide">
              "As Columbus braved the seas, we now venture into the vast oceans
              of AGI. The age of AGI exploration has dawned, and the horizons
              are boundless."
            </p>

            <div className="flex items-center space-x-3 sm:space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 sm:w-12 h-10 sm:h-12 bg-[#F5F5F5]/10 hover:bg-[#F5F5F5]/20 border border-[#F5F5F5]/20 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
                  aria-label={social.label}
                >
                  <social.icon
                    size={16}
                    className="text-[#888888] sm:w-5 sm:h-5"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-base sm:text-lg font-degular text-[#F5F5F5] mb-6 sm:mb-8">
              Navigation
            </h4>
            <ul className="space-y-4 sm:space-y-6">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="group flex items-center justify-between text-[#888888] hover:text-[#F5F5F5] transition-colors duration-200 font-degular tracking-wide text-sm sm:text-base"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 sm:w-4 sm:h-4"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-base sm:text-lg font-degular text-[#F5F5F5] mb-6 sm:mb-8">
              Get Started
            </h4>
            <div className="space-y-4 sm:space-y-6">
              <p className="text-sm sm:text-base text-[#888888] font-degular tracking-wide leading-relaxed">
                Ready to explore the future of autonomous intelligence?
              </p>
              <button className="bg-[#6D28D9] hover:bg-[#5B21B6] text-[#F5F5F5] px-4 sm:px-6 py-3 sm:py-4 rounded-full font-degular-medium transition-all duration-200 w-full hover:scale-105 text-sm sm:text-base">
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#888888]/20 mt-12 sm:mt-16 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <p className="text-[#888888] font-degular tracking-wide text-sm sm:text-base">
            © 2025 AGAI. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 sm:space-x-8">
            <a
              href="#"
              className="text-[#888888] hover:text-[#F5F5F5] font-degular tracking-wider transition-colors duration-200 text-sm sm:text-base"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-[#888888] hover:text-[#F5F5F5] font-degular tracking-wider transition-colors duration-200 text-sm sm:text-base"
            >
              Terms of Service
            </a>
          </div>
        </div>
        <div className="w-full">
          <p className="text-[#888888] font-degular tracking-wide text-xs sm:text-sm mt-4 sm:mt-12">
            The Emergence of an AGI-Powered Alpha Agent Rooted in the publicly
            disclosed 2017 “Multi-Agent AI DAO” prior art, the AGI ALPHA AGENT
            utilizes $AGIALPHA tokens purely as utility tokens—no equity, no
            profit-sharing—to grant users prepaid access to the AGI ALPHA
            AGENT’s capabilities. AGI ALPHA AGENT & $AGIALPHA — TERMS &
            CONDITIONS Utility Purpose $AGIALPHA tokens provide prepaid access
            to AGI ALPHA AGENT (ALPHA.AGENT.AGI.Eth) services. They confer no
            equity, profit-sharing, or investment rights. Non-Refundable
            Transactions Purchases of $AGIALPHA tokens are final. No refunds or
            cancellations shall be granted under any circumstances. No Value
            Guarantee The issuer makes no representation regarding $AGIALPHA’s
            exchange value or liquidity in any fiat or cryptocurrency market.
            Users bear all financial risks, including complete loss of value.
            Regulatory Compliance Each user must abide by all applicable laws
            (including AML/CTF) in acquiring, holding, and using $AGIALPHA
            tokens. The issuer disclaims responsibility for any user’s
            non-compliance. Experimental Nature $AGIALPHA remains experimental.
            Holding these tokens does not grant rights to future revenue,
            income, or any other financial or governance interest. No Warranties
            All materials, including $AGIALPHA, are provided “as is.” The issuer
            disclaims all warranties, express or implied, and may modify or
            discontinue any aspect without notice. Liability & Indemnification
            To the fullest extent permitted by law, the issuer disclaims all
            liability for any losses or damages arising from or related to the
            use, or inability to use, $AGIALPHA. You agree to indemnify and hold
            harmless the issuer from any claims or damages arising out of your
            use or misuse of $AGIALPHA tokens. Changes & Acceptance The issuer
            may amend these Terms & Conditions at any time, subject to
            regulatory obligations. Users should periodically review the most
            current version at https://www.montreal.ai/.
            (https://www.montreal.ai/) Continued use constitutes acceptance of
            all modifications.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
