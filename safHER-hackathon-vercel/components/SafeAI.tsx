"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";

export default function SafeAI() {
  const [open,setOpen]=useState(false);
  const [question,setQuestion]=useState("");
  const answer="Route B is currently recommended because it has stronger lighting confidence, higher pedestrian activity, and fewer recent discomfort signals for the selected travel time.";

  if(!open) return <button onClick={()=>setOpen(true)}
    className="fixed bottom-24 right-5 z-40 rounded-full bg-[#302624] px-5 py-3 text-sm font-bold text-white shadow-xl md:bottom-6">✨ SafeAI</button>;

  return <div className="fixed bottom-5 right-5 z-50 w-[340px] overflow-hidden rounded-3xl border border-[#e1d6d0] bg-[#fffdf9] shadow-2xl">
    <div className="flex items-center justify-between bg-[#302624] p-4 text-white">
      <div className="flex items-center gap-2"><Bot size={18}/><b>SafeAI</b></div>
      <button onClick={()=>setOpen(false)}><X size={18}/></button>
    </div>
    <div className="p-4">
      <p className="text-sm leading-6">Hi! I&apos;m SafeAI. Ask me about your journey or safety signals.</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Why is Route A safer?","What changed at 11 PM?","Show safest route"].map(x=>
          <button key={x} onClick={()=>setQuestion(x)} className="rounded-full bg-[#f3ece7] px-3 py-2 text-xs">{x}</button>
        )}
      </div>
      {question && <div className="mt-4 rounded-2xl bg-[#ead1d3]/40 p-4 text-sm leading-6">
        <b>{question}</b><p className="mt-2 text-[#635753]">{answer}</p>
      </div>}
      <div className="mt-4 flex gap-2 rounded-2xl border border-[#e5dad5] p-2">
        <input value={question} onChange={e=>setQuestion(e.target.value)}
          placeholder="Ask SafeAI..." className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none"/>
        <button className="rounded-xl bg-[#302624] p-2 text-white"><Send size={15}/></button>
      </div>
    </div>
  </div>;
}
