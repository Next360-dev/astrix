"use client";

const bentoCards = [
  // Row 1-2: Platform Overview (2x2)
  {
    type: "platform",
    className: "lg:col-span-2 lg:row-span-2",
    content: (
      <>
        <div className="flex justify-between items-start w-full relative z-10">
          <div className="text-white/40 group-hover:text-black/40 font-black uppercase tracking-[0.3em] text-[10px]">Astrix Platform</div>
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-white group-hover:text-black transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" fill="currentColor">
            <path d="m13.05 12.36-5.656 5.658-1.414-1.415 5.657-5.656-4.95-4.95H18V17.31z" />
          </svg>
        </div>
        <div className="relative z-10">
          <h2 className="text-[44px] lg:text-[72px] leading-[0.85] font-black tracking-tighter text-white group-hover:text-black uppercase transition-colors">
            Platform<br /><span className="text-white/20 group-hover:text-black/20">Overview</span>
          </h2>
        </div>
        <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-40 transition-opacity">
          <img src="https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2000&auto=format&fit=crop" className="w-full h-full object-cover grayscale contrast-150 group-hover:scale-105 transition-transform duration-[2s]" alt="" />
        </div>
      </>
    ),
  },
  // Row 1: Manufacturing stat (white card)
  {
    type: "stat",
    className: "flex flex-col justify-between p-10 bg-white border border-white/10 text-black hover:bg-black hover:text-white transition-colors duration-500 cursor-crosshair group",
    content: (
      <>
        <div className="text-[10px] uppercase tracking-[0.3em] font-black text-black/40 group-hover:text-white/40">Manufacturing</div>
        <div>
          <div className="text-[64px] font-black tracking-tighter leading-none mb-4">0.0g</div>
          <p className="text-[11px] uppercase tracking-widest font-black leading-tight">Perfect crystal formation achieved in permanent freefall.</p>
        </div>
      </>
    ),
  },
  // Row 1: Careers
  {
    type: "careers",
    className: "flex flex-col justify-between p-10 bg-[#1A1A1A] group hover:bg-white transition-all duration-500",
    content: (
      <>
        <div className="flex justify-between items-start">
          <div className="text-white/40 font-black uppercase tracking-[0.3em] text-[10px] group-hover:text-black/40">Careers</div>
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white/40 group-hover:text-black transition-colors" fill="currentColor">
            <path d="m13.05 12.36-5.656 5.658-1.414-1.415 5.657-5.656-4.95-4.95H18V17.31z" />
          </svg>
        </div>
        <h3 className="text-[36px] leading-[0.85] font-black text-white group-hover:text-black uppercase tracking-tighter">Join the<br />Frontier</h3>
      </>
    ),
  },
  // Row 2: Tech Specs (2 cols)
  {
    type: "tech",
    className: "md:col-span-2 flex flex-col md:flex-row gap-10 items-center overflow-hidden relative group",
    content: (
      <>
        <div className="flex-1 space-y-4 relative z-10">
          <span className="text-[9px] uppercase tracking-[0.4em] bg-white text-black group-hover:bg-black group-hover:text-white px-3 py-1 font-black transition-colors">Tech Specs</span>
          <h3 className="text-[48px] leading-[0.85] font-black uppercase tracking-tighter">Hyper-Sonic Shield</h3>
          <p className="text-sm font-bold opacity-60 group-hover:opacity-100 max-w-sm uppercase tracking-tight">Carbon-composite ablation system capable of withstanding 3000°C ballistic atmospheric entry.</p>
        </div>
        <div className="flex-1 w-full relative">
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" className="w-full aspect-square object-cover grayscale brightness-50 group-hover:brightness-100 transition-all duration-700" alt="" />
        </div>
      </>
    ),
  },
  // Row 3: Latest Bulletin (white)
  {
    type: "bulletin",
    className: "p-10 bg-white border border-white/10 flex flex-col justify-between text-black group hover:bg-black hover:text-white transition-all duration-500",
    content: (
      <>
        <div className="text-[10px] uppercase tracking-[0.3em] text-black/40 group-hover:text-white/40 font-black">Latest Bulletin</div>
        <div className="space-y-4">
          <h4 className="text-xl font-black text-black group-hover:text-white uppercase tracking-tight">W-03 Recovery</h4>
          <p className="text-xs text-black/60 group-hover:text-white/60 leading-relaxed font-bold uppercase tracking-widest">Capsule retrieved in UTTR. All biological payloads verified successful.</p>
        </div>
        <div className="pt-6 border-t border-black/5 group-hover:border-white/5 font-mono text-[10px] text-black/20 group-hover:text-white/20">LOG: UTW-7711-X</div>
      </>
    ),
  },
  // Row 3: Market Access
  {
    type: "market",
    className: "p-10 bg-[#141414] flex flex-col justify-center gap-6 text-left border border-white/5 group hover:bg-white transition-colors duration-500",
    content: (
      <>
        <p className="text-4xl font-black uppercase tracking-tighter text-white group-hover:text-black">Market<br />Access</p>
        <div className="w-full h-2 bg-white/10">
          <div className="w-3/4 h-full bg-white group-hover:bg-black" />
        </div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-black italic group-hover:text-black/40">75% Capacity Reserved</p>
      </>
    ),
  },
  // Row 4: Infrastructure (2 cols)
  {
    type: "infra",
    className: "md:col-span-2 flex flex-col justify-between overflow-hidden relative cursor-pointer",
    content: (
      <>
        <div className="flex justify-between items-start relative z-10">
          <div className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-black group-hover:text-black/40">Infrastructure</div>
          <div className="flex items-center gap-2 text-white group-hover:text-black transition-colors text-[10px] uppercase tracking-widest font-black">
            <span>Active Operations</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          </div>
        </div>
        <div className="relative z-10">
          <h4 className="text-[48px] lg:text-[64px] font-black uppercase leading-[0.85] tracking-tighter text-white group-hover:text-black">Hyper-Sonic<br />Industrial Corridor</h4>
          <p className="text-white/40 group-hover:text-black/60 text-[11px] uppercase tracking-widest font-bold mt-4 max-w-lg">
            Secured orbital pathways for rapid material transfer and point-to-point ballistic logistics spanning the Pacific corridor.
          </p>
        </div>
        <div className="absolute bottom-0 right-0 w-1/2 h-full border-l border-white/5 pointer-events-none group-hover:border-black/5" />
      </>
    ),
  },
];

export default function BentoGrid() {
  return (
    <section className="bg-[#0A0A0A] py-16 px-4 overflow-hidden">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[400px]">
        {bentoCards.map((card, i) => (
          <div
            key={i}
            className={`group relative overflow-hidden flex flex-col justify-between border border-white/10 hover:bg-white hover:text-black transition-all duration-500 p-10 ${
              card.type === "stat" || card.type === "bulletin"
                ? "" // Already have bg/text in className
                : card.type === "platform" || card.type === "tech" || card.type === "infra"
                ? "bg-black text-white"
                : card.type === "careers"
                ? ""
                : ""
            } ${card.className}`}
          >
            {card.content}
          </div>
        ))}
      </div>
    </section>
  );
}
