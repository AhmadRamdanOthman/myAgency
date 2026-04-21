import assets from "./assets/assets"
import Title from "./Title"
import ServiceCard from "./ServiceCard"
import { motion } from "motion/react"

function Services() {
 const serviceData =[
    {
        title:"Advertising",
        description: "We turn bold ideas into powerful digital solutions that connect,engage...",
        icon: assets.ads_icon
    },
    {
        title:"Content marketing",
        description: "We help you execute your plan and deliver results.",
        icon: assets.marketing_icon
    },
    {
        title:"Content writing",
        description: "We turn bold ideas into powerful digital solutions that connect....",
        icon: assets.content_icon
    },
    {
        title:"Social media",
        description: "We help you build a strong social media presence and engage with your audience.",
        icon: assets.social_icon
    },
 ]
  return(
    <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    transition={{staggerChildren:0.2}}
     id="services" className="relative flex flex-col 
    items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 
    text-gray-700 ">
        <img src={assets.bgImage2} alt="" className="absolute
        -top-110 -left-70 -z-1 "/>
        <Title title="How can we help?" desc="From strategy to execution, we craft digital solutions that move your business forward."/>
        <div className="flex flex-wrap items-center justify-center">
          {serviceData.map((service,index) => {
            return <ServiceCard key={index} index={index} service={service} />
          })
          
        }  
        </div>
    </motion.div>
  )
}
 
export default Services
