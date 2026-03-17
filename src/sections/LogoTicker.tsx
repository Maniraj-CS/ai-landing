
import acmeLogo from "@/assets/logo-acme.png";
import apexLogo from "@/assets/logo-apex.png";
import echoLogo from "@/assets/logo-echo.png";
import pluseLogo from "@/assets/logo-pulse.png"
import quantumLogo from "@/assets/logo-quantum.png"
import celestialLogo from "@/assets/logo-celestial.png";
import Image from "next/image";
import { motion } from "framer-motion"

const logos = [
  { src: acmeLogo, alt: "Acme Corporation" },
  { src: apexLogo, alt: "Apex Innovations" },
  { src: echoLogo, alt: "Echo Systems" },
  { src: pluseLogo, alt: "Pulse Technologies" },
  { src: quantumLogo, alt: "Quantum Solutions" },
  { src: celestialLogo, alt: "Celestial Dynamics" },
  { src: acmeLogo, alt: "Acme Corporation" },
  { src: apexLogo, alt: "Apex Innovations" },
  { src: echoLogo, alt: "Echo Systems" },
  { src: pluseLogo, alt: "Pulse Technologies" },
  { src: quantumLogo, alt: "Quantum Solutions" },
  { src: celestialLogo, alt: "Celestial Dynamics" },
];

export const LogoTicker = () => {
  return <section className="py-20 md:py-24">
    <div className="container ">
       <div className="flex  md:gap-10 xl:gap-16 items-center ">
          <div className="flex-1 md:flex-none">
            <h2 className="">Trusted by top innovative teams</h2>
          </div>
         <div className="flex flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
          <motion.div 
          initial={{ translateX : "-50%"}}
          animate={{ translateX : "0"}}
          transition={{
            repeat:Infinity,
            duration: 25,
            ease:"linear"
          }}
          className="flex flex-none  gap-14 pr-14 -translate-x-1/2 ">
          {
            logos.map((logo, index) => (
              <Image key={index} src={logo.src} alt={logo.alt} className="h-6 w-auto object-contain" />
            ))
          }
       </motion.div>
         </div>
       </div>
    </div>
  </section>;
};
