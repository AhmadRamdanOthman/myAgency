import React from 'react'
import Title from "./Title.jsx"
import assets from "./assets/assets.js"
import toast from 'react-hot-toast';
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react"
function ContactUs() {
    

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "7f58ea4b-f2b6-4667-814c-b8c0b65837c0");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    try {
      if (data.success) {
        toast.success("Message sent successfully!");
        event.target.reset();
      } else {
        toast.error("Message failed to send. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Please try again.");
    }
  };
  return (
    <motion.div 
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{staggerChildren:0.2}}
    id='contact-us' className='flex flex-col items-center
     gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30  text-gray-700 '>
        <Title title={"Reach out to us"} desc={"Ready to grow your brand? Let’s connect and build something exceptional together."}/>
        <motion.form 
        initial={{opacity:0,y:30}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.5, delay:0.5}}
        viewport={{once:true}}
        className='grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full' onSubmit={onSubmit}>
            
                <div >
                    <label htmlFor="email">Your name</label>
                    <div className='flex pl-3 rounded-lg border border-gray-300'>
                        <img src={assets.person_icon} alt="" />
                        <input type="text" name="name" placeholder='Enter your name'
                        className='w-full p-3 text-sm outline-none'/>
                    </div>
                </div>
                <div >
                    <label htmlFor="email">Your email</label>
                    <div className='flex pl-3 rounded-lg border border-gray-300'>
                        <img src={assets.email_icon} alt="" />
                        <input type="email" name="email" placeholder='Enter your email'
                        className='w-full p-3 text-sm outline-none'/>
                    </div>
                </div>
            
            <div className='col-span-2'>
                <p className='mb-2 text-sm font-medium'>Message</p>
                <textarea name='message' rows={8} placeholder='Enter your message'
                className='w-full p-3 text-sm outline-none rounded-lg border border-gray-300'></textarea>
            </div>
            <button type="submit"
            className='w-max flex gap-2 bg-primary text-white
            text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103
            transition-all'>Submit <img src={assets.arrow_icon} alt="" /></button>
        </motion.form>
    </motion.div>
  )
}

export default ContactUs
