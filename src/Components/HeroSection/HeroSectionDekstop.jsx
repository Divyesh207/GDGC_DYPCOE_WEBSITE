import dypcoeImage from "@/assets/dypcoe.png";
import cloudLeft from "@/assets/Cloud_Elem_1.svg";
import cloudRight from "@/assets/Cloud_Elem_2.svg";
import kite1 from "@/assets/Kite_Element_1.svg";
import kite2 from "@/assets/Kite_Element_2.svg";
import planet from "@/assets/Planets_Image.svg";
import learn from "@/assets/learn.svg";
import build from "@/assets/build.png";
import gdgLogo from "@/assets/GDG Logo.svg";
import { motion } from "motion/react";

import "@/shadcn/styles/neobrutalism.css";
import { MapPin } from "lucide-react";

export default function HeroSectionDesktop() {
  return (
    <section
      aria-label="Desktop hero"
      className="relative w-full min-h-[calc(85vh-4rem)] overflow-x-hidden bg-white text-black flex flex-col justify-between"
    >

      {/* Decorative elements */}
      <motion.img
        src={cloudLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[2%] top-[6%] w-44 lg:w-48 xl:w-52 opacity-90"
        initial={{ x: 0 }}
        animate={{ x: ['0vw', "80vw", "0vw"] }}
        transition={{
          duration: 50,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear"
        }}
      />

      <motion.img
        src={cloudRight}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] top-[9%] w-24 lg:w-28 xl:w-32 opacity-90"
        initial={{ x: 0 }}
        animate={{ x: ["0vw", "-80vw", "0vw"] }}
        transition={{
          duration: 60,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
      />

      <motion.img
        src={planet}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-[5%] w-16 xl:w-20 opacity-95"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src={kite1}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[5%] top-[20%] w-24 xl:w-32 opacity-95"
        animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src={kite2}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-[10%] w-24 xl:w-32 opacity-95"
        animate={{ y: [0, -15, 0], x: [0, -12, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src={learn}
        alt="#learn"
        className="pointer-events-none absolute left-[8%] top-[42%] -translate-y-1/2 w-20 xl:w-28 -rotate-12"
        animate={{
          y: [0, -20, 0],
          x: [0, 8, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.img
        src={build}
        alt="#build"
        className="pointer-events-none absolute right-[6%] top-[42%] -translate-y-1/2 w-20 xl:w-28 rotate-12"
        animate={{
          y: [0, -20, 0],
          x: [0, -8, 0],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />



      {/* Main content */}
      <div className="relative mx-auto flex flex-col justify-between flex-1 w-full max-w-7xl pt-4 lg:pt-6">
        {/* Center content */}
        <div className="flex flex-col items-center justify-center">
          <motion.h1
            className="z-10 mb-3 text-center leading-[0.9]"
            style={{
              fontFamily:
                "Syne, system-ui, -apple-system, Segoe UI, Roboto, Arial",
            }}
            // initial={{ opacity: 0 }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="inline-flex items-baseline gap-3 lg:gap-4 whitespace-nowrap">
              <span className="text-4xl lg:text-5xl xl:text-6xl font-extrabold [-webkit-text-stroke:1px_black] text-[#4285F4]">
                we are
              </span>
              <span className="text-4xl lg:text-5xl xl:text-6xl font-black text-black">
                gdgc<span className="text-[#ff2d55]">.</span>
              </span>
            </span>
          </motion.h1>

        </div>

        {/* Responsive Bottom Section */}
        <div className="flex flex-row items-end justify-between w-full max-w-7xl mx-auto px-4 lg:px-8 pb-4 relative z-10 mt-2">
          {/* Location on bottom-left */}
          <div className="flex flex-col pb-6 shrink-0 min-w-[130px] lg:min-w-[160px]">
            <a
              href="https://www.google.com/maps/search/?api=1&query=18.6448,73.7570"
              target="_blank"
              rel="noreferrer"
              className="flex flex-col group cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-sm lg:text-base font-semibold text-zinc-900 group-hover:text-[#4285F4] transition-colors">
                <MapPin className="h-4 w-4 lg:h-5 lg:w-5 text-[#4285F4] shrink-0" />
                <span>DYPCOE, Pune</span>
              </div>
              <span className="ml-5 lg:ml-6 text-xs lg:text-sm text-zinc-500 font-mono">
                18.6448°N, 73.7570°E
              </span>
            </a>
          </div>

          {/* Building Illustration in center - enlarged & fully responsive */}
          <div className="flex-1 flex justify-center items-end px-2 lg:px-4 max-w-4xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl">
            <img
              src={dypcoeImage}
              alt="DYPCOE Illustration"
              className="
                pointer-events-none
                w-full
                h-auto
                max-h-[56vh]
                lg:max-h-[64vh]
                xl:max-h-[72vh]
                2xl:max-h-[76vh]
                object-contain
                select-none
                drop-shadow-sm
              "
            />
          </div>

          {/* GDGC Logo on bottom-right */}
          <div className="flex flex-col pb-6 shrink-0 min-w-[130px] lg:min-w-[160px] items-end">
            <div className="flex items-center gap-2">
              <img
                src={gdgLogo}
                alt="GDG Logo"
                className="h-9 w-9 lg:h-10 lg:w-10 select-none"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold tracking-tight">GDGC</span>
                <div className="text-xs lg:text-sm font-semibold text-[#4285F4] -mt-0.5">
                  DYPCOE
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
      </div>
    </section>
  );
}
