import React, { useContext } from "react";
import { Themecontext } from "../../context/themehandler/themecontext";

const Normalbuttons = ({ children, onClick, className = "" }) => {
  const { theme } = useContext(Themecontext);

  return (
    <button
      onClick={onClick}
      className={`
        ${
          theme === "dark"
            ? " text-black  bg-white/15 border-white/30 text-white"
            : " text-black  border-black/20"
        }
        inline-flex items-center text-sm border border-dashed  py-1 px-2 rounded-md skill-inner-shadow self-end flex items-center gap-2 
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Normalbuttons;
