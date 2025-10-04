import { useState, useEffect } from "react";
// import LightMode from "./LightMode";

const Navbar = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
    

    return (
        <div className="navbar py-7 flex justify-between items-center">
            <div className="logo">
                <h1 className="text-3xl font-bold bg-white rounded-lg text-black p-1 md:text-violet-500 md:bg-transparent dark:md:text-violet-400">Portofolio</h1>
            </div>
            <ul className={`menu flex items-center sm:gap-10 gap-4 md:static fixed left-1/2 -translate-x-1/2 md:translate-x-0 md:opacity-100 top-0 bg-white/30 backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl md:bg-transparent transition-all md:transform-none ${active ? "top-0 opacity-100" : "-top-10 opacity-0"} z-40 dark:bg-gray-800/30`}>  
                <li><a href="#Home" className="text-lg font-medium hover:text-violet-400 dark:text-gray-200"><i className="ri-home-4-line mr-2"></i>Home</a></li>
                <li><a href="#About" className="text-lg font-medium hover:text-violet-400 dark:text-gray-200"><i className="ri-user-line mr-2"></i>About</a></li>
                <li><a href="#Project" className="text-lg font-medium hover:text-violet-400 dark:text-gray-200"><i className="ri-projector-line mr-2"></i>Project</a></li>
                <li><a href="#Contact" className="text-lg font-medium hover:text-violet-400 dark:text-gray-200"><i className="ri-mail-line mr-2"></i>Contact</a></li>
                {/* <li>
                <div className="hidden bg-white py-3 px-4 rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] md:block dark:bg-black dark:shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)]">  
                    <LightMode />
                </div>
                </li> */}
            </ul>
            {/* <div className="md:hidden bg-white py-3 px-4 rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] dark:bg-black dark:shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)]">  
                <LightMode />
            </div> */}
        </div>
    )
}

export default Navbar