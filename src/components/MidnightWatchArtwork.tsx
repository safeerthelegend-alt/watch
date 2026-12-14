export function MidnightWatchArtwork({ className = '' }: { className?: string }) {
  const hourTicks = Array.from({ length: 12 }, (_, i) => i * 30);
  const minuteTicks = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#141413] flex items-center justify-center ${className}`}
      role="img"
      aria-label="Midnight Edition open-heart automatic timepiece illustration"
    >
      {/* Subtle studio directional lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 38% 35%, rgba(200, 169, 106, 0.16) 0%, rgba(28, 27, 24, 0.6) 48%, rgba(14, 14, 13, 1) 100%)',
        }}
      />

      {/* Subtle basalt surface horizon line */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

      <svg
        viewBox="0 0 400 300"
        className="relative w-full h-full max-w-[360px] max-h-[270px] drop-shadow-[0_22px_36px_rgba(0,0,0,0.75)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldBezel" x1="115" y1="60" x2="285" y2="240" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4C98A" />
            <stop offset="35%" stopColor="#C8A96A" />
            <stop offset="70%" stopColor="#8C6D32" />
            <stop offset="100%" stopColor="#D6B97C" />
          </linearGradient>
          <linearGradient id="darkCase" x1="100" y1="40" x2="300" y2="260" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#353431" />
            <stop offset="50%" stopColor="#1E1D1B" />
            <stop offset="100%" stopColor="#0E0E0D" />
          </linearGradient>
          <radialGradient id="dialFace" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#232220" />
            <stop offset="70%" stopColor="#131312" />
            <stop offset="100%" stopColor="#0B0B0A" />
          </radialGradient>
          <linearGradient id="strapGrad" x1="160" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10100F" />
            <stop offset="50%" stopColor="#1F1E1C" />
            <stop offset="100%" stopColor="#10100F" />
          </linearGradient>
          <linearGradient id="crystalGlint" x1="130" y1="70" x2="250" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Top & Bottom Leather Straps */}
        <path d="M164 14 H236 L232 66 H168 Z" fill="url(#strapGrad)" stroke="#2A2824" strokeWidth="1" />
        <path d="M168 234 H232 L236 286 H164 Z" fill="url(#strapGrad)" stroke="#2A2824" strokeWidth="1" />
        {/* Strap Stitching */}
        <line x1="172" y1="18" x2="174" y2="62" stroke="#8C6D32" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
        <line x1="228" y1="18" x2="226" y2="62" stroke="#8C6D32" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
        <line x1="174" y1="238" x2="172" y2="282" stroke="#8C6D32" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
        <line x1="226" y1="238" x2="228" y2="282" stroke="#8C6D32" strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />

        {/* Lugs */}
        <path d="M148 74 L166 56 L174 68 L156 88 Z" fill="url(#darkCase)" stroke="#3D3A34" strokeWidth="0.8" />
        <path d="M252 74 L234 56 L226 68 L244 88 Z" fill="url(#darkCase)" stroke="#3D3A34" strokeWidth="0.8" />
        <path d="M148 226 L166 244 L174 232 L156 212 Z" fill="url(#darkCase)" stroke="#3D3A34" strokeWidth="0.8" />
        <path d="M252 226 L234 244 L226 232 L244 212 Z" fill="url(#darkCase)" stroke="#3D3A34" strokeWidth="0.8" />

        {/* Crown */}
        <rect x="292" y="139" width="11" height="22" rx="2" fill="url(#goldBezel)" />
        <line x1="296" y1="142" x2="296" y2="158" stroke="#6B5121" strokeWidth="1" />
        <line x1="299" y1="142" x2="299" y2="158" stroke="#6B5121" strokeWidth="1" />

        {/* Outer Dark PVD Case */}
        <circle cx="200" cy="150" r="94" fill="url(#darkCase)" stroke="#3F3C36" strokeWidth="1.2" />
        {/* Champagne Gold Bezel */}
        <circle cx="200" cy="150" r="88" fill="none" stroke="url(#goldBezel)" strokeWidth="4.5" />
        <circle cx="200" cy="150" r="83" fill="url(#dialFace)" stroke="#2E2B25" strokeWidth="1" />

        {/* Minute Chapter Ring */}
        {minuteTicks.map((angle) => (
          <line
            key={angle}
            x1="200"
            y1="72"
            x2="200"
            y2={angle % 30 === 0 ? '78' : '75'}
            stroke="#C8A96A"
            strokeWidth={angle % 30 === 0 ? '1.4' : '0.6'}
            opacity={angle % 30 === 0 ? '0.9' : '0.45'}
            transform={`rotate(${angle} 200 150)`}
          />
        ))}

        {/* Applied Gold Baton Indices */}
        {hourTicks.map((angle) => (
          <rect
            key={angle}
            x={angle === 0 ? '197.5' : '198.2'}
            y="81"
            width={angle === 0 ? '5' : '3.6'}
            height="12"
            rx="0.8"
            fill="url(#goldBezel)"
            transform={`rotate(${angle} 200 150)`}
          />
        ))}

        {/* Open-Heart Balance Wheel Aperture at 6 o'clock */}
        <circle cx="200" cy="186" r="21" fill="#0B0B0A" stroke="#8C6D32" strokeWidth="1.2" />
        <circle cx="200" cy="186" r="14" fill="none" stroke="url(#goldBezel)" strokeWidth="1.6" />
        <line x1="186" y1="186" x2="214" y2="186" stroke="#C8A96A" strokeWidth="1.2" />
        <line x1="200" y1="172" x2="200" y2="200" stroke="#C8A96A" strokeWidth="1.2" />
        <circle cx="200" cy="186" r="3.2" fill="#9E2A3B" stroke="#E4C98A" strokeWidth="0.8" />
        {/* Balance Bridge */}
        <path d="M178 186 Q200 176 222 186" stroke="#57534A" strokeWidth="2.5" fill="none" />

        {/* Subtle Inner Guilloche Ring */}
        <circle cx="200" cy="150" r="52" fill="none" stroke="#2D2B26" strokeWidth="0.8" />

        {/* Minimal Brand Mark on Dial */}
        <text
          x="200"
          y="122"
          textAnchor="middle"
          fill="#C8A96A"
          fontSize="7"
          letterSpacing="2.4"
          fontFamily="Georgia, serif"
        >
          CHRONO LUXE
        </text>
        <text
          x="200"
          y="131"
          textAnchor="middle"
          fill="#8E897E"
          fontSize="4.6"
          letterSpacing="1.6"
        >
          AUTOMATIC
        </text>

        {/* Dauphine Hour Hand */}
        <polygon points="200,104 204,150 200,158 196,150" fill="url(#goldBezel)" transform="rotate(-55 200 150)" />
        {/* Dauphine Minute Hand */}
        <polygon points="200,86 203.2,150 200,160 196.8,150" fill="#F2ECE0" transform="rotate(62 200 150)" />
        {/* Sweeping Seconds Hand */}
        <line x1="200" y1="168" x2="200" y2="79" stroke="#C8A96A" strokeWidth="1" transform="rotate(148 200 150)" />

        {/* Center Pinion */}
        <circle cx="200" cy="150" r="4" fill="url(#goldBezel)" stroke="#141413" strokeWidth="1" />

        {/* Sapphire Crystal Reflection */}
        <circle cx="200" cy="150" r="83" fill="url(#crystalGlint)" pointerEvents="none" />
      </svg>
    </div>
  );
}
