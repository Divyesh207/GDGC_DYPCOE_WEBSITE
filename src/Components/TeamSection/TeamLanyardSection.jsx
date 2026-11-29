import React, { useEffect, useRef, useState } from "react";
import Lanyard from "@/Components/Lanyard/Lanyard";
import "./TeamLanyardSection.css";

import leftBracket from "@/assets/EventsSectionAssets/leftBracket.svg";
import rightBracket from "@/assets/EventsSectionAssets/rightBracket.svg";
import wheel from "@/assets/EventsSectionAssets/wheel.svg";

const teamMembers = [
  {
    id: 1,
    name: "Tejas Babar",
    role: "GDG Organizer",
    strapColor: "#4285F4",
    metal: "silver",
    finish: "glossy",
    frontImage: "/tejas.jpg",
    backImage: "/cards/card-1-back.svg",
    linkedin: "https://www.linkedin.com/in/tejasbabar24/",
    github: "https://github.com/tejasbabar24"
  },
  {
    id: 2,
    name: "Sharayu Shelke",
    role: "GDG CO-Organizer",
    strapColor: "#EA4335",
    metal: "silver",
    finish: "glossy",
    frontImage: "/sharayu.jpg",
    backImage: "/cards/card-2-back.svg",
    linkedin: "https://www.linkedin.com/in/sharayu-shelke-bba44a37b/",
    github: "https://github.com/SharayuShelke2006"
  },
  {
    id: 3,
    name: "Viraj Patil",
    role: "GDG CO-Organizer",
    strapColor: "#34A853",
    metal: "silver",
    finish: "glossy",
    frontImage: "/viraj.jpg",
    backImage: "/cards/card-3-back.svg",
    linkedin: "https://www.linkedin.com/in/viraj-patil-b78a2b32a/",
    github: "https://github.com/Viraj5138"
  }
];

