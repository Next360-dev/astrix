"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("animate-on-scroll-visible"); },
      { threshold: 0.1 }
    );
    el.classList.add("animate-on-scroll-hidden");
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative h-[100vh] w-full bg-black overflow-hidden pt-16">
      {/* Background Image & Gradient */}
      <div className="hero-image-bg" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-0" />

      {/* Dot pattern overlay */}
      <div className="absolute inset-0 z-[5] dot-pattern pointer-events-none" />

      {/* Grid System */}
      <div className="absolute inset-0 pt-16 z-10 pointer-events-none">
        <div className="w-full h-full grid grid-cols-7 grid-rows-6">
          <div
            className="col-span-7 row-span-6 w-full h-full"
            style={{
              backgroundSize: "calc(100% / 7) calc(100% / 6)",
              backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundPosition: "-1px -1px",
            }}
          />
        </div>
        <div className="absolute inset-0 border border-white/10 pt-16" />
      </div>

      {/* Content Layer */}
      <div className="relative z-20 w-full h-full grid grid-cols-7 grid-rows-6 pointer-events-none">
        {/* Title Area */}
        <div className="col-span-7 lg:col-span-3 row-span-2 lg:row-span-3 p-6 lg:p-10 flex flex-col justify-start pointer-events-auto">
          <h1 ref={ref} className="text-[56px] leading-[0.8] lg:text-[110px] font-black text-white tracking-tighter uppercase">
            Orbital<br /><span className="text-white/20">Forge</span>
          </h1>
        </div>

        {/* Spacer */}
        <div className="hidden lg:block col-span-2 row-span-3" />

        {/* Subtext */}
        <div className="col-span-7 lg:col-span-2 row-span-1 lg:row-span-3 p-6 lg:p-10 flex flex-col justify-start pointer-events-auto">
          <p className="text-[14px] lg:text-[16px] leading-normal text-white font-bold uppercase tracking-widest text-left">
            Architecting the first high-volume industrial park in Low Earth Orbit.
          </p>
        </div>

        {/* Bottom Spacers */}
        <div className="col-span-7 row-span-2 hidden lg:block" />
        <div className="lg:hidden col-span-7 row-span-2" />
        <div className="hidden lg:block col-span-4 row-span-1" />

        {/* CTAs */}
        {["Missions", "Payloads", "Launch"].map((label, i) => (
          <a
            key={label}
            href="#"
            className={`pointer-events-auto col-span-2 md:col-span-2 lg:col-span-1 row-span-1 p-4 md:p-8 lg:p-12 flex flex-col justify-end hover:bg-white group transition-all duration-500 no-underline ${
              label === "Launch" ? "col-span-3 md:col-span-3" : ""
            }`}
          >
            <span className="text-white font-black uppercase text-[10px] md:text-[14px] tracking-widest group-hover:text-black transition-colors duration-500 block">
              {label}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
