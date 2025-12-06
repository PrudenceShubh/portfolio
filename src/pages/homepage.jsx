import React from 'react'
import Userprofile from '../components/userprofile'
import Navebar from '../components/navebar'
import ProjectSection from '../components/projectSection'
import Aboutme from '../components/aboutme'
import Experiance from '../components/experiance'
import Thought from '../components/thought'
import Footer from '../components/footer'


const Homepage = () => {
  return (
    <div className='min-h-screen w-full overflow-x-hidden'>
        
        <Navebar/>
        <Userprofile/>
        <Experiance/>
        <ProjectSection/>
        <Aboutme/>
        <Thought/>
        <Footer/>
   
    </div>
  )
}

export default Homepage
