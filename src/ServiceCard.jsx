import { useState, useRef } from "react"
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react"
function ServiceCard({service, index}) {
    const [position, setPosition] = useState({x: 0, y: 0})
    const [visible, setVisible] = useState(false)
    const divRef =useRef(null)
    const handleMouseMove = (e) => {
      const bounds = divRef.current.getBoundingClientRect()
      setPosition({x: e.clientX - bounds.left, y: e.clientY - bounds.top})
    }

   
  return (
    <motion.div 
    initial={{opacity:0,y:30}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.5,delay:index * 0.2}}
    className='relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl 
    border border-gray-200 shadow-2xl shadow-gray-100'
    onMouseEnter={()=> setVisible(true)}
    onMouseLeave={()=> setVisible(false)}
    ref={divRef}
    onMouseMove={handleMouseMove}>
      <div className={`pointer-events-none blur-2xl rounded-full absolute z-0 
      bg-linear-to-r from-indigo-500 to-purple-500 opacity-70 ${visible ? "opacity-70" : "opacity-0"}
      w-75 h-75 transition-opacity duration-500 mix-blend-lighten `}
      style={{top:position.y - 150 , left:position.x -150}}/>

      <div key={index} className='flex items-center gap-10 p-8 hover:p-7.5
      hover:m-0.5 transition-all rounded-[10px] bg-white z-10 relative'>
        <div className="bg-gray-100  rounded-full">
          <img src={service.icon} alt="" className='bg-white rounded-full
          max-w-24 m-2'/>
        </div>
        <div className='flex-1'>
          <h3 className='font-bold'>{service.title}</h3>
          <p className='text-sm mt-2'>{service.description}</p>
        </div>
      </div>  
    </motion.div>
    
  )
}

export default ServiceCard

