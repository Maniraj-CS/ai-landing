
import { DotLottieCommonPlayer, DotLottiePlayer } from "@dotlottie/react-player";
import productImage from "@/assets/product-image.png"
import Image from "next/image";
import { ComponentPropsWithoutRef, useEffect, useRef, useState } from "react";
import { useMotionTemplate, useMotionValue, motion, animate, ValueAnimationTransition } from "framer-motion";

interface ITabs {
  icon: string
  title: string
  isNew: boolean
  backgroundPositionX: number
  backgroundPositionY: number
  backgroundSizeX: number
}

const tabs = [
  {
    icon: "/assets/lottie/vroom.lottie",
    title: "User-friendly dashboard",
    isNew: false,
    backgroundPositionX: 0,
    backgroundPositionY: 0,
    backgroundSizeX: 150,
  },
  {
    icon: "/assets/lottie/click.lottie",
    title: "One-click optimization",
    isNew: false,
    backgroundPositionX: 98,
    backgroundPositionY: 100,
    backgroundSizeX: 135,
  },
  {
    icon: "/assets/lottie/stars.lottie",
    title: "Smart keyword generator",
    isNew: true,
    backgroundPositionX: 100,
    backgroundPositionY: 27,
    backgroundSizeX: 177,
  },
];

const FeatureTab = (
  props: (typeof tabs)[number] 
  & ComponentPropsWithoutRef<'div'>
  & { selected : boolean }
) => {
  
  const tabRef = useRef<HTMLDivElement | null>(null)
  const dotLotiRef = useRef<DotLottieCommonPlayer | null>(null)

  const xPercentage = useMotionValue(0)
  const yPercentage = useMotionValue(0)

  const maskImage = useMotionTemplate`radial-gradient(80px 80px at ${xPercentage}% ${yPercentage}%, black, transparent)`

  useEffect(() => {
    
    if(tabRef.current === null || !props.selected) return;

    xPercentage.set(0)
    yPercentage.set(0)
    const { height , width } = tabRef.current.getBoundingClientRect();
    const circumfrences = height * 2 + width * 2;

    const times = [
      0 , 
      width / circumfrences ,
      (width + height) / circumfrences,
      (width * 2 +  height) / circumfrences, 
      1
    ]
    const objectOptions: ValueAnimationTransition = {
      times,
      duration: 4,
      repeat: Infinity,
      ease: "linear",
      repeatType: "loop"
    }
    animate(xPercentage, [0, 100, 100, 0, 0], objectOptions)
    animate(yPercentage, [0, 0, 100, 100, 0], objectOptions)
  }, [ props.selected, xPercentage, yPercentage ])
  const handleTabeHover = () => {
    if (dotLotiRef.current === null) return;
    dotLotiRef.current.seek(0)
    dotLotiRef.current.play()
  }
  return <div
    ref={tabRef}
    onMouseMove={handleTabeHover}
    className="flex gap-2.5 items-center lg:flex-1 border border-white/50 rounded-xl p-2.5 relative"
    onClick={props.onClick}
    >
     {
      props.selected && (
        <motion.div
      style={{
        maskImage
      }}
      className="absolute inset-0 border border-[#A369FF] rounded-xl -m-px ">
    </motion.div>
      )
     }
    <div className="h-12 w-12  border border-white/50 rounded-lg inline-flex items-center justify-center">
      <DotLottiePlayer
        ref={dotLotiRef}
        className="h-8 w-8 m-3 "
        src={props.icon}
      ></DotLottiePlayer>
    </div>
    <p className="font-medium">{props.title}</p>
    {props.isNew && <div className="text-xs rounded-full px-2 py-0.5 bg-[#8c44ff] text-black font-semibold">new</div>}
  </div>
}

export const Features = () => {

  const [selectedTab , setSelectedTab ] = useState(0);

  const backgroundPositionX = useMotionValue(tabs[0].backgroundPositionX)
  const backgroundPositionY = useMotionValue(tabs[0].backgroundPositionY)
  const backgroundSizeX = useMotionValue(tabs[0].backgroundSizeX)

  const backgroundSize = useMotionTemplate`${backgroundSizeX}% auto`;
  const backgroundPosition = useMotionTemplate`${backgroundPositionX}% ${backgroundPositionY}%`

  const handleToSelect = (index : number ) => {
     setSelectedTab(index)

     const animateOptions : ValueAnimationTransition = {
      duration : 2, 
      ease:"easeInOut",
     }

    animate(backgroundSizeX , 
      [backgroundSizeX.get() , 100 , tabs[index].backgroundSizeX],
       animateOptions)
    
    animate(backgroundPositionX , 
      [backgroundPositionX.get() , tabs[index].backgroundPositionX],
       animateOptions)
    animate(backgroundPositionY , 
      [backgroundPositionY.get() , tabs[index].backgroundPositionY],
       animateOptions)
  }

  return <section className="py-20 md:py-24">
    <div className="container">
      <h1 className="text-center text-5xl md:text-6xl font-medium tracking-tighter">
        Elevate your SEO efforts.</h1>
      <p className=" text-white/70 text-lg md:text-xl max-w-xl mx-auto text-center tracking-tighter mt-5">
        From small startups to large enterprises, our AI-driven
        tool has revolutionized the way businesses approach SEO.
      </p>
      <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:justify-between " >
        {
          tabs.map((tab, index) => (
            <FeatureTab {...tab} 
            selected={selectedTab === index}
            onClick={() => handleToSelect(index)} 
            key={index} ></FeatureTab>
          ))
        }
      </div>
      <div>
        <div className="border border-white/20 p-2.5 rounded-xl mt-3">
          <motion.div
            className="aspect-video bg-cover border border-white/20 rounded-lg"
            style={{
              backgroundPosition,
              backgroundSize,
              backgroundImage: `url(${productImage.src})`
            }}
          ></motion.div>
        </div>
      </div>
    </div>
  </section>;
};
