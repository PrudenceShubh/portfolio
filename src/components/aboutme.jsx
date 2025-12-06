import React, { useContext } from 'react'
import Normalbuttons from "../components/uicomponents/normalbutton";
import TooltipButton from"../components/uicomponents/tooltip"
import userprofileimg from "../assets/profile/WhatsApp Image 2024-02-29 at 22.30.15_b880c019.jpg";
import reactsvg from "../assets/images/react-svgrepo-com.svg";
import javascriptsvg from "../assets/images/javascript-logo-svgrepo-com.svg";
import nextjssvg from "../assets/images/next-js-svgrepo-com.svg";
import htmlsvg from "../assets/images/html-5-svgrepo-com.svg";
import csssvg from "../assets/images/css-3-svgrepo-com.svg";
// import telwindsvg from "../assets/images/Tailwind CSS (1).svg"
import mongosvg from "../assets/images/mongodb-svgrepo-com.svg"
import nodejs from "../assets/images/node-js-svgrepo-com.svg"
import { Themecontext } from '../context/themehandler/themecontext';
import Github from './uicomponents/github';



const icons = [
  
  { Icon: reactsvg, label: "react" },
  { Icon: javascriptsvg, label: "Javascript" },
  { Icon: nextjssvg, label: "Next js" },
  { Icon: htmlsvg, label: "HTML5" },
  { Icon: csssvg, label: "CSS3" },
//   { Icon: telwindsvg, label: "Telwind" },
  { Icon: mongosvg, label: "MongoDb" },
  { Icon: nodejs, label: "Node js" },
 
];


const Aboutme = () => {
 const {theme} = useContext(Themecontext)
    
  return (
    <div className='pt-16 max-sm:pl-4 max-sm:pr-4 max-lg:pr-4 max-lg:pl-4 pb-6'>
      <div className='pt-2 pb-2'>
        <p className='text-l font-light text-[#909092]'>About </p>
        <p className='font-bold text-2xl'>Me</p>
      </div>
      <div className='flex gap-4 h-auto flex-wrap pt-2 pb-4 '>
        <img className='h-65 w-50 object-cover  shadow-2xl  border-1 border-gray-400 rounded-xl ' src={userprofileimg} alt="user profile" />
        <div className='flex flex-col gap-1.5'>
            <p className='text-2xl font-bold'>Shubham Kumar Vishwakarma</p>
            <p className=' text-[#909092] pt-3 pb-2'>I am a full-stack web developer skilled in building responsive, user-focused applications using the MERN stack. I work with React, Express, MongoDB, Node.js, and Tailwind CSS to create clean interfaces and scalable backends. I enjoy integrating APIs, designing modular components, and developing dynamic, interactive features that enhance user experience.</p>
            <p className='pt-2 font-semibold text-[#909092]'>Skills </p>
            <div className='flex h-full '>
                {icons.map(({Icon , label }, index)=>(
                <div key={index} className='w-12'>
                    <TooltipButton text={label}>
                        <img src={Icon} alt="" />
                    </TooltipButton>
                </div>
        ))}
        </div>
        </div>
      
      </div>

        {/* // github contributions */}
        <div className='pt-16'>
            <div>
                <p className=' font semi-bold '>Featured</p>
                <h1 className='text-xl  font-semibold'>GitHub Activity</h1>
            </div>
            <Github/>
        </div>

    </div>
  )
}

export default Aboutme
