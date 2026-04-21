import React from 'react'
import assets from './assets/assets'
import { motion } from "motion/react"
function Footer() {
  return (
    <motion.div
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0}}
    viewport={{ once: true }}
    transition={{duration:0.8}}
     className='bg-slate-50 mt-20 pt-10 sm:pt-10 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40 '>
      <div className='flex justify-between gap-10 max-lg:flex-col items-center'>
        <motion.div 
        initial={{opacity:0,x:-30}}
        whileInView={{opacity:1,x:0}}
        viewport={{ once: true }}
        transition={{duration:0.6, delay:0.2}}
        className='space-y-7 text-gray-700'>
            <img src={assets.logo} alt="Agency AI - Home " className='w-32 sm:w-40' srcset="" />
            <p className='max-w-md text-sm'>From strategy to execution, we craft digital solutions that move your business forward. </p>
            <ul className='flex gap-8'>
                <li><a href="#" className='text-gray-700  text-sm transition-transform focus:outline-none '>Home</a></li>
                <li><a href="#services" className='text-gray-700  text-sm transition-colors focus:outline-none focus:ring-2 px-1'>Services</a></li>
                <li><a href="#our-work" className='text-gray-700 text-sm transition-colors focus:outline-none focus:ring-2 px-1'>Our work</a></li>
                <li><a href="#contact-us" className='text-gray-700  text-sm transition-colors focus:outline-none focus:ring-2 px-1'>Contact us</a></li>
            </ul>
        </motion.div>
        <motion.div 
        initial={{opacity:0,x:30}}
        whileInView={{opacity:1,x:0}}
        viewport={{ once: true }}
        transition={{duration:0.6, delay:0.2}}
        className='text-gray-600 max-sm:text-center'>
         <h3 className=' font-semibold'>Subscribe to our newsletter</h3>
         <p className='text-sm mt-2 mb-6'>The latest news, articles, and resources, sent to your inbox weekly.</p>
         <div className='flex gap-3'>
            <input type="email" placeholder='Enter your email' 
            className='p-3 flex-1  w-2/3 rounded-lg border border-gray-300 outline-none'/>
            <button type='submit'
            className='bg-primary text-white px-6 py-2 rounded-lg text-sm hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2'>Subscribe</button>
         </div>
        </motion.div>
      </div>
      <hr className='border border-gray-300 my-6' />
      <motion.div
       initial={{opacity:0}}
       whileInView={{opacity:1}}
       viewport={{ once: true }}
       transition={{duration:0.5, delay:0.4}}
       className='pb-6 text-sm text-gray-500 flex 
      justify-center sm:justify-between gap-4 flex-wrap'>
        <p>Copyright 2025 © agency.ai  -  All Right Reserved.</p>
        <div className='flex items-center justify-between gap-4'>
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.instagram_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Footer
