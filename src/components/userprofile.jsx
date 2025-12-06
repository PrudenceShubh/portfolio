import React, { useContext } from "react";
import Normalbuttons from "../components/uicomponents/normalbutton";
import userprofileimg from "../assets/profile/WhatsApp Image 2024-02-29 at 22.30.15_b880c019.jpg";
import reactsvg from "../assets/images/react-svgrepo-com.svg";
import javascriptsvg from "../assets/images/javascript-logo-svgrepo-com.svg";
import nextjssvg from "../assets/images/next-js-svgrepo-com.svg";
import htmlsvg from "../assets/images/html-5-svgrepo-com.svg";
import csssvg from "../assets/images/css-3-svgrepo-com.svg";
import telwindsvg from "../assets/images/Tailwind CSS.svg"
import mongosvg from "../assets/images/mongodb-svgrepo-com.svg"
import nodejs from "../assets/images/node-js-svgrepo-com.svg"


import { Themecontext } from "../context/themehandler/themecontext";
import ConnectionButtons from "./connectionButtons";

const Userprofile = () => {
  const { theme } = useContext(Themecontext);

  return (
    <div className="flex max-sm:pl-4 max-sm:pr-4 max-lg:pl-4 max-lg:pr-4 flex-col pt-58">
      <div>
        <img className="w-24 max-sm:w-30 max-lg:w-30 rounded-full" src={userprofileimg} alt="User" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="text-4xl max-sm:font- pt-5 font-semibold">
          Hi, I'm Shubham ~{" "}
          <span className="text-gray-400 text-[#909092]">A Full Stack Web Developer.</span>
        </div>

        <div className="flex gap-2 items-center">
          <p className="text-xl  leading-relaxed text-[#909092] flex flex-wrap gap-2 items-center">
            I build interactive web apps using{" "}
            <Normalbuttons>
              <img className="h-4" src={reactsvg} alt="React" /> React
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={javascriptsvg} alt="JS" /> Javascript
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={nextjssvg} alt="Next.js" /> Next.js
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={htmlsvg} alt="HTML" /> HTML
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={csssvg} alt="CSS" /> CSS
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={telwindsvg} alt="CSS" /> CSS
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={mongosvg} alt="CSS" /> CSS
            </Normalbuttons>
            <Normalbuttons>
              <img className="h-4" src={nodejs} alt="CSS" /> CSS
            </Normalbuttons>
            and I’m enthusiastic about{" "}
            <span
              className={`${theme === "dark" ? "text-white" : "text-black"}`}
            >
              Machine Learning
            </span>
            .
          </p>
        </div>

        <div className="flex gap-3">
          <Normalbuttons>Resume /CV</Normalbuttons>
          <a href="mailto:shubham.work.holder@gmail.com"><Normalbuttons>Get in touch </Normalbuttons></a>
        </div>

        <div>
          <ConnectionButtons/>
        </div>
      </div>
    </div>
  );
};

export default Userprofile;
