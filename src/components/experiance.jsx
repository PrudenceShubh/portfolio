import React from "react";
import { experience } from "../assets/ProjectUtils/experiance";
import Normalbuttons from "./uicomponents/normalbutton";

const Experiance = () => {
  return (
    <div className="pt-16">
      <div >
        <p className="font-light text-l text-[#909092]">Featured</p>
        <h1 className="text-2xl font-bold ">Experiences</h1>
      </div>

      <div className=" pt-8">
        {experience.map((item, index) => (
          <div key={index} >
           
            <div className="flex   justify-between ">
                <div className="text-l font-light" >
              <h2>{item.name}</h2>
              <h3>{item.role}</h3>
            </div>

            <div >
              <p>{item.date}</p>
              <p>{item.place}</p>
            </div>
            </div>

          
            <div  className="pt-6">
              <h4 className="font-bold ">Technologies & Tools</h4>
              <ul className="flex gap-2 pt-2">
                {item.techUsed.map((tech, i) => (
                  <li key={i}>
                   <Normalbuttons>
                    {tech.icon && <img className="h-4" src={tech.icon} alt={tech.name} />}
                    {tech.name}
                   </Normalbuttons>
                  </li>
                ))}
              </ul>
            </div>

           
            <div >
              {/* <h4>Key Takeaways:</h4> */}
              <ul className="pt-3">
                {item.takeaways.map((point, i) => (
                  <li className=" text-[#909092]" key={i}><span className="font-bold">. </span>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experiance;