import React from 'react';
import { ScenarioVisualId } from '../types';
import { SwedishSignSvg } from './SwedishSignSvg';

interface ScenarioDiagramSvgProps {
  visualId: ScenarioVisualId;
}

export const ScenarioDiagramSvg: React.FC<ScenarioDiagramSvgProps> = ({ visualId }) => {
  // Sign-based questions reuse SwedishSignSvg inside a clean stage
  if (visualId.startsWith('sign-')) {
    const signMap: Record<string, { id: string; caption: string }> = {
      'sign-vajningsplikt': { id: 'B1', caption: '现场道路标志示意图' },
      'sign-stopplikt': { id: 'B2', caption: '现场道路标志示意图' },
      'sign-huvudled': { id: 'B4', caption: '当前道路标志示意图' },
      'sign-forbjuden-infart': { id: 'C1', caption: '前方入口标志示意图' },
      'sign-cirkulationsplats': { id: 'D3', caption: '环岛标志示意图' },
      'sign-gangfartsomrade': { id: 'E9', caption: '区域入口标志示意图' },
      'sign-miljozon': { id: 'E22', caption: '环保区标志示意图' },
      'sign-datumparkering': { id: 'T6', caption: '附加时段牌示例' },
      'sign-motesforetrade': { id: 'B6', caption: '窄路会车标志示意图' },
      'sign-kurva': { id: 'A1', caption: '前方危险弯道标志示意图' },
      'sign-vilt': { id: 'A19', caption: '野生动物警告标志示意图' },
      'sign-vagarbete': { id: 'A20', caption: '道路施工警告标志示意图' },
      'sign-vagkorsning': { id: 'A28', caption: '交叉路口警告标志示意图' },
      'sign-overgangsstalle': { id: 'A11', caption: '前方斑马线警告标志示意图' },
      'sign-forbud-fordon': { id: 'C2', caption: '禁止车辆通行标志示意图' },
      'sign-omkorning': { id: 'C27', caption: '禁止超车标志示意图' },
      'sign-hastighet50': { id: 'C31', caption: '最高限速标志示意图' },
      'sign-parkering-forbud': { id: 'C35', caption: '禁止停放标志示意图' },
      'sign-stanna-forbud': { id: 'C39', caption: '禁止停车与停放标志示意图' },
      'sign-rakt-fram': { id: 'D1', caption: '强制直行标志示意图' },
      'sign-motorvag': { id: 'E1', caption: '高速公路标志示意图' },
      'sign-stracka': { id: 'T1', caption: '路段范围附加牌示意图' },
    };
    const info = signMap[visualId] ?? { id: 'B1', caption: '标志示意图' };
    return (
      <div className="scenario-visual-box sign-stage">
        <SwedishSignSvg signId={info.id} size={96} />
        <span className="visual-caption">{info.caption}</span>
      </div>
    );
  }

  return (
    <div className="scenario-visual-box">
      {renderScenarioSvg(visualId)}
    </div>
  );
};

