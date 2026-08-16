export default function IndustrialCTA() {
  return (
    <section className="bg-black py-24 px-4 border-t border-white/10 overflow-hidden">
      <div className="max-w-[1400px] mx-auto border border-white/10">
        <div className="flex flex-col lg:flex-row">
          {/* Left Content */}
          <div className="flex-1 p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/10 bg-black min-w-0">
            <h2 className="text-4xl lg:text-[80px] leading-[0.85] font-black uppercase tracking-tighter text-white mb-8">
              Manifesting<br />the <span className="text-white/20">impossible.</span>
            </h2>
            <p className="text-white/40 text-sm max-w-md uppercase tracking-widest font-bold">
              Astrix is currently accepting mission manifests for late 2025 and 2026 launch windows. Building the first high-volume industrial park in Low Earth Orbit.
            </p>
          </div>
          {/* Right CTA */}
          <a href="#" className="lg:w-[400px] p-8 lg:p-16 flex flex-col justify-between gap-12 group hover:bg-white transition-all duration-500 cursor-pointer no-underline min-h-[400px]">
            <div className="flex justify-between items-start">
              <svg viewBox="0 0 24 24" className="w-12 h-12 text-white group-hover:text-black transition-colors" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="space-y-4">
              <p className="text-[9px] uppercase tracking-[0.5em] font-black text-white/40 group-hover:text-black/40">Launch Manifest</p>
              <div className="text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white group-hover:text-black transition-colors leading-none">
                Launch
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
