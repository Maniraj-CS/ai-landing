
import Logo from "@/assets/logo.svg"
import Menu from "@/assets/icon-menu.svg"
import Button from "@/components/Button";

export const Header = () => {
  return <header className="py-4 border-b border-white/50 md:border-none sticky top-0 z-10  ">
    <div className="absolute inset-0 backdrop-blur -z-10 md:hidden"></div>
    <div className="container ">
      <div className="flex justify-between items-center md:border p-3 border-white/15 rounded-xl  md:backdrop-blur">
         <div className="border border-white/50 rounded-[6px] p-1 inline-flex text-white bg-black">
          <Logo className="h-8 w-8" />
         </div>
         <div className="hidden md:flex gap-8 text-sm font-medium hover:text-white transition">
            <a href="#" className="text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Developers</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Contact</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Careers</a>
         </div>
         <div className="flex gap-4 ">
            <Button children="Join Waitlist"></Button>
           <button className="md:hidden">
             <Menu className="h-8 w-8" />
           </button>
         </div>
      </div>
    </div>
  </header>;
};
