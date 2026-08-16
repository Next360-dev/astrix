const items = [
  "Orbital Logistics",
  "Microgravity Lab",
  "Ballistic Entry",
  "Automated Recovery",
  "Decentralized Industry",
];

export default function TextTrail() {
  const repeated = [...items, ...items];

  return (
    <div className="w-full py-10 bg-black overflow-hidden whitespace-nowrap border-y border-white/10">
      <div className="flex gap-6 animate-marquee items-center text-[11px] uppercase tracking-[0.6em] text-white font-black">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-6">
            {item}
            <div className="w-12 h-px bg-white/20" />
          </span>
        ))}
      </div>
    </div>
  );
}
