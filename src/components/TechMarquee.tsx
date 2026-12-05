export default function TechMarquee() {
  const items = [
    'C# & ASP.NET Core',
    'React & TypeScript',
    'SQL Server & MySQL',
    'Java & Android SDK',
    'Firebase',
    'Data Annotation & Excel',
    'IT & Networking',
    'Photoshop & Premiere Pro',
    'CapCut',
    'Git / GitHub',
  ];

  return (
    <div
      className="w-full overflow-hidden border-y border-white/[0.08] bg-[#060b18] py-3.5 select-none relative"
      aria-hidden="true"
    >
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#040711] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#040711] to-transparent z-10 pointer-events-none" />

      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((tech, index) => (
          <div key={index} className="flex items-center gap-8 text-xs font-semibold tracking-[0.16em] uppercase">
            <span className="text-slate-300/80">{tech}</span>
            <span className="text-amber-400">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
