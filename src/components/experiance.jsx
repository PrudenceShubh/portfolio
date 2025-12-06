
// import React from "react";
// import { experience } from "../assets/ProjectUtils/experiance";
// import Normalbuttons from "./uicomponents/normalbutton";

// const Experiance = () => {
//   return (
//     <div className="pt-16 w-full flex flex-col flex-wrap ">
//       <div >
//         <p className="font-light text-l text-[#909092]">Featured</p>
//         <h1 className="text-2xl font-bold ">Experiences</h1>
//       </div>

//       <div className=" pt-8">
//         {experience.map((item, index) => (
//           <div key={index} >
           
//             <div className="flex    justify-between ">
//                 <div className="text-l font-light" >
//               <h2>{item.name}</h2>
//               <h3>{item.role}</h3>
//             </div>

//             <div >
//               <p>{item.date}</p>
//               <p>{item.place}</p>
//             </div>
//             </div>

          
//             <div  className="pt-6">
//               <h4 className="font-bold ">Technologies & Tools</h4>
//               <ul className="flex gap-2 pt-2">
//                 {item.techUsed.map((tech, i) => (
//                   <li key={i}>
//                    <Normalbuttons>
//                     {tech.icon && <img className="h-4" src={tech.icon} alt={tech.name} />}
//                     {tech.name}
//                    </Normalbuttons>
//                   </li>
//                 ))}
//               </ul>
//             </div>

           
//             <div >
//               {/* <h4>Key Takeaways:</h4> */}
//               <ul className="pt-3">
//                 {item.takeaways.map((point, i) => (
//                   <li className=" text-[#909092]" key={i}><span className="font-bold">. </span>{point}</li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Experiance;

import React from "react";
import { experience } from "../assets/ProjectUtils/experiance";
import Normalbuttons from "./uicomponents/normalbutton";

const Experiance = () => {
  return (
    <div className="pt-16 lg:pl-4 lg:pr-4 w-full px-4 sm:px-0 flex flex-col max-w-4xl mx-auto">
      {/* Section Header */}
      <div>
        <p className="font-light text-sm sm:text-base text-[#909092]">Featured</p>
        <h1 className="text-xl sm:text-2xl font-bold">Experiences</h1>
      </div>

      {/* Experience List */}
      <div className="pt-8 space-y-10">
        {experience.map((item, index) => (
          <div key={index} className="border-b border-white/10 pb-6">
            {/* Top Row: Name/Role - Date/Place */}
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="text-sm sm:text-base font-light">
                <h2 className="font-semibold text-base sm:text-lg">
                  {item.name}
                </h2>
                <h3 className="text-[#909092]">{item.role}</h3>
              </div>

              <div className="text-xs sm:text-sm text-right sm:text-right text-[#909092]">
                <p>{item.date}</p>
                <p>{item.place}</p>
              </div>
            </div>

            {/* Technologies & Tools */}
            <div className="pt-6">
              <h4 className="font-bold text-sm sm:text-base">
                Technologies &amp; Tools
              </h4>
              <ul className="flex flex-wrap gap-2 pt-2">
                {item.techUsed.map((tech, i) => (
                  <li key={i}>
                    <Normalbuttons>
                      {tech.icon && (
                        <img
                          className="h-4 w-4 object-contain mr-1"
                          src={tech.icon}
                          alt={tech.name}
                        />
                      )}
                      <span className="text-xs sm:text-sm">{tech.name}</span>
                    </Normalbuttons>
                  </li>
                ))}
              </ul>
            </div>

            {/* Takeaways */}
            <div>
              <ul className="pt-3 space-y-1">
                {item.takeaways.map((point, i) => (
                  <li
                    className="text-xs sm:text-sm text-[#909092] leading-relaxed"
                    key={i}
                  >
                    <span className="font-bold mr-1">•</span>
                    {point}
                  </li>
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
