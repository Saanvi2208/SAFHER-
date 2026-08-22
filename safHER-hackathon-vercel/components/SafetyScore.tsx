"use client";

import { motion } from "framer-motion";

export default function SafetyScore({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 48;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative flex h-32 w-32 items-center justify-center">
      <svg className="absolute h-full w-full -rotate-90">
        <circle cx="64" cy="64" r="48" fill="none" stroke="#e8ddd8" strokeWidth="7" />
        <motion.circle cx="64" cy="64" r="48" fill="none" stroke="#b96d7a"
          strokeWidth="7" strokeLinecap="round" initial={{strokeDashoffset:circumference}}
          animate={{strokeDashoffset:offset}} transition={{duration:1.2}}
          strokeDasharray={circumference} />
      </svg>
      <div className="text-center">
        <motion.div key={score} initial={{opacity:0,y:5}} animate={{opacity:1,y:0}}
          className="text-3xl font-bold">{score}</motion.div>
        <div className="text-[9px] font-bold tracking-[.12em] text-[#806f69]">CONFIDENCE</div>
      </div>
    </div>
  );
}
