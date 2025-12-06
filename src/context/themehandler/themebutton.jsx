import React, { useContext } from 'react';
import { Themecontext } from './themecontext';
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";


const Themebutton = () => {
  const { theme, handletheme } = useContext(Themecontext);

  return (
    <button onClick={handletheme} className='text-l max-sm:text-2xl border rounded-full p-1'>
      {theme=="dark"? <MdDarkMode/> : <MdLightMode/>}
    </button>
  );
};

export default Themebutton;
