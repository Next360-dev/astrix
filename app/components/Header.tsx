"use client";
import { useState, useEffect } from "react";

const navColumns = [
  {
    label: "01 / Platform",
    code: "SYS-P1",
    items: [
      { title: "W-Series V2", sub: "300kg Return Capsule" },
      { title: "Photon Bus", sub: "Power & Thermal Control" },
      { title: "Orbital Lab", sub: "Microgravity Mfg." },
    ],
  },
  {
    label: "02 / Infrastructure",
    code: "ARC-I2",
    items: [
      { title: "Launch Complex", sub: "Vandenberg SFB" },
      { title: "Recovery Ops", sub: "Utah Test Range" },
      { title: "Mission Control", sub: "El Segundo, CA" },
    ],
  },
  {
    label: "03 / Company",
    code: "ORG-C3",
    items: [
      { title: "About Astrix", sub: undefined },
      { title: "Safety Standards", sub: undefined },
      { title: "Newsroom", sub: undefined },
    ],
  },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[100] h-16 pointer-events-none">
        <div
          id="header-grid"
          className={`grid grid-cols-2 md:grid-cols-7 w-full h-16 transition-all duration-500 pointer-events-auto ${
            isOpen ? "border-transparent" : scrolled ? "border-transparent" : "border-b border-white/10"
          } ${isOpen ? "menu-active" : ""}`}
        >
          {/* LOGO */}
          <a
            href="/"
            className={`flex items-center h-16 w-full px-6 gap-3 transition-all duration-500 hover:bg-white/5 text-white no-underline ${
              isOpen ? "border-transparent" : scrolled ? "border border-white/10 rounded-sm" : "border-r border-white/10"
            }`}
            style={scrolled && !isOpen ? { backgroundColor: "#000" } : isOpen ? { backgroundColor: "transparent" } : { backgroundColor: "transparent" }}
          >
            <div className="flex items-center justify-center w-6 h-6 text-white">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <circle cx="12" cy="7" r="2" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <span className="text-white uppercase tracking-[0.3em] font-black text-[10px] pt-1">Astrix</span>
          </a>

          {/* NAV LINKS */}
          {["Platform", "Missions", "Company"].map((label, i) => (
            <a
              key={label}
              href="#"
              className={`hidden md:flex items-center justify-center h-16 w-full transition-all duration-500 cursor-pointer no-underline border-r border-white/10 ${
                isOpen ? "opacity-0 pointer-events-none" : scrolled ? "opacity-0 pointer-events-none" : "text-white/40 hover:text-white hover:bg-[rgb(24,24,27)]"
              }`}
            >
              <span className="uppercase tracking-[0.2em] font-bold text-[10px]">{label}</span>
            </a>
          ))}

          {/* SPACERS */}
          {[0, 1].map((i) => (
            <div
              key={i}
              className={`hidden md:block h-16 w-full transition-all duration-500 border-r border-white/10 ${
                isOpen ? "border-transparent" : scrolled ? "border-transparent" : ""
              }`}
            />
          ))}

          {/* MENU TOGGLE */}
          <div
            className="flex items-center justify-end h-full w-full transition-all duration-500"
            style={
              isOpen
                ? { backgroundColor: "transparent", borderColor: "transparent" }
                : scrolled
                ? { backgroundColor: "#000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "4px" }
                : { backgroundColor: "transparent", borderLeft: "1px solid rgba(255,255,255,0.1)" }
            }
          >
            <button
              onClick={toggleMenu}
              className="relative flex items-center justify-center gap-4 h-full w-full px-6 hover:bg-[rgb(24,24,27)] transition-colors group cursor-pointer focus:outline-none overflow-hidden"
            >
              <span className="relative z-10 text-[rgb(207,212,217)] group-hover:text-white uppercase tracking-[0.3em] font-black text-[10px] pt-1 transition-all duration-300">
                {isOpen ? "Close" : "Menu"}
              </span>
              <div className="relative w-6 h-3 z-10">
                <span
                  className="absolute top-0 right-0 w-full h-[1px] bg-white transition-all duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] origin-center"
                  style={isOpen ? { transform: "translateY(5.5px) rotate(45deg)", width: "24px" } : {}}
                />
                <span
                  className="absolute bottom-0 right-0 h-[1px] bg-white transition-all duration-300 ease-[cubic-bezier(0.87,0,0.13,1)] origin-center group-hover:w-full"
                  style={isOpen ? { transform: "translateY(-5.5px) rotate(-45deg)", width: "24px" } : { width: "75%" }}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Overlay */}
      <div
        className={`fixed inset-0 w-full h-full z-[90] bg-[#050505] transition-transform duration-500 overflow-y-auto pt-32 pb-12 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.7, 0, 0.3, 1)" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {navColumns.map((col, colIdx) => (
              <div
                key={col.label}
                className="flex flex-col gap-8 transition-all duration-500"
                style={{ transform: isOpen ? "translateY(0)" : "translateY(16px)", opacity: isOpen ? 1 : 0, transitionDelay: `${300 + colIdx * 100}ms` }}
              >
                <div className="border-b border-white/10 pb-4 flex justify-between items-end">
                  <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-0">{col.label}</h3>
                  <span className="text-[9px] text-white/30 uppercase tracking-widest font-bold">{col.code}</span>
                </div>
                <div className="flex flex-col gap-6">
                  {col.items.map((item) => (
                    <a key={item.title} href="#" className="group block no-underline focus:outline-none">
                      <span className="block text-white text-2xl font-black uppercase tracking-tight group-hover:text-white/70 transition-colors">{item.title}</span>
                      {item.sub && (
                        <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest font-bold group-hover:text-white transition-colors">{item.sub}</p>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            ))}

            {/* Featured */}
            <div
              className="flex flex-col gap-8 transition-all duration-500"
              style={{ transform: isOpen ? "translateY(0)" : "translateY(16px)", opacity: isOpen ? 1 : 0, transitionDelay: "600ms" }}
            >
              <div className="border-b border-white/10 pb-4 flex justify-between items-end">
                <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] mb-0">04 / Featured</h3>
                <span className="text-[9px] text-white/30 uppercase tracking-widest font-bold">UPD-F4</span>
              </div>

              <a href="#" className="group relative aspect-[4/3] w-full bg-white/5 border border-white/10 overflow-hidden no-underline">
                <img
                  src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2000&auto=format&fit=crop"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 mix-blend-screen"
                  alt="Mission"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span className="px-2 py-1 bg-white text-black text-[8px] font-black uppercase tracking-widest">Live</span>
                </div>
                <div className="absolute bottom-0 left-0 p-5 z-10 w-full">
                  <p className="text-[9px] uppercase tracking-widest text-white/60 mb-2 font-bold border-l border-white/30 pl-2">Mission Update</p>
                  <p className="text-white font-black uppercase tracking-tight leading-tight group-hover:text-white transition-colors">
                    Mission 08<br />Splashdown Confirmed
                  </p>
                </div>
              </a>

              <div className="mt-auto border-t border-white/10 pt-4 flex justify-between items-center">
                <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">© 2025 Astrix</p>
                <div className="flex gap-4">
                  <a href="#" className="text-white/40 hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                  </a>
                  <a href="#" className="text-white/40 hover:text-white transition-colors">
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.75 1.75 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" /></svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
