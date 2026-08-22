"use client";

export default function TimeSlider({hour,setHour}:{hour:number;setHour:(h:number)=>void}) {
  return (
    <div className="rounded-3xl border border-[#e4d9d3] bg-white/80 p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold tracking-[.15em] text-[#806f69]">SAFETY REPLAY</p>
          <h3 className="serif mt-1 text-xl font-bold">Safety at different times</h3>
        </div>
        <div className="rounded-full bg-[#ead1d3] px-4 py-2 text-sm font-bold">{hour}:00</div>
      </div>
      <input type="range" min="12" max="23" value={hour}
        onChange={e=>setHour(Number(e.target.value))}
        className="mt-6 w-full accent-[#b96d7a]" />
      <div className="mt-2 flex justify-between text-xs text-[#897a74]">
        <span>12 PM</span><span>3 PM</span><span>6 PM</span><span>9 PM</span><span>11 PM</span>
      </div>
    </div>
  );
}
