import React from "react";
import { motion } from "framer-motion";

function FirstSection() {
  return (
    <div className="h-screen w-full relative bg-transparent">
      <motion.div
        className="min-h-screen w-full px-6 md:px-12 lg:px-20 py-16 flex flex-col lg:flex-row items-center justify-between gap-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        {/* Left: Text */}
        <motion.div
          className="w-full lg:w-1/2 flex flex-col gap-6 text-left"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <p className="text-sm md:text-base tracking-[0.35em] text-gray-300 uppercase">
            Google Developer Groups · RV University
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            Build, learn & ship
            <span className="block text-red-500">with the GDG RVU community.</span>
          </h1>
          <p className="text-base md:text-lg text-gray-200 max-w-xl leading-relaxed">
            We are a student-led developer community at RV University bringing people together
            to explore Google technologies, collaborate on projects, and grow as engineers
            through meetups, hands‑on sessions, and flagship events.
          </p>
          <div className="flex flex-wrap gap-3 mt-2">
            <span className="px-4 py-1 rounded-full border border-[#4285F4]/60 text-sm text-[#4285F4] bg-[#4285F4]/10">
              Workshops & study jams
            </span>
            <span className="px-4 py-1 rounded-full border border-[#34A853]/60 text-sm text-[#34A853] bg-[#34A853]/10">
              Speaker sessions
            </span>
            <span className="px-4 py-1 rounded-full border border-[#FBBC05]/60 text-sm text-[#FBBC05] bg-[#FBBC05]/10">
              Hackathons & showcases
            </span>
          </div>
        </motion.div>

        {/* Right: Visual */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.9 }}
        >
          <div className="relative w-full max-w-md aspect-square rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a1a1a] via-black to-[#111827] overflow-hidden">
            <div className="absolute inset-0 opacity-60 mix-blend-screen">
              <img
                src="/src/Images/Common/Background.png"
                alt="GDG RVU abstract background"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative z-10 h-full w-full flex flex-col items-center justify-center gap-4">
              <img
                src="/src/assets/SVG/google-developers-group.svg"
                alt="GDG logo"
                className="w-40 md:w-48"
              />
              <p className="text-center text-gray-100 text-lg md:text-xl font-medium tracking-wide">
                A place for builders, designers & tinkerers at RVU.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default FirstSection;
