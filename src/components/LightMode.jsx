// import { useEffect, useState } from "react";

// export default function LightMode() {
//   // Cek apakah sudah ada class dark di HTML (default dari index.html)
//   const [isDark, setIsDark] = useState(() => {
//     return document.documentElement.classList.contains("dark");
//   });

//   useEffect(() => {
//     // Toggle class dark di HTML
//     if (isDark) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [isDark]);

//   return (
//     <button
//       onClick={() => setIsDark(!isDark)}
//       className="
//         bg-white text-black font-semibold px-4 py-2 
//         rounded-lg shadow-[0_10px_0_0_rgba(0,0,0,0.6)] 
//         active:translate-y-1 
//         active:shadow-[0_2px_0_0_rgba(0,0,0,0.3)] 
//         transition-all duration-150
//         dark:bg-black dark:text-white dark:shadow-[0_10px_0_0_rgba(255,255,255,0.4)]
//         dark:active:shadow-[0_2px_0_0_rgba(255,255,255,0.2)]
//       "
//     >
//       {isDark ? <i className="ri-sun-line"></i> : <i className="ri-moon-line"></i>}
//     </button>
//   );
// }