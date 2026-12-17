import React from 'react';

interface SwedishSignSvgProps {
  signId: string;
  size?: number;
}

export const SwedishSignSvg: React.FC<SwedishSignSvgProps> = ({ signId, size = 76 }) => {
  const s = size;
  switch (signId) {
    case 'A1':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Varning för farlig kurva">
          <polygon points="50,8 93,86 7,86" fill="#FECC02" stroke="#D12026" strokeWidth="9" strokeLinejoin="round" />
          <path d="M40,74 L40,58 Q40,46 58,36" fill="none" stroke="#111827" strokeWidth="7" strokeLinecap="round" />
          <polygon points="64,31 50,31 58,44" fill="#111827" />
        </svg>
      );
    case 'A19':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Varning för vilt">
          <polygon points="50,8 93,86 7,86" fill="#FECC02" stroke="#D12026" strokeWidth="9" strokeLinejoin="round" />
          <path
            d="M36,75 L38,61 L30,57 L29,51 L37,48 L43,40 L40,33 L45,35 L48,30 L50,37 L55,44 L65,48 L67,58 L64,75 M46,61 L46,75 M58,61 L58,75"
            fill="#111827"
            stroke="#111827"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'A20':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Varning för vägarbete">
          <polygon points="50,8 93,86 7,86" fill="#FECC02" stroke="#D12026" strokeWidth="9" strokeLinejoin="round" />
          <circle cx="48" cy="40" r="4.5" fill="#111827" />
          <path d="M45,46 L37,62 L44,75 M48,48 L56,64 L66,75 M36,56 L58,68" stroke="#111827" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <polygon points="56,77 73,77 65,67" fill="#111827" />
        </svg>
      );
    case 'A28':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Varning för vägkorsning">
          <polygon points="50,8 93,86 7,86" fill="#FECC02" stroke="#D12026" strokeWidth="9" strokeLinejoin="round" />
          <rect x="46" y="40" width="8" height="36" fill="#111827" rx="1" />
          <rect x="32" y="54" width="36" height="8" fill="#111827" rx="1" />
        </svg>
      );
    case 'A11':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Varning för övergångsställe">
          <polygon points="50,8 93,86 7,86" fill="#FECC02" stroke="#D12026" strokeWidth="9" strokeLinejoin="round" />
          <circle cx="51" cy="37" r="4" fill="#111827" />
          <path d="M51,43 L44,58 L39,69 M51,46 L59,56 L61,69" stroke="#111827" strokeWidth="4" strokeLinecap="round" fill="none" />
          <rect x="28" y="72" width="10" height="4" fill="#111827" />
          <rect x="45" y="72" width="10" height="4" fill="#111827" />
          <rect x="62" y="72" width="10" height="4" fill="#111827" />
        </svg>
      );
    case 'B1':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Väjningsplikt">
          <polygon points="50,90 93,14 7,14" fill="#FECC02" stroke="#D12026" strokeWidth="9" strokeLinejoin="round" />
        </svg>
      );
    case 'B2':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Stopplikt">
          <polygon
            points="31,7 69,7 93,31 93,69 69,93 31,93 7,69 7,31"
            fill="#D12026"
            stroke="#FFFFFF"
            strokeWidth="4"
          />
          <polygon
            points="33,11 67,11 89,33 89,67 67,89 33,89 11,67 11,33"
            fill="none"
            stroke="#D12026"
            strokeWidth="2"
          />
          <text x="50" y="59" textAnchor="middle" fill="#FFFFFF" fontWeight="900" fontSize="25" fontFamily="Arial, sans-serif">
            STOP
          </text>
        </svg>
      );
    case 'B4':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Huvudled">
          <polygon points="50,6 94,50 50,94 6,50" fill="#FFFFFF" stroke="#111827" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="50,21 79,50 50,79 21,50" fill="#FECC02" stroke="#111827" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'B6':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Väjningsplikt mot mötande trafik">
          <circle cx="50" cy="50" r="42" fill="#FFFFFF" stroke="#D12026" strokeWidth="9" />
          <path d="M37,72 L37,35" stroke="#D12026" strokeWidth="8" strokeLinecap="round" />
          <polygon points="37,24 27,39 47,39" fill="#D12026" />
          <path d="M63,28 L63,65" stroke="#111827" strokeWidth="8" strokeLinecap="round" />
          <polygon points="63,76 53,61 73,61" fill="#111827" />
        </svg>
      );
    case 'C1':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Förbud mot infart med fordon">
          <circle cx="50" cy="50" r="43" fill="#D12026" />
          <rect x="17" y="42" width="66" height="16" rx="2" fill="#FECC02" />
        </svg>
      );
    case 'C2':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Förbud mot trafik med fordon">
          <circle cx="50" cy="50" r="41" fill="#FECC02" stroke="#D12026" strokeWidth="10" />
        </svg>
      );
    case 'C27':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Förbud mot omkörning">
          <circle cx="50" cy="50" r="41" fill="#FECC02" stroke="#D12026" strokeWidth="10" />
          <rect x="24" y="38" width="22" height="24" rx="5" fill="#D12026" />
          <rect x="54" y="38" width="22" height="24" rx="5" fill="#111827" />
        </svg>
      );
    case 'C31':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Begränsad hastighet 50">
          <circle cx="50" cy="50" r="41" fill="#FECC02" stroke="#D12026" strokeWidth="10" />
          <text x="50" y="61" textAnchor="middle" fill="#111827" fontWeight="900" fontSize="34" fontFamily="Arial, sans-serif">
            50
          </text>
        </svg>
      );
    case 'C35':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Förbud mot att parkera fordon">
          <circle cx="50" cy="50" r="41" fill="#005293" stroke="#D12026" strokeWidth="10" />
          <line x1="23" y1="23" x2="77" y2="77" stroke="#D12026" strokeWidth="10" />
        </svg>
      );
    case 'C39':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Förbud mot att stanna och parkera">
          <circle cx="50" cy="50" r="41" fill="#005293" stroke="#D12026" strokeWidth="10" />
          <line x1="23" y1="23" x2="77" y2="77" stroke="#D12026" strokeWidth="10" />
          <line x1="77" y1="23" x2="23" y2="77" stroke="#D12026" strokeWidth="10" />
        </svg>
      );
    case 'D1':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Påbjuden körriktning rakt fram">
          <circle cx="50" cy="50" r="43" fill="#005293" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M50,76 L50,30" stroke="#FFFFFF" strokeWidth="11" strokeLinecap="round" />
          <polygon points="50,18 33,40 67,40" fill="#FFFFFF" />
        </svg>
      );
    case 'D3':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Cirkulationsplats">
          <circle cx="50" cy="50" r="43" fill="#005293" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="50" cy="50" r="24" fill="none" stroke="#FFFFFF" strokeWidth="7" strokeDasharray="34 16" />
          <polygon points="50,20 62,27 52,33" fill="#FFFFFF" />
          <polygon points="73,62 63,71 61,59" fill="#FFFFFF" />
          <polygon points="27,60 27,47 37,54" fill="#FFFFFF" />
        </svg>
      );
    case 'E1':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Motorväg">
          <rect x="8" y="10" width="84" height="80" rx="8" fill="#007A3D" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="26,80 42,26 47,26 39,80" fill="#FFFFFF" />
          <polygon points="74,80 58,26 53,26 61,80" fill="#FFFFFF" />
          <rect x="18" y="45" width="64" height="7" fill="#FFFFFF" />
          <line x1="50" y1="30" x2="50" y2="78" stroke="#007A3D" strokeWidth="3" strokeDasharray="6 4" />
        </svg>
      );
    case 'E9':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Gångfartsområde">
          <rect x="8" y="10" width="84" height="80" rx="8" fill="#005293" stroke="#FFFFFF" strokeWidth="3" />
          <polygon points="16,44 30,30 44,44 44,68 16,68" fill="#FFFFFF" />
          <circle cx="56" cy="40" r="5" fill="#FFFFFF" />
          <line x1="56" y1="46" x2="56" y2="72" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
          <rect x="65" y="54" width="20" height="14" rx="4" fill="#FFFFFF" />
        </svg>
      );
    case 'E22':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Miljözon">
          <rect x="8" y="10" width="84" height="80" rx="8" fill="#FFFFFF" stroke="#007A3D" strokeWidth="6" />
          <circle cx="50" cy="44" r="21" fill="#007A3D" />
          <rect x="37" y="40" width="26" height="12" rx="4" fill="#FFFFFF" />
          <text x="50" y="80" textAnchor="middle" fill="#111827" fontWeight="800" fontSize="12" fontFamily="Arial, sans-serif">
            MILJÖZON
          </text>
        </svg>
      );
    case 'T1':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Tilläggstavla sträcka">
          <rect x="10" y="28" width="80" height="44" rx="5" fill="#FECC02" stroke="#D12026" strokeWidth="6" />
          <text x="50" y="56" textAnchor="middle" fill="#111827" fontWeight="900" fontSize="17" fontFamily="Arial, sans-serif">
            ↑ 150 m ↓
          </text>
        </svg>
      );
    case 'T6':
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 100 100" aria-label="Tilläggstavla tidsangivelse">
          <rect x="10" y="18" width="80" height="64" rx="5" fill="#FFFFFF" stroke="#111827" strokeWidth="4" />
          <text x="50" y="39" textAnchor="middle" fill="#111827" fontWeight="800" fontSize="15" fontFamily="Arial, sans-serif">
            8–18
          </text>
          <text x="50" y="56" textAnchor="middle" fill="#111827" fontWeight="800" fontSize="15" fontFamily="Arial, sans-serif">
            (8–15)
          </text>
          <text x="50" y="73" textAnchor="middle" fill="#D12026" fontWeight="800" fontSize="15" fontFamily="Arial, sans-serif">
            8–15
          </text>
        </svg>
      );
  }
};
