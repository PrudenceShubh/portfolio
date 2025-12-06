import React from "react";

const TooltipButton = ({ children, text }) => {
  return (
    <div className="relative group flex items-center">
      {/* The Button */}
      <button className="p-2 rounded-full transition-colors duration-200">
        {children}
      </button>

      {/* Tooltip */}
      <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap 
        bg-gray-900 text-white text-sm px-2 py-1 rounded opacity-0 group-hover:opacity-100 rounded 
        group-hover:translate-y-[-2px] pointer-events-none transition-all duration-200">
        {text}
      </span>
    </div>
  );
};

export default TooltipButton;
