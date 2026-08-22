"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      onAnimationComplete={() => setTimeout(onComplete, 500)}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#f8f4ef]"
    >
      <div className="text-center">
        <div className="relative mx-auto mb-10 h-28 w-80">
          <svg viewBox="0 0 320 120" className="absolute inset-0 h-full w-full">
            <path d="M20 90 C80 15,140 105,200 42 S275 30,300 75"
              fill="none" stroke="#b96d7a" strokeWidth="2" strokeDasharray="7 8"
              className="route-line" />
          </svg>
          <motion.div initial={{left:"3%"}} animate={{left:"88%"}}
            transition={{duration:2.2,ease:"easeInOut"}} className="absolute top-[48px]">
            <MapPin size={28} fill="#b96d7a" color="#b96d7a" />
          </motion.div>
        </div>
        <motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}}
          transition={{delay:1.7,duration:.8}}>
          <div className="serif text-5xl font-bold">safHER</div>
          <div className="mt-5 text-sm font-semibold tracking-[.22em] text-[#6c5b57]">
            DON&apos;T JUST GET THERE.<br />GET THERE SAFER.
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
