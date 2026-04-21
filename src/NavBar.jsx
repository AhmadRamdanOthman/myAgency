/* eslint-disable no-unused-vars */

import assets from './assets/assets.js'
import { useState } from 'react'
import { motion } from "motion/react"
function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    

  return (
    <motion.header 
    initial={{opacity:0,y:-50}}
    animate={{opacity:1,y:0}}
    transition={{duration:0.6, ease:"easeOut"}}
     className='sticky top-0 z-20 '>
        <div className="navbar flex items-center justify-between px-4 sm:px-12 lg:px-24 xl:px-40 py-4 backdrop-blur-xl font-medium bg-black/10 ">
        <a href="#" className='focus:outline-none focus:ring-2 focus:ring-primary rounded-lg'>
            <img src={assets.logo} alt="Agency AI - Home " className='w-32 sm:w-40' srcset="" />
        </a>
        {/* display desktop */}
            <ul className='hidden sm:flex justify-center gap-5'>
                <li className='hover:scale-105  transition-transform'><a href="#" className='text-gray-700  text-sm transition-transform focus:outline-none '>Home</a></li>
                <li className='hover:scale-105 transition-transform'><a href="#services" className='text-gray-700  text-sm transition-colors focus:outline-none focus:ring-2 px-1'>Services</a></li>
                <li className='hover:scale-105 transition-transform'><a href="#our-work" className='text-gray-700 text-sm transition-colors focus:outline-none focus:ring-2 px-1'>Our work</a></li>
                <li className='hover:scale-105 transition-transform' ><a href="#contact-us" className='text-gray-700  text-sm transition-colors focus:outline-none focus:ring-2 px-1'>Contact us</a></li>
            </ul>
            <a href="#contact-us" className='hidden sm:flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full text-sm hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'>
                Connect
                <img src={assets.arrow_icon} alt="" />
            </a>
            {/* display desktop */}
            {/* display mobile */}

             <div className='sm:hidden'onClick={() => setIsMenuOpen(true)}>
                <img src={assets.menu_icon} alt="menu" 
                className='w-8 cursor-pointer hover:scale-105 transition-transform' srcset="" />
            </div> 
            <div className={`sm:hidden ${isMenuOpen ? "max-sm:w-1/3 ease-in-out transition-all" : " max-sm:w-0 max-sm:h-0 max-sm:p-0 transition-all "} 
            max-sm:fixed top-0 right-0 bottom-0 flex  max-sm:flex-col items-end gap-10 
             max-sm:h-full  max-sm:min-h-screen   bg-primary p-2 z-50 `}>
                <img src={assets.close_icon} alt="menu" className='w-8 cursor-pointer
                 hover:scale-105 transition-transform'  onClick={() => setIsMenuOpen(false)}/>
                <div className='flex flex-col gap-2 items-start w-full text-center '>
                    <a href="#" onClick={()=>setIsMenuOpen(false)} 
                    className='w-full p-2 rounded-md text-white text-sm  hover:scale-105 
                    transition-transform bg-black/10'>Home</a>
                    <a href="#services" onClick={()=>setIsMenuOpen(false)} 
                    className='w-full p-2 rounded-md text-white hover:scale-105
                     text-sm hover:border-b-2 border-white bg-black/10'>Services</a>
                    <a href="#our-work" onClick={()=>setIsMenuOpen(false)} 
                    className='w-full p-2 rounded-md text-white hover:scale-105 text-sm 
                    hover:border-b-2 border-white bg-black/10'>Our work</a>
                    <a href="#contact-us" onClick={()=>setIsMenuOpen(false)} 
                    className='w-full p-2 rounded-md text-white hover:scale-105 text-sm 
                    hover:border-b-2 border-white bg-black/10'>Contact us</a>
                </div>
            </div>
            {/* display mobile */}
        </div>
     </motion.header>
  )
}

export default NavBar
