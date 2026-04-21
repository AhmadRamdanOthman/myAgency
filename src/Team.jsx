import {teamData} from './assets/assets.js'
import Title from "./Title.jsx"
import { motion } from "motion/react"

function Team() {
  return (
    <motion.div
     initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
     className='flex flex-col items-center
     gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30  text-gray-700 '>
      <Title title={"Meet the team"} desc={"A passionate team of digital experts dedicated to your brand’s success."}/>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {teamData.map((team, index) => (
          <motion.div 
          initial={{opacity:0,y:20}}
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.4,delay:index * 0.1}}
          className="flex items-center  gap-5 p-4 max-sm:flex-col
          rounded-xl border border-gray-100 bg-white shadow-xl shadow-gray-100
          hover:scale-103 duration-400 transition-all " key={index}>
            <img src={team.image} alt={team.title} className="w-12 h-12 rounded-full" />
            <div className='flex-1'>
              <h3 className="font-bold text-sm">{team.name}</h3>
              <p className="text-xs opacity-60">{team.title}</p>
            </div>
          </motion.div>
        ))}
      </div> 
    </motion.div>
  )
}

export default Team
