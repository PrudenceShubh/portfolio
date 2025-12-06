import React from 'react'
import thoughtimage from "../assets/images/Screenshot_2025-12-06_000640-removebg-preview.png"

const Thought = () => {
  return (
    <div className='pt-20 max-sm:pl-2 max-sm:pr-2 max-lg:pl-2 max-lg:pr-2 pb-20'>
      <div className="relative border border-[#909092] pt-10 pb-10 px-6 rounded-4xl overflow-hidden">

        {/* Background Image + Blur */}
        <div
          className="absolute inset-0 h-20 blur-lg opacity-100"
          style={{ backgroundImage: `url(${thoughtimage})` }}
        ></div>

        {/* Content */}
        <div className="relative  z-10 flex flex-col gap-4">
          <p className="text-xl">
            "A man who is master of patience is master of everything else."
          </p>
          <p className="text-end text-xl text-[#909092]">
            — George Savile
          </p>
        </div>

      </div>
    </div>
  )
}

export default Thought
