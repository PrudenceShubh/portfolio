import React from 'react'
import profileimg from "../assets/profile/WhatsApp Image 2024-02-29 at 22.30.15_b880c019.jpg"
import Themebutton from '../context/themehandler/themebutton'

const Navebar = () => {
  return (
    <div className="
      flex 
      w-full lg:w-[42%]          
      items-end justify-between 
      gap-5 pt-5 pb-4 
      backdrop-blur-sm bg-white/10 
      fixed top-0 px-6 
      border-b border-white/30 
      z-50 rounded-b-xl
    ">
      
      <div className="flex items-end max-sm:gap-2 max-lg:gap-2 gap-5">
        <img
          className="w-16 max-sm:w-20 max-lg:w-20 max-sm:h-20 max-lg:h-20 h-16 cursor-pointer border-b rounded-xl transition-transform duration-300 hover:scale-110 hover:shadow-xl"
          src={profileimg}
          alt="Profile"
        />

        <div className="cursor-pointer max-sm:text-l text-xl hover:border-b-2 hover:border-white transition-all">
          Projects
        </div>

        <div className="cursor-pointer max-sm:text-l text-xl hover:border-b-2 hover:border-white transition-all">
          About
        </div>

        <div className="cursor-pointer max-sm:text-l text-xl hover:border-b-2 hover:border-white transition-all">
          Experiences
        </div>
      </div>

      <div>
        <Themebutton />
      </div>

    </div>
  )
}

export default Navebar
  