export default function TeamLanyardSection() {
  const outerSectionRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const [extraScrollDistance, setExtraScrollDistance] = useState(0);

  // Measure overflow to calculate sticky scroll distance
  useEffect(() => {
    const updateDimensions = () => {
      const scrollEl = scrollContainerRef.current;
      if (!scrollEl) return;
      const maxScroll = scrollEl.scrollWidth - scrollEl.clientWidth;
      if (maxScroll > 10) {
        // Comfortable vertical scroll distance to navigate through the horizontal cards
        setExtraScrollDistance(Math.round(maxScroll * 1.25));
      } else {
        setExtraScrollDistance(0);
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    const timer = setTimeout(updateDimensions, 400);

    return () => {
      window.removeEventListener("resize", updateDimensions);
      clearTimeout(timer);
    };
  }, []);

  // Manual scroll-driven horizontal scrolling:
  // When the user is scrolling the page vertically into this section,
  // the cards scroll horizontally from start to end.
  useEffect(() => {
    if (extraScrollDistance <= 0) return;

    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const outerEl = outerSectionRef.current;
          const scrollEl = scrollContainerRef.current;
          if (!outerEl || !scrollEl) {
            ticking = false;
            return;
          }

          const rect = outerEl.getBoundingClientRect();
          const navbarOffset = 64; // height of sticky navbar
          const scrolledPastSticky = navbarOffset - rect.top;
          const maxScroll = scrollEl.scrollWidth - scrollEl.clientWidth;

          if (maxScroll <= 0) {
            ticking = false;
            return;
          }

          if (scrolledPastSticky <= 0) {
            scrollEl.scrollLeft = 0;
          } else if (scrolledPastSticky >= extraScrollDistance) {
            scrollEl.scrollLeft = maxScroll;
          } else {
            const progress = scrolledPastSticky / extraScrollDistance;
            scrollEl.scrollLeft = progress * maxScroll;
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [extraScrollDistance]);

  // Desktop mouse drag-to-scroll
  useEffect(() => {
    const scrollEl = scrollContainerRef.current;
    if (!scrollEl) return;

    let isDown = false;
    let startX = 0;
    let scrollLeftStart = 0;

    const onMouseDown = (e) => {
      if (e.target.tagName.toLowerCase() === "canvas") return;
      isDown = true;
      startX = e.pageX - scrollEl.offsetLeft;
      scrollLeftStart = scrollEl.scrollLeft;
    };

    const onMouseLeave = () => {
      isDown = false;
    };

    const onMouseUp = () => {
      isDown = false;
    };

    const onMouseMove = (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - scrollEl.offsetLeft;
      const walk = (x - startX) * 1.5;
      scrollEl.scrollLeft = scrollLeftStart - walk;
    };

    scrollEl.addEventListener("mousedown", onMouseDown);
    scrollEl.addEventListener("mouseleave", onMouseLeave);
    scrollEl.addEventListener("mouseup", onMouseUp);
    scrollEl.addEventListener("mousemove", onMouseMove);

    return () => {
      scrollEl.removeEventListener("mousedown", onMouseDown);
      scrollEl.removeEventListener("mouseleave", onMouseLeave);
      scrollEl.removeEventListener("mouseup", onMouseUp);
      scrollEl.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <section
      ref={outerSectionRef}
      className="team-lanyard-section relative w-full bg-white select-none"
      style={{
        minHeight:
          extraScrollDistance > 0
            ? `calc(100vh + ${extraScrollDistance}px)`
            : "auto"
      }}
    >
      <div
        className={
          extraScrollDistance > 0
            ? "sticky top-14 sm:top-16 w-full flex flex-col justify-center min-h-[calc(100vh-3.5rem)] py-4 overflow-hidden"
            : "relative w-full py-10 sm:py-14"
        }
      >
        {/* ── Title matching Events section layout & font exactly ── */}
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center mb-6 sm:mb-8 px-4 sm:px-6">
          <div className="flex justify-between items-center w-full max-w-4xl">
            <img
              src={wheel}
              alt="Decorative wheel"
              className="h-12 w-12 sm:h-20 sm:w-20 md:h-28 md:w-28 wheel-rotate select-none pointer-events-none shrink-0"
            />
            <div className="flex items-center justify-center gap-2 sm:gap-4 md:gap-8 px-2">
              <img
                src={leftBracket}
                alt="Left bracket"
                className="h-10 sm:h-16 md:h-22 select-none pointer-events-none shrink-0"
              />
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black tracking-tight whitespace-nowrap">
                Meet Our Team
              </h2>
              <img
                src={rightBracket}
                alt="Right bracket"
                className="h-10 sm:h-16 md:h-22 select-none pointer-events-none shrink-0"
              />
            </div>
            <img
              src={wheel}
              alt="Decorative wheel"
              className="h-12 w-12 sm:h-20 sm:w-20 md:h-28 md:w-28 wheel-rotate select-none pointer-events-none shrink-0"
            />
          </div>
        </div>

        {/* ── Horizontal Scrollable Cards Area (No Scrollbar, Manual Scroll Driven) ── */}
        <div ref={scrollContainerRef} className="team-scroll-container">
          <div className="min-w-[940px] sm:min-w-[1020px] lg:min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Horizontal Continuous Rope spanning across all 3 cards */}
            <div className="relative w-full h-8 mb-[-14px] z-10">
              {/* Left Wall Bracket */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-5 h-9 rounded-sm bg-gradient-to-r from-slate-700 to-slate-500 shadow-sm border border-slate-700 z-10 flex flex-col justify-around items-center py-1">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-600"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-600"></div>
              </div>

              {/* Right Wall Bracket */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-9 rounded-sm bg-gradient-to-l from-slate-700 to-slate-500 shadow-sm border border-slate-700 z-10 flex flex-col justify-around items-center py-1">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-600"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-900 border border-slate-600"></div>
              </div>

              {/* Rope SVG */}
              <svg
                className="w-full h-6 drop-shadow-sm"
                preserveAspectRatio="none"
                viewBox="0 0 1000 24"
                fill="none"
              >
                <defs>
                  <pattern
                    id="teamSectionRopePattern"
                    width="28"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path d="M0 0 L14 12 L0 24 Z" fill="#4d321f" />
                    <path d="M14 12 L28 0 L28 24 Z" fill="#805435" />
                    <line
                      x1="0"
                      y1="0"
                      x2="28"
                      y2="24"
                      stroke="#ba8659"
                      strokeWidth="2.5"
                      opacity="0.65"
                    />
                    <line
                      x1="0"
                      y1="24"
                      x2="28"
                      y2="0"
                      stroke="#331e11"
                      strokeWidth="2"
                      opacity="0.8"
                    />
                  </pattern>
                  <linearGradient
                    id="teamRopeLighting"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#e3af81" stopOpacity="0.85" />
                    <stop offset="25%" stopColor="#ffffff" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#7a4e2d" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#25160c" stopOpacity="0.85" />
                  </linearGradient>
                </defs>
                <rect
                  x="12"
                  y="3"
                  width="976"
                  height="18"
                  rx="9"
                  fill="url(#teamSectionRopePattern)"
                />
                <rect
                  x="12"
                  y="3"
                  width="976"
                  height="18"
                  rx="9"
                  fill="url(#teamRopeLighting)"
                />
                <line
                  x1="20"
                  y1="5"
                  x2="980"
                  y2="5"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                  opacity="0.45"
                />
              </svg>
            </div>

            {/* 3 Lanyard Columns: Kept horizontal in 3 columns across all screen sizes */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 lg:gap-8 w-full">
              {teamMembers.map((member) => (
                <div key={member.id} className="team-lanyard-col">
                  {/* Hook Clamp & Ring: Coaxial with the card viewport center */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 pointer-events-none drop-shadow-md">
                    <svg
                      width="44"
                      height="58"
                      viewBox="0 0 44 58"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient
                          id={`teamHookGrad-${member.id}`}
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#f8fafc" />
                          <stop offset="30%" stopColor="#94a3b8" />
                          <stop offset="65%" stopColor="#cbd5e1" />
                          <stop offset="100%" stopColor="#475569" />
                        </linearGradient>
                      </defs>

                      {/* Clamp body wrapping the rope */}
                      <rect
                        x="5"
                        y="2"
                        width="34"
                        height="26"
                        rx="5"
                        fill={`url(#teamHookGrad-${member.id})`}
                        stroke="#334155"
                        strokeWidth="1.5"
                      />
                      {/* Clamp Bolt */}
                      <circle cx="22" cy="15" r="3" fill="#1e293b" />
                      {/* Carabiner / Ring loop hanging down */}
                      <path
                        d="M13 26 C13 50, 31 50, 31 26"
                        fill="none"
                        stroke={`url(#teamHookGrad-${member.id})`}
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <circle cx="22" cy="43" r="3.5" fill="#1e293b" />
                    </svg>
                  </div>

                  {/* 3D Lanyard Card Viewport */}
                  <div className="team-lanyard-viewport">
                    <Lanyard
                      frontImage={member.frontImage}
                      backImage={member.backImage}
                      linkedin={member.linkedin}
                      github={member.github}
                      strapColor={member.strapColor}
                      metal={member.metal}
                      finish={member.finish}
                      cardColor="#0b0f17"
                      orientation="portrait"
                      size={0.62}
                      strapLength={0.44}
                      strapWidth={0.7}
                      gravity={1}
                      damping={0.52}
                      elasticity={0.52}
                      breeze={0.28}
                      interactive={true}
                      intro={true}
                      className="w-full h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
