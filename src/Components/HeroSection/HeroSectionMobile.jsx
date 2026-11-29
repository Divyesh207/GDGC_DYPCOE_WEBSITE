import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

import building from "@/assets/dypcoe.png";
import Cloud_Elem_1 from "@/assets/Cloud_Elem_1.svg";
import Cloud_Elem_2 from "@/assets/Cloud_Elem_2.svg";
import planet from "@/assets/Planets_Image.svg";
import kiteLeft from "@/assets/Kite_Element_1.svg";
import learn from "@/assets/learn.svg";
import build from "@/assets/build.png";

import gdgLeftHalf from "@/assets/gdg_left_half.png";
import gdgRightHalf from "@/assets/gdg_right_half.png";

import { Button } from "@/shadcn/ui/button.jsx";
import { ExternalLink, MapPin } from "lucide-react";

function HeroSectionMobile() {
  return (
    <section
      aria-label="Mobile hero"
      className="relative w-full overflow-hidden bg-white text-black"
    >



      {/* Decorative background */}
      <motion.img
        src={Cloud_Elem_1}
        alt=""
        aria-hidden="true"
        className="pointer-events-none scale-x-[-1] -translate-x-2 absolute -right-1 top-40 w-45 opacity-90"
        animate={{ x: [0, "80vw", 0] }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.img
        src={Cloud_Elem_2}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-1 top-10 w-14 opacity-90"
        animate={{ x: [0, "80vw", 0] }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.img
        src={planet}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-7 w-15 opacity-90"
        animate={{ y: [0, -12, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.img
        src={kiteLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-[25%] w-25 opacity-95"
        animate={{ y: [0, 15, 0], x: [0, 8, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />



      {/* this kite is not in design */}
      {/* <img
                src={kiteRight}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-[48%] top-[24%] w-12 -translate-x-1/2 opacity-95"
            /> */}

      {/* Main layout */}
      <div className="relative mx-auto flex min-h-[calc(100svh-3.25rem)] max-w-107.5 flex-col items-center px-4 pb-5 pt-4">
        <h1
          className="mt-8 text-center leading-[0.9]"
          style={{
            fontFamily:
              "Syne, system-ui, -apple-system, Segoe UI, Roboto, Arial",
          }}
        >
          <div className="mt-1 mb-2 text-lg underline underline-offset-4">
            Welcome
          </div>
          <span className="inline-flex items-baseline justify-center gap-2 whitespace-nowrap">
            <span className="inline-block text-[30px] font-extrabold text-[#4285F4]">
              we are
            </span>
            <span className="inline-block text-[30px] font-black text-black">
              gdgc<span className="text-[#ff2d55]">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-2 flex flex-col items-center">
          <a
            href="https://www.google.com/maps/search/?api=1&query=18.6448,73.7570"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-sm font-semibold text-[#4285F4]"
          >
            <MapPin className="h-4 w-4" color="#4285F4" />
            <span>DYPCOE Pune, India</span>
          </a>
          <span className="text-xs text-zinc-600 mt-1">18.6448° N, 73.7570° E</span>
        </div>

        {/* Building illustration */}
        <div className="relative my-3 w-full flex-1 flex items-center justify-center min-h-[200px] max-h-[44vh] px-1">
          <img
            src={building}
            alt="DYPCOE Building"
            className="pointer-events-none w-full max-w-[94vw] sm:max-w-[480px] h-auto max-h-full object-contain select-none drop-shadow-sm"
          />
        </div>

        {/* Actions & Side Tags */}
        <div className="relative w-full flex items-center justify-center my-3 min-h-[52px]">
          {/* Side tag: Learn */}
          <motion.img
            src={learn}
            alt="#learn"
            className="pointer-events-none absolute left-2 sm:left-6 w-16 sm:w-20 -rotate-12 select-none"
            animate={{
              y: [0, -10, 0],
              x: [0, 4, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Animated Join Button */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="z-20"
          >
            <Button
              asChild
              className="px-6 py-2.5 h-11 rounded-full bg-linear-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <a
                href="https://gdg.community.dev/gdg-on-campus-dy-patil-college-of-engineering-pune-india/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm tracking-wide"
              >
                <ExternalLink className="h-4 w-4 text-white" />
                <span>Join Us</span>
              </a>
            </Button>
          </motion.div>

          {/* Side tag: Build */}
          <motion.img
            src={build}
            alt="#build"
            className="pointer-events-none absolute right-2 sm:right-6 w-16 sm:w-20 rotate-12 select-none"
            animate={{
              y: [0, -10, 0],
              x: [0, -4, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Footer: GDG Logo Split Image with Center Text */}
        <div className="relative mt-2 mb-2 w-full flex items-center justify-center">
          <div className="flex items-center justify-center gap-2 sm:gap-3 max-w-[360px] px-2">
            <img
              src={gdgLeftHalf}
              alt="GDG Logo Left Half"
              className="h-11 sm:h-13 w-auto shrink-0 select-none pointer-events-none"
            />
            <div className="flex flex-col items-center justify-center text-center">
              <span className="text-[0.84rem] sm:text-[0.92rem] font-bold tracking-tight text-zinc-900 leading-tight">
                Google Developer Groups on Campus
              </span>
              <span className="text-[0.75rem] sm:text-[0.82rem] font-semibold text-[#4285F4] tracking-wide mt-0.5">
                DYPCOE Pune
              </span>
            </div>
            <img
              src={gdgRightHalf}
              alt="GDG Logo Right Half"
              className="h-11 sm:h-13 w-auto shrink-0 select-none pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSectionMobile;
