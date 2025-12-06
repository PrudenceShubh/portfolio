import React, { useContext, useState } from "react";
import { projectDetails } from "../assets/ProjectUtils/projectfile";
import Normalbuttons from "./uicomponents/normalbutton";
import { Themecontext } from "../context/themehandler/themecontext";
import { FaGithub } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa";


const ProjectSection = () => {
  const [activate, setactivate] = useState(null);
  const { theme } = useContext(Themecontext);

  return (
    <div className=" pt-16  ">
      <div className="text-l max-sm:pl-4 max-lg:pl-4  pt-2    ">
        <p className="font-light text-l text-[#909092]">Featured</p>
        <p className="text-2xl font-bold">Projects</p>
      </div>
      <div className="grid grid-cols-2 max-sm:grid-cols-1  relative w-full h-auto  pt-8 items-center justify-center  gap-10 ">
        {projectDetails.map((items) => (
          <div
            key={items.id}
            className="border rounded-xl p-7"
            onClick={() => {
              setactivate(items);
            }}
          >
            <img
              className="border-none  rounded-l"
              src={items.src}
              alt=""
              srcSet=""
            />
            <div className="flex justify-between text-xl gap-5 pt-2  ">
              <p>{items.title}</p>
              <div className="flex  gap-2">
                <a
                  href={items.gitlink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub />
                </a>
                <a
                  href={items.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGlobe />
                </a>
              </div>
            </div>
            <div className="pt-2  text-[#909092] ">
              <p>{items.description}</p>
              {/* <p>{items.learnings}</p> */}
            </div>
            <div className="pt-3">
              <p>technology</p>
              <div className="flex flex-wrap pt-3  gap-2">
                {items.techStack.map((item, index) => (
                  <Normalbuttons key={index}>
                    <p>{item}</p>
                  </Normalbuttons>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* //model */}
      {activate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => {
            setactivate(null);
          }}
        >
          <div
            className=" flex items-center justify-center "
            onClick={(e) => {
              e.stopPropagation();
            }}
          >
            <div
              className={`w-130 max-sm:w-full p-4 rounded-xl shadow-xl flex justify-center   ${
                theme === "dark"
                  ? "bg-white text-black "
                  : "bg-black/90 text-white  "
              }`}
            >
              <div className=" flex flex-col   items-center   w-full ">
                <p className=" font-bold shadow-xl  text-2xl text-center border-b  ">
                  {activate.title}
                </p>
                <div className="flex justify-center pt-4  w-full">
                  <img
                    src={activate.src}
                    alt={activate.title}
                    className=" border-none w-[95%] rounded-xl shadow-2xl"
                  />
                </div>
                <div className="flex flex-col gap-1 pt-2 w-[90%]">
                  <div>
                    <p className="text-xl font-bold pt-2">Description</p>
                    <p className="">{activate.description}</p>
                  </div>
                  <div>
                    <p className="text-xl font-bold pt-2 ">earnings</p>
                    <p className="">{activate.learnings}</p>
                  </div>
                </div>
                <div className="pt-5">
                  <a
                    href={activate.liveLink}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xl hover:text-red-500 font-bold"
                  >
                    Visit website
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectSection;
