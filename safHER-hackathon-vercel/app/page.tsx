"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Heart, MapPin, Menu, Navigation, ShieldCheck, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import SplashScreen from "@/components/SplashScreen";
import SafetyScore from "@/components/SafetyScore";
import RouteCard from "@/components/RouteCard";
import TimeSlider from "@/components/TimeSlider";
import SafeAI from "@/components/SafeAI";
import { routes, communitySignals, safePoints } from "@/lib/demo-data";
import { calculateTimeAdjustedScore } from "@/lib/safety-engine";

export default function Home() {
  const [loading,setLoading]=useState(true);
  const [selectedRoute,setSelectedRoute]=useState("safest");
  const [hour,setHour]=useState(21);
  const [destination,setDestination]=useState("");
  const [reported,setReported]=useState(false);
  const [menu,setMenu]=useState(false);

  const adjusted=useMemo(()=>routes.map(r=>({...r,score:calculateTimeAdjustedScore(r.score,hour)})),[hour]);
  const selected=adjusted.find(r=>r.id===selectedRoute) ?? adjusted[0];

  return <>
    <AnimatePresence>{loading && <SplashScreen onComplete={()=>setLoading(false)}/>}</AnimatePresence>
    {!loading && <main className="min-h-screen bg-[#f8f4ef]">
      <nav className="sticky top-0 z-30 border-b border-[#e5dad4] bg-[#f8f4ef]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="serif text-2xl font-bold">safHER<span className="text-[#b96d7a]">.</span></a>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home">Home</a><a href="#routes">Safe Routes</a><a href="#pulse">SafeCircle</a><a href="#report">Report</a><a href="#points">Safe Points</a>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={()=>document.getElementById("routes")?.scrollIntoView({behavior:"smooth"})}
              className="hidden rounded-full bg-[#302624] px-5 py-3 text-sm font-bold text-white md:block">Find a Route →</button>
            <button onClick={()=>setMenu(!menu)} className="rounded-full border border-[#dfd3ce] p-2 md:hidden"><Menu size={20}/></button>
          </div>
        </div>
        {menu && <div className="border-t border-[#e5dad4] px-5 py-4 md:hidden"><div className="flex flex-col gap-4 text-sm">
          <a href="#home">Home</a><a href="#routes">Routes</a><a href="#pulse">SafeCircle</a><a href="#report">Report</a><a href="#points">Safe Points</a>
        </div></div>}
      </nav>

      <section id="home" className="mx-auto max-w-7xl px-5 pb-20 pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dfd1cb] bg-white/60 px-4 py-2 text-xs font-semibold"><Sparkles size={13}/>TIME-AWARE SAFETY INTELLIGENCE</div>
            <h1 className="serif max-w-xl text-6xl font-bold leading-[.95] tracking-tight md:text-8xl">Get there.<br/><span className="text-[#b96d7a]">Feel safer.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#6e625d]">safHER helps you choose routes using real-time community safety signals — so you can consider more than just distance and time.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={()=>document.getElementById("routes")?.scrollIntoView({behavior:"smooth"})} className="group flex items-center gap-3 rounded-full bg-[#302624] px-6 py-4 font-bold text-white">🛡️ Find a Safer Route <ArrowRight size={17}/></button>
              <button onClick={()=>document.getElementById("pulse")?.scrollIntoView({behavior:"smooth"})} className="rounded-full border border-[#d8cbc5] bg-white/60 px-6 py-4 font-bold">Explore SafeCircle</button>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-2 gap-5 md:grid-cols-4">
              {[["12K+","Signals"],["4.8K+","Routes"],["96%","Anonymous"],["24/7","Intelligence"]].map(([v,l])=><div key={l}><div className="text-xl font-bold">{v}</div><div className="mt-1 text-xs text-[#887a74]">{l}</div></div>)}
            </div>
            <p className="mt-4 text-[10px] text-[#9a8b84]">Demo values are simulated for this prototype.</p>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#ddd2cc] bg-[#eae6df] shadow-xl">
            <div className="map-grid relative h-[520px]">
              <div className="absolute left-10 top-10 rounded-full bg-white/80 px-3 py-2 text-xs shadow">💡 Lighting: Good</div>
              <div className="absolute right-8 top-28 rounded-full bg-white/80 px-3 py-2 text-xs shadow">👥 Foot Traffic: High</div>
              <div className="absolute bottom-28 left-10 rounded-full bg-white/80 px-3 py-2 text-xs shadow">🟢 Confidence: 87</div>
              <div className="absolute bottom-10 right-8 rounded-full bg-white/80 px-3 py-2 text-xs shadow">🕘 9:12 PM</div>
              <svg viewBox="0 0 600 500" className="absolute inset-0 h-full w-full">
                <path d="M70 420 C130 340 145 370 205 285 C265 200 290 330 340 240 C395 145 430 195 510 70" fill="none" stroke="#b96d7a" strokeWidth="8" strokeLinecap="round" className="route-line"/>
                <path d="M50 90 C150 170 130 230 230 250 S390 350 550 380" fill="none" stroke="#c5bcb5" strokeWidth="4"/>
              </svg>
              <div className="absolute bottom-[75px] left-[8%] rounded-full bg-[#b96d7a] p-3 text-white shadow-xl"><MapPin size={22}/></div>
              <div className="absolute right-[11%] top-[8%] rounded-full bg-[#302624] p-3 text-white shadow-xl">♡</div>
              <div className="absolute bottom-5 left-5 rounded-2xl border border-white/60 bg-white/80 p-4 backdrop-blur">
                <div className="text-[10px] font-bold tracking-[.18em] text-[#887a74]">CURRENT RECOMMENDATION</div>
                <div className="mt-1 flex items-center gap-2 font-bold"><ShieldCheck size={17} className="text-[#b96d7a]"/>Safest route · 91 confidence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e6dbd5] bg-white/40">
        <div className="mx-auto max-w-7xl px-5 py-16"><div className="grid gap-6 md:grid-cols-3">
          {[["01","REPORT","Share what you notice, anonymously."],["02","SIGNAL","Community reports become time-sensitive safety signals."],["03","ROUTE","Choose a route based on what is happening right now."]].map(([n,t,d])=>
            <div key={n} className="rounded-3xl border border-[#e3d8d2] bg-white/60 p-7"><div className="text-xs font-bold text-[#b96d7a]">{n}</div><div className="mt-5 font-bold tracking-[.15em]">{t}</div><p className="mt-3 leading-7 text-[#71645f]">{d}</p></div>
          )}
        </div></div>
      </section>

      <section id="routes" className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
          <div>
            <div className="mb-7"><div className="text-xs font-bold tracking-[.2em] text-[#b96d7a]">SAFE NAVIGATION</div><h2 className="serif mt-2 text-5xl font-bold">Where are you headed?</h2><p className="mt-3 max-w-xl text-[#71645f]">Traditional navigation asks how quickly you can arrive. safHER also asks how the journey looks right now.</p></div>
            <div className="rounded-[2rem] border border-[#ded3cd] bg-white/70 p-5 shadow-sm">
              <div className="flex items-center gap-3 rounded-2xl bg-[#f5efea] p-4"><Navigation size={19} className="text-[#b96d7a]"/><input value={destination} onChange={e=>setDestination(e.target.value)} placeholder="Enter destination..." className="w-full bg-transparent outline-none"/><button className="rounded-xl bg-[#302624] px-4 py-2 text-xs font-bold text-white">FIND</button></div>
              <div className="mt-4 flex items-center gap-3 text-sm text-[#766863]"><MapPin size={15}/>Current Location → {destination || "Home"}</div>
            </div>
            <div className="mt-8 space-y-4">{adjusted.map(route=><RouteCard key={route.id} route={route} selected={selectedRoute===route.id} onSelect={()=>setSelectedRoute(route.id)}/>)}</div>
          </div>

          <div className="space-y-5">
            <div className="rounded-[2rem] border border-[#ded3cd] bg-[#fffdf9] p-7">
              <div className="flex items-center justify-between"><div><div className="text-xs font-bold tracking-[.16em] text-[#806f69]">ROUTE INTELLIGENCE</div><h3 className="serif mt-2 text-2xl font-bold">{selected.name} route</h3></div><SafetyScore score={selected.score}/></div>
              <div className="mt-6 space-y-4">{[["💡","Lighting",selected.lighting],["👥","Foot Traffic",selected.footTraffic],["🏪","Open Businesses",selected.openBusinesses],["📡","Recent Signals",selected.recentSignals]].map(([i,l,v])=>
                <div key={String(l)}><div className="mb-2 flex justify-between text-sm"><span>{i} {l}</span><b>{String(v)}</b></div><div className="h-2 overflow-hidden rounded-full bg-[#eee5df]"><motion.div key={`${hour}-${l}`} initial={{width:0}} animate={{width:`${v}%`}} className="h-full rounded-full bg-[#b96d7a]"/></div></div>
              )}</div>
              <div className="mt-7 rounded-2xl bg-[#ead1d3]/35 p-4"><div className="text-xs font-bold">WHY THIS ROUTE?</div><p className="mt-2 text-sm leading-6 text-[#695b56]">At {hour}:00, this route has stronger available environmental and community signals than the alternatives.</p></div>
            </div>
            <TimeSlider hour={hour} setHour={setHour}/>
            <div className="rounded-3xl bg-[#302624] p-6 text-white"><div className="text-xs font-bold tracking-[.16em]">WHY DID THE RECOMMENDATION CHANGE?</div><p className="mt-4 text-sm leading-7 text-[#ddd2ce]">At {hour}:00, the model weighs lighting, pedestrian activity, open businesses and recent community signals differently.</p></div>
          </div>
        </div>
      </section>

      <section id="pulse" className="bg-[#eee6e0] py-20"><div className="mx-auto max-w-7xl px-5">
        <div><div className="text-xs font-bold tracking-[.2em] text-[#b96d7a]">SAFECIRCLE</div><h2 className="serif mt-2 text-5xl font-bold">Safety Pulse</h2><p className="mt-3 text-[#71645f]">What the community is noticing right now.</p></div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{communitySignals.map(s=>
          <motion.div key={s.id} whileHover={{y:-4}} className="rounded-3xl border border-[#ded2cb] bg-[#fffdf9] p-6">
            <div className="flex items-center justify-between"><span className="rounded-full bg-[#f0e9e4] px-3 py-1 text-[10px] font-bold">{s.type}</span><span className="text-xs text-[#8b7b74]">{s.time}</span></div>
            <p className="mt-5 text-lg leading-7">{s.title}</p><div className="mt-6 flex items-center gap-2 text-xs text-[#85756e]"><MapPin size={13}/>{s.location}</div>
            <button className="mt-5 rounded-full bg-[#f2ebe6] px-4 py-2 text-xs font-bold">👍 Helpful</button>
          </motion.div>
        )}</div>
      </div></section>

      <section id="report" className="mx-auto max-w-7xl px-5 py-20"><div className="grid items-center gap-10 lg:grid-cols-2">
        <div><div className="text-xs font-bold tracking-[.2em] text-[#b96d7a]">COMMUNITY SIGNAL</div><h2 className="serif mt-3 text-5xl font-bold">Notice something?</h2><p className="mt-4 leading-7 text-[#71645f]">A quick anonymous signal can help another person make a better route decision.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">{["🌑 Poor lighting","🚶 Very quiet","👀 Felt followed","🚧 Blocked route","🛡️ Security presence","💡 Well lit"].map(x=><button key={x} onClick={()=>setReported(true)} className="rounded-2xl border border-[#e0d4ce] bg-white/70 p-4 text-left text-sm hover:border-[#b96d7a]">{x}</button>)}</div>
          <button onClick={()=>setReported(true)} className="mt-5 w-full rounded-2xl bg-[#302624] py-4 font-bold text-white">REPORT SAFETY SIGNAL</button>
          {reported && <div className="mt-4 rounded-2xl bg-[#dfe8dc] p-4 text-sm">✓ SAFETY SIGNAL RECEIVED — Your anonymous signal helps improve route confidence.</div>}
        </div>
        <div className="rounded-[2rem] border border-[#e0d4ce] bg-[#fffdf9] p-8"><div className="rounded-3xl bg-[#f3ece7] p-7"><div className="text-4xl">🕊️</div><h3 className="serif mt-5 text-3xl font-bold">Designed to protect privacy.</h3><p className="mt-4 leading-7 text-[#6f625d]">safHER does not publish permanent public danger maps. Community experiences become contextual signals for people making their own journey decisions.</p></div></div>
      </div></section>

      <section id="points" className="bg-[#302624] py-20 text-white"><div className="mx-auto max-w-7xl px-5"><div className="text-xs font-bold tracking-[.2em] text-[#d6a1a8]">SAFE POINTS</div><h2 className="serif mt-3 text-5xl font-bold">Places you can lean on.</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{safePoints.map(p=><div key={p.name} className="rounded-3xl border border-white/10 bg-white/5 p-6"><div className="text-3xl">{p.icon}</div><div className="mt-5 font-bold">{p.name}</div><div className="mt-1 text-xs text-white/50">{p.type}</div><div className="mt-5 text-sm text-white/70">{p.distance} away</div><button className="mt-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#302624]">Directions</button></div>)}</div>
      </div></section>

      <section className="px-5 py-24 text-center"><Heart size={22} className="mx-auto text-[#b96d7a]" fill="#b96d7a"/><h2 className="serif mx-auto mt-6 max-w-3xl text-5xl font-bold leading-tight md:text-7xl">Because getting there is only part of the journey.</h2><p className="mt-8 text-xs font-bold tracking-[.3em] text-[#806f69]">DON&apos;T JUST GET THERE. GET THERE SAFER.</p></section>
      <footer className="border-t border-[#e3d7d1] px-5 py-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-[#887a74] md:flex-row"><span>© 2026 safHER</span><span>Safety Confidence is an estimate, not a guarantee of personal safety.</span></div></footer>
      <SafeAI/>
    </main>}
  </>;
}
