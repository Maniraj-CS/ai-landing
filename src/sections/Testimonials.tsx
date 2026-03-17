import avatar1 from "@/assets/avatar-1.png";
import avatar2 from "@/assets/avatar-2.png";
import avatar3 from "@/assets/avatar-3.png";
import avatar4 from "@/assets/avatar-4.png";
import { motion } from "framer-motion";
import Image from "next/image";

const testimonials = [
  {
    text: "“This product has completely transformed how I manage my projects and deadlines”",
    name: "Sophia Perez",
    title: "Director @ Quantum",
    avatarImg: avatar1,
  },
  {
    text: "“These AI tools have completely revolutionized our SEO entire strategy overnight”",
    name: "Jamie Lee",
    title: "Founder @ Pulse",
    avatarImg: avatar2,
  },
  {
    text: "“The user interface is so intuitive and easy to use, it has saved us countless hours”",
    name: "Alisa Hester",
    title: "Product @ Innovate",
    avatarImg: avatar3,
  },
  {
    text: "“Our team's productivity has increased significantly since we started using this tool”",
    name: "Alec Whitten",
    title: "CTO @ Tech Solutions",
    avatarImg: avatar4,
  },
];

export const Testimonials = () => {
  return <section className="py-20 md:py-24">
    <div className="container">
      <h1 className="text-center text-5xl md:text-6xl tracking-tighter font-medium">Beyond Expectations.</h1>
        <p className="text-center text-lg md:text-xl tracking-tight  text-white/50 mt-6 max-w-sm mx-auto ">
        Our revolutionary AI SEO tools have transformed our clients&apos; strategies.
        </p>
        <div className="flex mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
      <motion.div
      initial={{
        translateX:'-50%'
      }}
      animate={{
        translateX:'0'
      }}
      transition={{
        repeat:Infinity,
        duration:20,
        ease:"linear"
      }}
      className="flex gap-5 flex-none pr-5 ">
          {
            
          [...testimonials,...testimonials].map((testi , index) => (
            <div key={index}
            className="border border-white/15 bg-[linear-gradient(to_bottom_left,rgb(140,69,255,.5),black)]
             rounded-xl p-6 max-w-xs flex-none md:p-10 md:max-w-md"
            >
               <p className="text-lg tracking-tighter md:text-xl">{testi.text}</p>
               <div className="flex gap-3 mt-5">
                <div className="relative after:content[''] after:absolute after:inset-0 
                after:bg-[rgb(140,69,244)] after:mix-blend-soft-light after:rounded-lg before:content[''] before:absolute
                before:inset-0 before:border before:border-white/30 before:z-10 before:rounded-lg" >
                  <Image src={testi.avatarImg} alt="testi1" className="h-12 w-12 rounded-lg grayscale"></Image>
                </div>
                <div>
                  <h1>{testi.name}</h1>
                  <h1 className="text-white/50 text-sm tracking-tighter">{testi.title}</h1>
                </div>
               </div>
            </div>
          ))
        }
      </motion.div>
      </div>
    </div>
  </section>;
};
