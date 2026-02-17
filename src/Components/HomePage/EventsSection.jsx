import GlassCardEvent from "./GlassCardEvent";
import eventImage from "../../Images/2025/Krishna.webp";
import { React, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


const events = [
  {
    image: eventImage,
    title: "Kick‑off Meetup · GDG RVU",
    description:
      "Start your journey with GDG RVU. Meet the core team, discover our tracks, and see how you can get involved in upcoming events.",
    tag: "Community meetup",
    date: "February 2026",
    location: "RV University Campus",
  },
  {
    image: eventImage,
    title: "Build with AI & Cloud",
    description:
      "A hands‑on session exploring Google Cloud, Vertex AI, and practical ways to ship AI‑powered features in your projects.",
    tag: "Hands‑on workshop",
    date: "Coming soon",
    location: "On‑campus lab",
  },
  {
    image: eventImage,
    title: "RVU DevFest",
    description:
      "Our flagship DevFest‑style event featuring talks, codelabs, and showcases from students and industry speakers.",
    tag: "Flagship event",
    date: "Later this year",
    location: "Auditorium · RVU",
  },
];

const EventSlideshow = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Move to the previous slide
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? events.length - 1 : prevIndex - 1));
  };

  // Move to the next slide
  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % events.length);
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center text-center px-4 py-16 md:px-10 lg:px-20 relative">
      <h1 className="text-4xl md:text-5xl font-bold mb-3">Upcoming Events</h1>
      <p className="text-sm md:text-base text-gray-300 max-w-2xl mb-10">
        We run meetups, workshops, and flagship events through the year. Scroll through to see what&apos;s
        happening at GDG RVU.
      </p>

      {/* Left Arrow */}
      <button
          onClick={goToPrevious} 
          className="hidden md:flex absolute left-8 lg:left-16 p-3 md:p-4 bg-[#34A853] text-white rounded-full hover:bg-[#34A853]/90 transition-all z-20 text-2xl md:text-3xl"
        >
          <FaChevronLeft size={24} />
      </button>

      <div className="relative w-full max-w-xl flex items-center justify-center">


        {/* Slide Transition */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <GlassCardEvent
            image={events[currentIndex].image}
            title={events[currentIndex].title}
            description={events[currentIndex].description}
          />
          <div className="mt-5 flex flex-col items-center gap-1 text-sm md:text-base text-gray-200">
            <span className="uppercase tracking-[0.25em] text-xs md:text-sm text-gray-400">
              {events[currentIndex].tag}
            </span>
            <span className="font-medium">{events[currentIndex].date}</span>
            <span className="text-gray-400">{events[currentIndex].location}</span>
          </div>
        </motion.div>

      </div>

       {/* Right Arrow */}
       <button 
          onClick={goToNext} 
          className="hidden md:flex absolute right-8 lg:right-16 p-3 md:p-4 bg-[#34A853] text-white rounded-full hover:bg-[#34A853]/90 transition-all z-20 text-2xl md:text-3xl"
        >
          <FaChevronRight size={30} />
        </button>


      {/* Slide Indicator Dots */}
      <div className="flex mt-6 space-x-3">
        {events.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-3 w-3 rounded-full transition-all duration-300 ${
              currentIndex === index ? "bg-blue-500 w-5" : "bg-gray-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default EventSlideshow;
