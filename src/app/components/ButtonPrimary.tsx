import React from "react";

const ButtonPrimary = ({
  text,
  Icon,
  invert,
  onClick,
}: {
  text: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  invert?: boolean;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={`w-fit group px-[15px] py-[5px] flex items-center justify-center gap-1 text-[14px] font-degular-medium tracking-widest !rounded-full cursor-pointer transition-all duration-500 !outline-none ${
        invert ? "bg-heading-invert text-heading" : "bg-heading text-heading-invert"
      }`}
    >
      {text}
      <Icon className="size-4 group-hover:translate-x-1 transition-all duration-500" />
    </button>
  );
};

export default ButtonPrimary;
