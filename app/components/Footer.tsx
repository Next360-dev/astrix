export default function Footer() {
  return (
    <footer className="bg-black text-white/40 pt-24 pb-12 px-8 border-t border-white/10 overflow-hidden relative z-10">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3 text-white">
              <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-white uppercase tracking-[0.3em] font-black text-xl">Astrix</span>
            </div>
            <p className="max-w-sm text-sm uppercase tracking-widest leading-relaxed font-bold">
              Building the industrial park in Low Earth Orbit.
            </p>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-white text-[10px] uppercase tracking-[0.4em] font-black">Platform</h4>
            <ul className="flex flex-col gap-4 text-xs uppercase tracking-widest font-bold list-none p-0">
              <li><a href="#" className="hover:text-white transition-colors">W-Series</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Logistics</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-white text-[10px] uppercase tracking-[0.4em] font-black">Company</h4>
            <ul className="flex flex-col gap-4 text-xs uppercase tracking-widest font-bold list-none p-0">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-white text-[10px] uppercase tracking-[0.4em] font-black">Manifest Update</h4>
            <div className="flex border-b border-white/20 pb-4">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="bg-transparent border-none outline-none flex-1 text-xs tracking-widest uppercase placeholder:text-white/20 font-black text-white"
              />
              <button className="text-white hover:text-white/70 transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor">
                  <path d="M17 8l4 4m0 0l-4 4m4-4H3" strokeWidth="2" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] font-bold">
          <p>© 2025 Astrix Industries.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
