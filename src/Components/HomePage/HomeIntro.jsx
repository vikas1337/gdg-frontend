import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlobeIntro } from "./GlobeIntro";

function HomeIntro({ onFinished }) {
  const [status, setStatus] = useState("Preparing intro...");
  const [progress, setProgress] = useState(0);
  const [showTitle, setShowTitle] = useState(false);
  const [done, setDone] = useState(false);
  const globeRef = useRef(null);

  useEffect(() => {
    let introInstance;

    async function runIntro() {
      // Fallback for low-end / unsupported devices
      if (!GlobeIntro.isDeviceCapable()) {
        setShowTitle(true);
        setTimeout(() => {
          setDone(true);
          onFinished?.();
        }, 2500);
        return;
      }

      introInstance = new GlobeIntro({
        containerId: "globe-container",
        onProgress: (p, msg) => {
          setProgress(p);
          if (msg) setStatus(msg);
        },
        onComplete: () => {
          setShowTitle(true);
          // hold title for a bit, then finish
          setTimeout(() => {
            setDone(true);
            onFinished?.();
          }, 2600);
        },
      });

      const ok = await introInstance.init();
      if (!ok) {
        setShowTitle(true);
        setTimeout(() => {
          setDone(true);
          onFinished?.();
        }, 2500);
        return;
      }
      await introInstance.play();
    }

    runIntro();

    return () => {
      if (introInstance) {
        introInstance.destroy();
      }
    };
  }, [onFinished]);

  const handleSkip = () => {
    setShowTitle(true);
    setTimeout(() => {
      setDone(true);
      onFinished?.();
    }, 800);
  };

  if (done) return null;

  return (
    <div className="fixed inset-0 z-40 bg-black">
      {/* Globe container */}
      <div
        id="globe-container"
        ref={globeRef}
        className="w-full h-full"
        style={{ touchAction: "none" }}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90 pointer-events-none" />

      {/* Progress and status bottom-left */}
      <div className="absolute left-6 bottom-6 text-xs md:text-sm text-gray-300 space-y-1">
        <div className="w-40 md:w-60 h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#4285F4]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <p className="text-gray-400 max-w-xs">{status}</p>
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 top-6 px-4 py-2 rounded-full border border-white/30 text-xs md:text-sm text-white bg-black/40 backdrop-blur-sm hover:bg-white/10 transition"
      >
        Skip intro
      </button>

      {/* Title after flight */}
      <AnimatePresence>
        {showTitle && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-center px-6"
            >
              <p className="text-sm md:text-base tracking-[0.3em] text-gray-300 uppercase mb-3">
                GDG On Campus · Bengaluru
              </p>
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight">
                RV University Chapter
              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default HomeIntro;

