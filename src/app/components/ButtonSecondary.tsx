import { useTheme } from "next-themes";
import React from "react";

const ButtonSecondary = ({
  text,
  Icon,
}: {
  text: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}) => {
  const { theme } = useTheme();

  return (
    <button className="w-fit group px-[15px] py-[3px] flex items-center justify-center gap-1 border-2 border-black dark:border-white !rounded-full text-[#1C1C1C] dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-[14px] font-degular-medium tracking-widest cursor-pointer transition-all duration-500 !outline-none">
      {text}
      <Icon className="size-4 group-hover:translate-x-1 transition-all duration-500" />
    </button>
  );
};

export default ButtonSecondary;
