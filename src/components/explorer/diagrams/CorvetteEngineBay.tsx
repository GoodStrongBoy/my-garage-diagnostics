export function CorvetteEngineBay() {
  return (
    <g>
      {/* Background grid */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2d3348" strokeWidth="0.5" opacity="0.4" />
        </pattern>
        <linearGradient id="engineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2a2f42" />
          <stop offset="100%" stopColor="#1e2233" />
        </linearGradient>
      </defs>

      <rect width="800" height="600" fill="url(#grid)" />
      <rect x="20" y="20" width="760" height="560" rx="8" fill="#141720" stroke="#2d3348" strokeWidth="1" />

      {/* Title */}
      <text x="400" y="48" textAnchor="middle" fill="#94a3b8" fontSize="13" fontFamily="Inter, sans-serif" fontWeight="600">
        1992 CORVETTE C4 — LT1 ENGINE BAY (SCHEMATIC)
      </text>
      <text x="400" y="66" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="JetBrains Mono, monospace">
        TOP-DOWN VIEW — CLICK COMPONENTS FOR DIAGNOSTICS
      </text>

      {/* Radiator */}
      <rect x="580" y="180" width="170" height="240" rx="4" fill="#1a2035" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="665" y="210" textAnchor="middle" fill="#3b82f6" fontSize="10" fontFamily="Inter, sans-serif">RADIATOR</text>
      <line x1="600" y1="230" x2="730" y2="230" stroke="#2d3348" strokeWidth="1" />
      <line x1="600" y1="260" x2="730" y2="260" stroke="#2d3348" strokeWidth="1" />
      <line x1="600" y1="290" x2="730" y2="290" stroke="#2d3348" strokeWidth="1" />
      {/* Fans */}
      <circle cx="630" cy="350" r="28" fill="none" stroke="#475569" strokeWidth="1.5" />
      <circle cx="630" cy="350" r="4" fill="#475569" />
      <circle cx="700" cy="350" r="28" fill="none" stroke="#475569" strokeWidth="1.5" />
      <circle cx="700" cy="350" r="4" fill="#475569" />

      {/* Fender wells */}
      <path d="M 60 120 Q 40 300 60 480" fill="none" stroke="#2d3348" strokeWidth="2" />
      <path d="M 740 120 Q 760 300 740 480" fill="none" stroke="#2d3348" strokeWidth="2" />

      {/* Engine block */}
      <rect x="280" y="280" width="240" height="180" rx="6" fill="url(#engineGrad)" stroke="#475569" strokeWidth="2" />
      <text x="400" y="310" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">LT1 5.7L V8</text>
      <text x="400" y="330" textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace">REVERSE-FLOW COOLING</text>

      {/* Valve covers */}
      <rect x="295" y="250" width="90" height="30" rx="3" fill="#2a3045" stroke="#64748b" strokeWidth="1" />
      <rect x="415" y="250" width="90" height="30" rx="3" fill="#2a3045" stroke="#64748b" strokeWidth="1" />
      <text x="340" y="270" textAnchor="middle" fill="#64748b" fontSize="8">L BANK</text>
      <text x="460" y="270" textAnchor="middle" fill="#64748b" fontSize="8">R BANK</text>

      {/* Intake plenum */}
      <rect x="310" y="195" width="180" height="50" rx="4" fill="#333a52" stroke="#e85d04" strokeWidth="1.5" />
      <text x="400" y="225" textAnchor="middle" fill="#e85d04" fontSize="10" fontFamily="Inter, sans-serif">INTAKE PLENUM</text>

      {/* MAF / Air duct */}
      <rect x="220" y="130" width="120" height="40" rx="20" fill="#252a3d" stroke="#64748b" strokeWidth="1.5" />
      <text x="280" y="155" textAnchor="middle" fill="#94a3b8" fontSize="9">MAF / AIR DUCT</text>
      <rect x="100" y="125" width="110" height="50" rx="4" fill="#1e2233" stroke="#475569" strokeWidth="1" strokeDasharray="3 2" />
      <text x="155" y="155" textAnchor="middle" fill="#64748b" fontSize="8">AIR FILTER</text>

      {/* Throttle body */}
      <rect x="335" y="168" width="70" height="28" rx="3" fill="#3d4460" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="370" y="186" textAnchor="middle" fill="#e2e8f0" fontSize="8">THROTTLE BODY</text>

      {/* Optispark (front of engine) */}
      <rect x="305" y="310" width="90" height="70" rx="4" fill="#2d1f1a" stroke="#e85d04" strokeWidth="2" />
      <text x="350" y="340" textAnchor="middle" fill="#e85d04" fontSize="9" fontWeight="bold">OPTISPARK</text>
      <text x="350" y="355" textAnchor="middle" fill="#f97316" fontSize="7">⚠ HIGH FAIL RATE</text>
      <circle cx="350" cy="370" r="12" fill="none" stroke="#e85d04" strokeWidth="1" strokeDasharray="2 2" />

      {/* Water pump */}
      <rect x="420" y="290" width="80" height="80" rx="4" fill="#1e2a35" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="460" cy="330" r="22" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
      <text x="460" y="334" textAnchor="middle" fill="#38bdf8" fontSize="8">WP</text>

      {/* Alternator - driver side */}
      <rect x="60" y="230" width="100" height="100" rx="4" fill="#252a3d" stroke="#94a3b8" strokeWidth="1.5" />
      <circle cx="110" cy="280" r="30" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      <text x="110" y="284" textAnchor="middle" fill="#e2e8f0" fontSize="8">ALT</text>
      <text x="110" y="250" textAnchor="middle" fill="#94a3b8" fontSize="8">ALTERNATOR</text>

      {/* PS Pump */}
      <rect x="160" y="250" width="90" height="80" rx="4" fill="#252a3d" stroke="#a78bfa" strokeWidth="1.5" />
      <circle cx="205" cy="290" r="22" fill="none" stroke="#a78bfa" strokeWidth="1.5" />
      <text x="205" y="294" textAnchor="middle" fill="#a78bfa" fontSize="7">PS</text>

      {/* A/C Compressor */}
      <rect x="170" y="340" width="100" height="80" rx="4" fill="#1e2a28" stroke="#34d399" strokeWidth="1.5" />
      <circle cx="220" cy="380" r="24" fill="none" stroke="#34d399" strokeWidth="1.5" />
      <text x="220" y="384" textAnchor="middle" fill="#34d399" fontSize="7">A/C</text>

      {/* Battery area */}
      <rect x="40" y="350" width="90" height="70" rx="4" fill="#1a2030" stroke="#fbbf24" strokeWidth="1.5" />
      <text x="85" y="380" textAnchor="middle" fill="#fbbf24" fontSize="9">BATTERY</text>
      <text x="85" y="395" textAnchor="middle" fill="#64748b" fontSize="7">(REAR MOUNT)</text>

      {/* PCM firewall */}
      <rect x="620" y="350" width="120" height="80" rx="4" fill="#1a1d2e" stroke="#818cf8" strokeWidth="1.5" strokeDasharray="4 2" />
      <text x="680" y="385" textAnchor="middle" fill="#818cf8" fontSize="9">PCM / ECM</text>
      <text x="680" y="400" textAnchor="middle" fill="#64748b" fontSize="7">PASS. FIREWALL</text>

      {/* Coolant sensor location */}
      <circle cx="495" cy="265" r="8" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.5" />
      <text x="510" y="258" fill="#ef4444" fontSize="7">CTS</text>

      {/* Serpentine belt path */}
      <path
        d="M 140 310 Q 200 200 370 175 Q 500 160 560 200 Q 600 240 460 310 Q 300 380 140 310"
        fill="none"
        stroke="#475569"
        strokeWidth="2"
        strokeDasharray="6 4"
        opacity="0.6"
      />
      <text x="500" y="175" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono, monospace">SERPERTINE BELT</text>

      {/* Coolant hoses */}
      <path d="M 500 290 Q 560 250 620 220" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.5" />
      <path d="M 500 350 Q 560 380 620 400" fill="none" stroke="#38bdf8" strokeWidth="2" opacity="0.5" />

      {/* Legend */}
      <rect x="40" y="500" width="200" height="60" rx="4" fill="#1a1d27" stroke="#2d3348" strokeWidth="1" />
      <text x="55" y="520" fill="#94a3b8" fontSize="8" fontWeight="bold">LEGEND</text>
      <rect x="55" y="530" width="12" height="8" fill="#e85d0430" stroke="#e85d04" strokeWidth="1" rx="1" />
      <text x="72" y="538" fill="#64748b" fontSize="7">Clickable hotspot (hover to reveal)</text>
      <rect x="55" y="545" width="12" height="8" fill="transparent" stroke="#e85d04" strokeWidth="1.5" rx="1" className="hotspot-highlight" />
      <text x="72" y="553" fill="#64748b" fontSize="7">Search match highlight</text>
    </g>
  )
}