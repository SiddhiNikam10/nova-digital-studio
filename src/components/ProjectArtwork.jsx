/**
 * Original SVG + Editorial Artwork Compositions for each Concept Case Study.
 * Zero external image dependencies = instant loading, crisp scaling, and zero broken links.
 */

export function ProjectArtwork({ type, title }) {
  switch (type) {
    case 'aurel':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} botanical skincare storefront preview illustration`}
          style={{ width: '100%', height: '100%', background: '#11140E' }}
        >
          <defs>
            <linearGradient id="aurelBottle" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2A2F24" />
              <stop offset="100%" stopColor="#171A14" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="#11140E" />
          <path d="M0 100 H800 M0 400 H800 M240 0 V500 M560 0 V500" stroke="#242A1E" strokeWidth="1" />
          <circle cx="400" cy="250" r="165" fill="none" stroke="#2E3626" strokeWidth="1.5" />
          {/* Minimalist Bottle Silhouette */}
          <rect x="345" y="135" width="110" height="230" rx="18" fill="url(#aurelBottle)" stroke="#48543B" strokeWidth="1.5" />
          <rect x="372" y="95" width="56" height="40" rx="6" fill="#C6F432" />
          <rect x="364" y="195" width="72" height="96" rx="4" fill="#F5F5F0" />
          <text x="400" y="232" textAnchor="middle" fill="#080808" fontSize="14" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
            AUREL
          </text>
          <text x="400" y="252" textAnchor="middle" fill="#4A4A46" fontSize="9" fontFamily="JetBrains Mono, monospace">
            SERUM 04
          </text>
          <line x1="378" y1="268" x2="422" y2="268" stroke="#080808" strokeWidth="1" />
          <text x="72" y="72" fill="#A3A3A3" fontSize="12" fontFamily="JetBrains Mono, monospace">
            01 / BOTANICAL FORMULATION
          </text>
          <rect x="590" y="340" width="140" height="44" rx="22" fill="#C6F432" />
          <text x="660" y="367" textAnchor="middle" fill="#080808" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ADD TO BAG
          </text>
        </svg>
      );

    case 'vertex':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} SaaS analytics dashboard preview illustration`}
          style={{ width: '100%', height: '100%', background: '#0B0E14' }}
        >
          <rect width="800" height="500" fill="#0B0E14" />
          <rect x="44" y="42" width="712" height="416" rx="16" fill="#131822" stroke="#263042" strokeWidth="1.5" />
          <line x1="44" y1="96" x2="756" y2="96" stroke="#263042" strokeWidth="1" />
          <circle cx="76" cy="69" r="6" fill="#C6F432" />
          <text x="96" y="74" fill="#F5F5F0" fontSize="13" fontFamily="JetBrains Mono, monospace">
            VERTEX // TELEMETRY CONSOLE
          </text>
          {/* KPI Tiles */}
          <rect x="70" y="122" width="205" height="86" rx="10" fill="#0E121A" stroke="#232C3D" />
          <text x="88" y="150" fill="#7D8BA1" fontSize="11" fontFamily="JetBrains Mono, monospace">P95 LATENCY</text>
          <text x="88" y="186" fill="#C6F432" fontSize="26" fontFamily="Space Grotesk, sans-serif" fontWeight="700">42 ms</text>
          <rect x="297" y="122" width="205" height="86" rx="10" fill="#0E121A" stroke="#232C3D" />
          <text x="315" y="150" fill="#7D8BA1" fontSize="11" fontFamily="JetBrains Mono, monospace">ACTIVE NODES</text>
          <text x="315" y="186" fill="#F5F5F0" fontSize="26" fontFamily="Space Grotesk, sans-serif" fontWeight="700">128</text>
          <rect x="524" y="122" width="206" height="86" rx="10" fill="#0E121A" stroke="#232C3D" />
          <text x="542" y="150" fill="#7D8BA1" fontSize="11" fontFamily="JetBrains Mono, monospace">THROUGHPUT</text>
          <text x="542" y="186" fill="#7DD3FC" fontSize="26" fontFamily="Space Grotesk, sans-serif" fontWeight="700">99.9%</text>
          {/* Chart Area */}
          <rect x="70" y="230" width="660" height="198" rx="10" fill="#0E121A" stroke="#232C3D" />
          <path d="M98 370 L180 342 L265 355 L350 296 L435 314 L520 264 L605 278 L700 245" fill="none" stroke="#C6F432" strokeWidth="3" />
          <path d="M98 395 L180 385 L265 388 L350 356 L435 362 L520 330 L605 340 L700 315" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="520" cy="264" r="6" fill="#C6F432" />
          <circle cx="700" cy="245" r="6" fill="#C6F432" />
        </svg>
      );

    case 'monochrome':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} architectural photography portfolio preview illustration`}
          style={{ width: '100%', height: '100%', background: '#090909' }}
        >
          <rect width="800" height="500" fill="#090909" />
          {/* Editorial Swiss Grid Plates */}
          <rect x="52" y="48" width="320" height="404" fill="#171717" stroke="#303030" />
          <polygon points="52,452 215,170 372,452" fill="#2B2B2B" />
          <polygon points="180,452 290,250 372,452" fill="#E5E5E0" opacity="0.88" />
          <rect x="404" y="48" width="344" height="190" fill="#141414" stroke="#303030" />
          <circle cx="576" cy="143" r="62" fill="#F5F5F0" />
          <circle cx="604" cy="143" r="46" fill="#141414" />
          <rect x="404" y="262" width="344" height="190" fill="#111111" stroke="#303030" />
          <text x="434" y="324" fill="#F5F5F0" fontSize="28" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
            PLATE 014
          </text>
          <text x="434" y="356" fill="#A3A3A3" fontSize="12" fontFamily="JetBrains Mono, monospace">
            BRUTALIST CONCRETE STUDY · 35MM
          </text>
          <line x1="434" y1="396" x2="718" y2="396" stroke="#333333" />
          <text x="434" y="424" fill="#C6F432" fontSize="11" fontFamily="JetBrains Mono, monospace">
            ARCHIVE INDEX →
          </text>
        </svg>
      );

    case 'earthform':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} sustainable lifestyle brand website preview illustration`}
          style={{ width: '100%', height: '100%', background: '#12140F' }}
        >
          <rect width="800" height="500" fill="#12140F" />
          <rect x="48" y="48" width="704" height="404" rx="22" fill="#1A1E15" stroke="#2E3526" strokeWidth="1.5" />
          <circle cx="240" cy="250" r="126" fill="#242B1D" stroke="#4D5C3B" strokeWidth="1.5" />
          <path d="M160 285 Q240 140 320 285 Z" fill="#C6F432" opacity="0.9" />
          <circle cx="240" cy="200" r="24" fill="#12140F" />
          <text x="410" y="156" fill="#C6F432" fontSize="12" fontFamily="JetBrains Mono, monospace">
            CIRCULAR MATERIAL SPEC
          </text>
          <text x="410" y="206" fill="#F5F5F0" fontSize="34" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
            EARTHFORM
          </text>
          <rect x="410" y="236" width="290" height="1" fill="#323B29" />
          <text x="410" y="272" fill="#B8C4A9" fontSize="13" fontFamily="Inter, sans-serif">
            Low-impact architectural composites
          </text>
          <rect x="410" y="308" width="136" height="42" rx="8" fill="#262E1E" stroke="#4A583A" />
          <text x="478" y="334" textAnchor="middle" fill="#F5F5F0" fontSize="12" fontFamily="JetBrains Mono, monospace">
            HEMP-LIME
          </text>
          <rect x="560" y="308" width="136" height="42" rx="8" fill="#262E1E" stroke="#4A583A" />
          <text x="628" y="334" textAnchor="middle" fill="#F5F5F0" fontSize="12" fontFamily="JetBrains Mono, monospace">
            MYCELIUM
          </text>
        </svg>
      );

    case 'velocity':
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} fitness and sports club website preview illustration`}
          style={{ width: '100%', height: '100%', background: '#0A0A0C' }}
        >
          <rect width="800" height="500" fill="#0A0A0C" />
          {/* Diagonal Kinetic Track Geometry */}
          <g stroke="#222229" strokeWidth="1.5">
            <line x1="-40" y1="420" x2="420" y2="-40" />
            <line x1="60" y1="520" x2="560" y2="20" />
            <line x1="180" y1="540" x2="700" y2="20" />
            <line x1="300" y1="540" x2="820" y2="20" />
          </g>
          <polygon points="120,375 340,125 460,125 240,375" fill="#C6F432" />
          <polygon points="315,375 535,125 605,125 385,375" fill="#F5F5F0" opacity="0.92" />
          <rect x="480" y="328" width="256" height="106" rx="14" fill="#141418" stroke="#2D2D36" />
          <text x="506" y="366" fill="#A3A3A3" fontSize="11" fontFamily="JetBrains Mono, monospace">
            TEMPO TRACK · SESSION 08
          </text>
          <text x="506" y="404" fill="#F5F5F0" fontSize="24" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
            04:15 / KM
          </text>
        </svg>
      );

    case 'orbit':
    default:
      return (
        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label={`${title} technology startup landing page preview illustration`}
          style={{ width: '100%', height: '100%', background: '#080B0E' }}
        >
          <rect width="800" height="500" fill="#080B0E" />
          <circle cx="400" cy="250" r="195" fill="none" stroke="#1E2833" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="400" cy="250" r="132" fill="none" stroke="#2B3A4A" strokeWidth="1.5" />
          <ellipse cx="400" cy="250" rx="260" ry="92" transform="rotate(-18 400 250)" fill="none" stroke="#C6F432" strokeWidth="1.75" opacity="0.85" />
          <circle cx="400" cy="250" r="46" fill="#121820" stroke="#C6F432" strokeWidth="2" />
          <circle cx="400" cy="250" r="14" fill="#C6F432" />
          <circle cx="634" cy="176" r="10" fill="#F5F5F0" />
          <circle cx="176" cy="316" r="10" fill="#C6F432" />
          <rect x="46" y="44" width="220" height="34" rx="17" fill="#121820" stroke="#263240" />
          <text x="156" y="65" textAnchor="middle" fill="#C6F432" fontSize="11" fontFamily="JetBrains Mono, monospace">
            EDGE MESH · ACTIVE
          </text>
          <text x="400" y="458" textAnchor="middle" fill="#94A3B8" fontSize="12" fontFamily="JetBrains Mono, monospace">
            DISTRIBUTED COMPUTE TOPOLOGY
          </text>
        </svg>
      );
  }
}