function renderScenarioSvg(visualId: ScenarioVisualId) {
  switch (visualId) {
    case 'hogerregeln-4way':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="无信号灯十字路口情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          {/* Roads */}
          <rect x="135" y="0" width="90" height="190" fill="#475569" />
          <rect x="0" y="55" width="360" height="80" fill="#475569" />
          {/* Center dashed lines */}
          <line x1="180" y1="6" x2="180" y2="52" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
          <line x1="180" y1="138" x2="180" y2="184" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
          <line x1="6" y1="95" x2="132" y2="95" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
          <line x1="228" y1="95" x2="354" y2="95" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
          {/* Your car (blue) coming from bottom */}
          <rect x="188" y="142" width="24" height="38" rx="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="200" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你</text>
          <path d="M200,136 L200,115" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <polygon points="200,108 194,118 206,118" fill="#93C5FD" />
          {/* Car B (red) coming from right */}
          <rect x="255" y="65" width="38" height="24" rx="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
          <text x="274" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">车B</text>
          <path d="M248,77 L225,77" stroke="#FCA5A5" strokeWidth="3" strokeLinecap="round" />
          <polygon points="218,77 228,71 228,83" fill="#FCA5A5" />
          {/* Label */}
          <rect x="12" y="10" width="114" height="24" rx="6" fill="#0F172A" opacity="0.82" />
          <text x="69" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="11">无标志 · 无信号灯</text>
        </svg>
      );

    case 'utfartsregeln-parking':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="停车场出口情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          {/* Main road */}
          <rect x="0" y="25" width="360" height="72" fill="#475569" />
          <line x1="8" y1="61" x2="352" y2="61" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="10 8" />
          {/* Sidewalk / curb */}
          <rect x="0" y="97" width="135" height="12" fill="#CBD5E1" />
          <rect x="225" y="97" width="135" height="12" fill="#CBD5E1" />
          {/* Parking area */}
          <rect x="105" y="109" width="150" height="81" fill="#64748B" />
          <rect x="14" y="118" width="76" height="28" rx="6" fill="#005293" />
          <text x="52" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold">P 停车场</text>
          {/* Your car exiting parking */}
          <rect x="186" y="128" width="26" height="42" rx="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="199" y="153" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你</text>
          <path d="M199,122 L199,104" stroke="#93C5FD" strokeWidth="3" />
          <polygon points="199,98 193,108 205,108" fill="#93C5FD" />
          {/* Car A coming from left on main road */}
          <rect x="48" y="68" width="42" height="22" rx="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
          <text x="69" y="83" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="bold">主路车</text>
          <path d="M96,79 L126,79" stroke="#FDE68A" strokeWidth="3" />
          <polygon points="134,79 124,73 124,85" fill="#FDE68A" />
        </svg>
      );

    case 'roundabout-exit':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="环岛行驶与出环情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          {/* Roads */}
          <rect x="145" y="0" width="70" height="190" fill="#475569" />
          <rect x="0" y="60" width="360" height="70" fill="#475569" />
          {/* Roundabout outer and center island */}
          <circle cx="180" cy="95" r="64" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="180" cy="95" r="44" fill="none" stroke="#F8FAFC" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="180" cy="95" r="24" fill="#16A34A" stroke="#FFFFFF" strokeWidth="3" />
          {/* Your car inside roundabout preparing to exit right/east */}
          <rect x="206" y="102" width="28" height="18" rx="4" transform="rotate(-25 220 111)" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="220" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">你</text>
          {/* Exit arrow to east */}
          <path d="M235,104 L288,104" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="296,104 284,97 284,111" fill="#FACC15" />
          <text x="275" y="88" textAnchor="middle" fill="#FEF08A" fontSize="11" fontWeight="bold">即将出环</text>
        </svg>
      );

    case 'crosswalk-parking-10m':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="人行横道前后停车距离情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          <rect x="0" y="45" width="360" height="100" fill="#475569" />
          <line x1="8" y1="95" x2="352" y2="95" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 8" />
          {/* Crosswalk */}
          {[52, 68, 84, 100, 116, 132].map((y) => (
            <rect key={y} x="165" y={y} width="32" height="9" fill="#FFFFFF" />
          ))}
          {/* Direction arrow */}
          <path d="M25,120 L70,120" stroke="#93C5FD" strokeWidth="3" />
          <polygon points="78,120 68,114 68,126" fill="#93C5FD" />
          <text x="48" y="138" textAnchor="middle" fill="#E2E8F0" fontSize="10">行进方向</text>
          {/* Zone A (6m before crosswalk) */}
          <rect x="92" y="114" width="44" height="22" rx="4" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
          <text x="114" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">车A(前6m)</text>
          {/* Zone B (immediately after crosswalk) */}
          <rect x="214" y="114" width="48" height="22" rx="4" fill="#22C55E" stroke="#FFFFFF" strokeWidth="2" />
          <text x="238" y="129" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">车B(后2m)</text>
          <rect x="12" y="10" width="160" height="24" rx="6" fill="#0F172A" opacity="0.82" />
          <text x="92" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="11">单向车道边 · 无其他禁停牌</text>
        </svg>
      );

    case 'busstop-parking':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="公交车站停车规则情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          <rect x="0" y="45" width="360" height="95" fill="#475569" />
          {/* Yellow bus stop curb marking */}
          <line x1="65" y1="136" x2="275" y2="136" stroke="#FACC15" strokeWidth="5" strokeDasharray="10 6" />
          {/* Bus stop post */}
          <rect x="210" y="145" width="6" height="32" fill="#334155" />
          <rect x="197" y="145" width="32" height="18" rx="3" fill="#005293" />
          <text x="213" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">BUS</text>
          {/* Distance markers */}
          <text x="138" y="156" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="bold">← 站牌前 20m →</text>
          <text x="255" y="156" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="bold">后 5m</text>
          {/* Your car stopping briefly */}
          <rect x="120" y="110" width="44" height="22" rx="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="142" y="125" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你的车</text>
        </svg>
      );

    case 'overtaking-hill':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="坡顶视野受阻超车情景图">
          <rect width="360" height="190" rx="10" fill="#BAE6FD" />
          {/* Hill profile */}
          <path d="M0,150 Q180,55 360,150 L360,190 L0,190 Z" fill="#475569" />
          <path d="M0,150 Q180,55 360,150" fill="none" stroke="#FACC15" strokeWidth="3" />
          {/* Tractor ahead */}
          <rect x="138" y="83" width="34" height="22" rx="4" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="155" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">慢车</text>
          {/* Your car behind */}
          <rect x="74" y="102" width="36" height="18" rx="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="92" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">你</text>
          {/* Sight blocked question mark */}
          <circle cx="245" cy="96" r="16" fill="#EF4444" opacity="0.9" />
          <text x="245" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">?</text>
          <text x="245" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">坡顶盲区</text>
        </svg>
      );

    case 'night-meeting-lights':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="夜间会车灯光切换情景图">
          <rect width="360" height="190" rx="10" fill="#0F172A" />
          <rect x="0" y="65" width="360" height="80" fill="#1E293B" />
          <line x1="8" y1="105" x2="352" y2="105" stroke="#64748B" strokeWidth="2" strokeDasharray="10 8" />
          {/* Light beams */}
          <polygon points="105,123 190,108 190,138" fill="#FEF08A" opacity="0.35" />
          <polygon points="255,87 170,72 170,102" fill="#FEF08A" opacity="0.35" />
          {/* Your car */}
          <rect x="65" y="114" width="42" height="20" rx="4" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="86" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你</text>
          {/* Oncoming car */}
          <rect x="252" y="76" width="42" height="20" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="273" y="90" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="bold">对向车</text>
          <text x="180" y="34" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="bold">无路灯乡村公路 · 夜间会车</text>
        </svg>
      );

    case 'wildlife-dusk':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="黄昏森林路野生动物情景图">
          <rect width="360" height="190" rx="10" fill="#1E293B" />
          {/* Forest silhouette */}
          <polygon points="20,115 35,65 50,115" fill="#14532D" />
          <polygon points="55,115 74,55 93,115" fill="#166534" />
          <polygon points="280,115 300,60 320,115" fill="#14532D" />
          {/* Road */}
          <rect x="0" y="115" width="360" height="75" fill="#334155" />
          {/* Deer */}
          <circle cx="195" cy="96" r="8" fill="#B45309" />
          <rect x="192" y="102" width="16" height="10" rx="3" fill="#B45309" />
          <text x="200" y="80" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold">狍子刚刚穿过</text>
          {/* Car */}
          <rect x="52" y="138" width="44" height="22" rx="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="74" y="153" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你的车</text>
        </svg>
      );

    case 'winter-braking-4x':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="冬季冰面与车速制动距离图">
          <rect width="360" height="190" rx="10" fill="#E0F2FE" />
          <rect x="20" y="34" width="320" height="52" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <text x="36" y="65" fill="#0369A1" fontSize="13" fontWeight="bold">30 km/h → 制动距离约 4.5 m（干燥）</text>
          <rect x="20" y="104" width="320" height="52" rx="8" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
          <text x="36" y="135" fill="#B91C1C" fontSize="13" fontWeight="bold">60 km/h（车速×2）→ 制动距离 = ?</text>
        </svg>
      );

    case 'motorway-merge':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="高速公路加速道汇入情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          <rect x="0" y="35" width="360" height="75" fill="#475569" />
          <line x1="8" y1="72" x2="352" y2="72" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 8" />
          {/* Acceleration lane */}
          <polygon points="40,160 220,110 220,145 40,185" fill="#475569" />
          <line x1="120" y1="110" x2="215" y2="110" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 6" />
          {/* Truck on motorway */}
          <rect x="130" y="82" width="54" height="22" rx="3" fill="#EA580C" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="157" y="97" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="bold">主线货车</text>
          {/* Your car on merge lane */}
          <rect x="65" y="142" width="38" height="20" rx="4" transform="rotate(-14 84 152)" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="84" y="156" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你</text>
          <text x="180" y="22" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">高速公路加速道汇入（110 km/h 路段）</text>
        </svg>
      );

    case 'cyclist-right-turn':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="右转与直行自行车盲区情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          <rect x="60" y="0" width="160" height="190" fill="#475569" />
          <rect x="180" y="55" width="180" height="70" fill="#475569" />
          {/* Bike lane */}
          <rect x="188" y="0" width="28" height="190" fill="#0F766E" opacity="0.85" />
          {/* Your car turning right */}
          <rect x="142" y="122" width="24" height="40" rx="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="154" y="146" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你</text>
          <path d="M154,118 Q154,90 212,90" fill="none" stroke="#93C5FD" strokeWidth="3" />
          <polygon points="222,90 210,84 210,96" fill="#93C5FD" />
          {/* Cyclist going straight */}
          <circle cx="202" cy="148" r="8" fill="#FACC15" stroke="#111827" strokeWidth="2" />
          <path d="M202,136 L202,65" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="5 4" />
          <polygon points="202,56 196,66 208,66" fill="#FDE047" />
          <text x="275" y="155" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="bold">直行自行车在右后侧</text>
        </svg>
      );

    case 'automat-slope-b':
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="自动挡长下坡控速情景图">
          <rect width="360" height="190" rx="10" fill="#E0F2FE" />
          <path d="M0,45 L360,165 L360,190 L0,190 Z" fill="#475569" />
          {/* Car going downhill */}
          <rect x="108" y="64" width="44" height="22" rx="5" transform="rotate(18 130 75)" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="130" y="79" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">自动挡</text>
          <rect x="200" y="34" width="142" height="44" rx="8" fill="#0F172A" opacity="0.88" />
          <text x="271" y="54" textAnchor="middle" fill="#FECC02" fontSize="12" fontWeight="bold">连续下坡 8% · 3 km</text>
          <text x="271" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10">P · R · N · D · B</text>
        </svg>
      );

    case 'schoolbus-children':
    default:
      return (
        <svg viewBox="0 0 360 190" className="scenario-svg" aria-label="校车停靠闪烁警示灯情景图">
          <rect width="360" height="190" rx="10" fill="#E2E8F0" />
          <rect x="0" y="50" width="360" height="90" fill="#475569" />
          <line x1="8" y1="95" x2="352" y2="95" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="10 8" />
          {/* School bus */}
          <rect x="175" y="102" width="84" height="30" rx="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
          <text x="217" y="121" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="bold">SKOLSKJUTS 校车</text>
          <circle cx="179" cy="106" r="4" fill="#EF4444" />
          <circle cx="255" cy="106" r="4" fill="#EF4444" />
          {/* Your car approaching from behind */}
          <rect x="65" y="108" width="42" height="22" rx="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
          <text x="86" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="bold">你</text>
          <text x="180" y="30" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">校车闪烁警示灯停靠在路边</text>
        </svg>
      );
  }
}
