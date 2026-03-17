import Button from "@/components/Button";
import starBg from "@/assets/stars.png"
import grdiLineBg from "@/assets/grid-lines.png"
import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import React, { RefObject, useCallback, useEffect, useTransition } from "react";

const useRelativeMousePostion = (to : RefObject<HTMLElement>) => {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const upadeMouseMove = useCallback(( event : MouseEvent) => {
     if(!to.current) return;
     const { top , left } = to.current.getBoundingClientRect()
      mouseX.set(event.x - left)
      mouseY.set(event.y - top)
  }, [to, mouseX, mouseY])

  useEffect(() => {
    
    window.addEventListener("mousemove" , upadeMouseMove)

    return () => {
      window.removeEventListener("mousemove", upadeMouseMove)
    }
  },[upadeMouseMove])
  return [mouseX , mouseY]
}


export const CallToAction = () => {

  const sectionRef = React.useRef(null)
  const borderDivRef = React.useRef(null)
  const { scrollYProgress} = useScroll({
    target:sectionRef,
    offset:["start end","end start"]
  })
  
  const [mouseX , mouseY] = useRelativeMousePostion(borderDivRef)

  const backgroundPositionY = useTransform(scrollYProgress , [0 , 1] , [-300 , 300])
  
  const maskImage = useMotionTemplate`radial-gradient(40% 40% at ${mouseX}px ${mouseY}px, black, transparent)`

  return <section ref={sectionRef} className="py-20 md:py-24">
    <div className="container">
      <motion.div className="border border-white/20 rounded-xl
      overflow-hidden relative py-24 group"
      ref={borderDivRef}
      animate={{
        backgroundPositionX: starBg.width
      }}

      transition={{
         duration:50,
         repeat:Infinity,
         ease:"linear"
      }}
        style={{
          backgroundImage: `url(${starBg.src})`,
          backgroundPositionY
        }}>
        <div className="absolute inset-0 bg-[rgb(74,32,138)] bg-blend-overlay 
        [mask-image:radial-gradient(40%_40%_at_50%_35%,black,transparent)] group-hover:opacity-0
        transition duration-700"
          style={{
            backgroundImage: `url(${grdiLineBg.src})`
          }}></div>
          <motion.div className="absolute inset-0 bg-[rgb(74,32,138)] bg-blend-overlay  opacity-0 
        group-hover:opacity-100  transition duration-700"
          style={{
            maskImage,
            backgroundImage: `url(${grdiLineBg.src})`
          }}></motion.div>
        <div className="relative flex flex-col items-center">
          <h1 className="text-5xl md:text-6xl max-w-md tracking-tighter text-center font-medium">
            AI-driven SEO for everyone.</h1>
          <p className="text-center text-lg md:text-xl max-w-xs text-white/70 mt-5 mb-5 px-4 tracking-tighter">
            Achieve clear, impactful results without the complexity.
          </p>
          <Button>Join waitlist</Button>
        </div>
      </motion.div>
    </div>
  </section>;
};
