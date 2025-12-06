import React, { useContext, useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import { FaGithub } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa";
import { Themecontext } from "../../context/themehandler/themecontext";

const ProjectSection = () => {
  const { theme } = useContext(Themecontext);
  const [project, setproject] = useState([]);
  useEffect(() => {
    (async () => {
      const response = await axios.get("/api/shubh/projects");
      if (response.data.success) {
        setproject(response.data.projects);
        console.log(response.data.projects);
      } else {
        console.log("No project found");
      }
    })();
  }, []);

  return (
    <div className=" flex flex-col gap-3 ">
      <div>
        <div className="text-xl font-light">featured</div>
        <div className="text-3xl font-bold ">Projects</div>
      </div>
      <div>
        <div className="grid  grid-cols-2 gap-3 ">
          {project.map((p) => (
            <div
              key={p.id}
              className={`flex  flex-col rounded-xl inset-shadow-sm inset-shadow-indigo-300 ${
                theme === "light"
                  ? "bg-slate-50 text-black"
                  : " bg-[#171717] text-white "
              }   gap-2   h-100  `}
            >
              <div className="overflow-hidden bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 relative rounded-t-xl shadow-2xl">
                <img
                  src={p.img}
                  alt="Project image"
                  className="h-60 w-full object-cover left-20 mr-20 transform rotate-[-15deg] translate-x-12 rounded translate-y-5   scale-110"
                />
              </div>

              <div className="pl-3 pr-3">
                <div className="flex items-center  justify-between">
                  <div className="text-xl font-bold">{p.title}</div>
                  <div className="flex gap-2 text-2xl">
                    <a href="">
                      <FaGlobeAmericas />
                    </a>
                    <a href="">
                      <FaGithub />
                    </a>
                  </div>
                </div>
                <div className=" text-m py-2 font-light text-l">{p.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectSection;
