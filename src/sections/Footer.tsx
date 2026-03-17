
import Logo from "@/assets/logo.svg"
import Xlogo from "@/assets/social-x.svg"
import Instalogo from "@/assets/social-instagram.svg"
import Youtublogo from "@/assets/social-youtube.svg"


export const Footer = () => {
  return <footer className="mt-20 md:mt-24 py-4 border-t border-white/20">
    <div className="container">
      <div className="flex flex-col lg:flex-row lg:justify-between gap-6">
        <div className="flex gap-4 items-center">
          <Logo className="h-8 w-8"></Logo>
          <p className="text-md font-medium tracking-tighter">AI Startup Landing Page</p>
        </div>
        <ul className="text-white/50 flex flex-col lg:flex-row gap-4">
          <li>Features</li>
          <li>Develpoers</li>
          <li>Contacts</li>
          <li>Blogs</li>
        </ul>
        <div className="flex text-white/50 gap-4">
          <Instalogo className="h-8 w-8"></Instalogo>
          <Xlogo className="h-8 w-8"></Xlogo>
          <Youtublogo className="h-8 w-8"></Youtublogo>
        </div>
      </div>
    </div>
  </footer>;
};
