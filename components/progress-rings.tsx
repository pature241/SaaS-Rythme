"use client";
export function ProgressRings({ values }: { values: number[] }) {
  const colors = ["#7C5CFF", "#34D399", "#FBBF24"];
  return <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4">
    <svg viewBox="0 0 112 112" className="h-28 w-28 -rotate-90" aria-label={`Progression ${values[0]} pour cent`}>
      {[46,34,22].map((radius,index) => <g key={radius}><circle cx="56" cy="56" r={radius} fill="none" stroke="#2C2C30" strokeWidth="7"/><circle cx="56" cy="56" r={radius} fill="none" stroke={colors[index]} strokeWidth="7" strokeLinecap="round" strokeDasharray={`${2*Math.PI*radius}`} strokeDashoffset={`${2*Math.PI*radius*(1-Math.min(100,Math.max(0,values[index] ?? 0))/100)}`} /></g>)}
    </svg>
    <div className="space-y-2 text-xs">{["Aujourd'hui","Cette semaine","Ce mois"].map((label,i)=><p key={label} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{background:colors[i]}}/>{label}<strong className="ml-auto">{values[i] ?? 0}%</strong></p>)}</div>
  </div>;
}
