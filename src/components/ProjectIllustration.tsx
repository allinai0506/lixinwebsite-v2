import React from 'react';

export function ProjectIllustration({ subject }: { subject: 'chip' | 'mine' | 'port' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 130" fill="none" stroke="currentColor"
      strokeWidth="1.2" strokeLinejoin="round" className="absolute right-0 h-full text-[#DCEEFF]">
      {subject === 'chip' && (
        <g transform="translate(135 65) scale(1 .58) rotate(45)">
          {Array.from({ length: 4 }, (_, side) => (
            <g key={side} transform={`rotate(${90 * side})`}>
              {Array.from({ length: 11 }, (_, i) => (
                <path key={i} transform={`translate(${(i - 5) * 9} 0)`}
                  d={`M0 53v12l${(i - 5) * 5} 23v60`} opacity=".65" />
              ))}
            </g>
          ))}
          <rect x="-53" y="-53" width="106" height="106" rx="6" strokeWidth="2" />
          <rect x="-43" y="-43" width="86" height="86" rx="4" />
          {Array.from({ length: 16 }, (_, i) => (
            <rect key={i} x={i % 4 * 18 - 35} y={Math.floor(i / 4) * 18 - 35}
              width="16" height="16" fill="currentColor" fillOpacity={i % 3 ? .14 : .42} />
          ))}
        </g>
      )}
      {subject === 'mine' && (
        <g transform="rotate(-12 145 65)">
          {Array.from({ length: 15 }, (_, i) => (
            <path key={i} transform={`translate(145 70) scale(${.14 + i * .102})`}
              opacity={1 - i * .045} vectorEffect="non-scaling-stroke"
              d="M-99 0 Q-88 -28 -43 -33 L-2 -46 Q23 -54 40 -36 L83 -23 Q118 -10 92 12 L61 26 Q51 46 9 40 L-31 47 Q-64 52 -72 31 Z" />
          ))}
          <path d="M240 98L182 95Q132 87 92 93T69 78L109 67L141 70" stroke="#fff" strokeWidth="2" />
        </g>
      )}
      {subject === 'port' && (
        <>
          {[54, 131].map(x => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path d="M0 96L14 20H20L40 96H33L17 46L7 96ZM-17 47H95V52H-17ZM-17 47L14 20M20 20L92 47M20 20L57 47M60 52V66H72V52" />
            </g>
          ))}
          <path d="M0 97H245M29 104H183M104 111H227M68 118H144" opacity=".7" />
          <path d="M94 82H232L217 97H110Z" fill="#0F3C8F" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <rect key={i} x={107 + i * 18} y="71" width="16" height="10" fill="currentColor" fillOpacity=".28" />
          ))}
        </>
      )}
    </svg>
  );
}
