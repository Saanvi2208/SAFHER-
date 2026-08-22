"use client";

import { motion } from "framer-motion";
import { Check, Clock, Shield } from "lucide-react";

type Route = {
  id:string; name:string; emoji:string; duration:number; distance:string;
  score:number; recommended:boolean; reasons:string[];
};

export default function RouteCard({route,selected,onSelect}:{route:Route;selected:boolean;onSelect:()=>void}) {
  return (
    <motion.button whileHover={{y:-3}} onClick={onSelect}
      className={`w-full rounded-3xl border p-5 text-left transition ${
        selected ? "border-[#b96d7a] bg-[#fffaf8] shadow-lg" : "border-[#e4d9d3] bg-white/70"
      }`}>
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl">{route.emoji}</span>
            <span className="text-lg font-bold">{route.name}</span>
            {route.recommended && <span className="rounded-full bg-[#ead1d3] px-2 py-1 text-[9px] font-bold">RECOMMENDED</span>}
          </div>
          <div className="mt-2 flex items-center gap-3 text-sm text-[#766864]">
            <span className="flex items-center gap-1"><Clock size={14}/>{route.duration} min</span>
            <span>{route.distance}</span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-[#9d5967]">{route.score}</div>
          <div className="text-[9px] font-bold tracking-wide text-[#806f69]">CONFIDENCE</div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {route.reasons.map(reason => <span key={reason} className="flex items-center gap-1 rounded-full bg-[#f3ece7] px-3 py-1.5 text-xs"><Check size={12}/>{reason}</span>)}
      </div>
      {selected && <div className="mt-4 border-t border-[#eadfda] pt-4">
        <div className="flex items-center gap-2 text-sm font-semibold"><Shield size={16}/>Why we like this route</div>
        <p className="mt-2 text-sm leading-6 text-[#6f625d]">Better available lighting, pedestrian activity and community signals for the selected time.</p>
      </div>}
    </motion.button>
  );
}
