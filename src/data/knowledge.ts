import { KnowledgeCategoryId, KnowledgeItem } from '../types';

export interface KnowledgeCategoryMeta {
  id: KnowledgeCategoryId;
  name: string;
  swedishName: string;
  description: string;
  examWeight: string;
  accentColor: string;
}

export const KNOWLEDGE_CATEGORIES: KnowledgeCategoryMeta[] = [
  {
    id: 'automat-b',
    name: '自动挡 B 照与考证规定',
    swedishName: 'Villkor 78 & Körkortsregler',
    description: '聚焦自动挡限制码 78、纯电/混动适用范围、2026最新考证有效期与实习期规则',
    examWeight: '贯穿全卷 · B照核心',
    accentColor: '#005293',
  },
  {
    id: 'trafikregler',
    name: '交通法规与路权规则',
    swedishName: 'Trafikregler',
    description: '右先原则、环岛、让行与停车、超车、限速、停车距离及灯光法规',
    examWeight: '官方占比最高（约 45%–50%）',
    accentColor: '#1d4ed8',
  },
  {
    id: 'vagmarken',
    name: '瑞典道路标志与标线',
    swedishName: 'Vägmärken & Vägmarkeringar',
    description: '警告、让行、禁令、强制、指示、附加牌与路面实线/虚线含义',
    examWeight: '高频必考（含图识标）',
    accentColor: '#b45309',
  },
  {
    id: 'trafiksakerhet',
    name: '交通安全与情景判断',
    swedishName: 'Trafiksäkerhet & Risk',
    description: '反应/制动/停车距离公式、湿滑冰雪、夜间会车、野生动物与弱势群体保护',
    examWeight: '官方重点（约 20%–25%）',
    accentColor: '#0f766e',
  },
  {
    id: 'fordon-miljo',
    name: '车辆知识与环保驾驶',
    swedishName: 'Fordonskännedom & Miljö',
    description: '冬胎/夏胎法定期限与胎纹、ABS/ESC、挂车总重限制、Eco-driving 与环保区',
    examWeight: '约 15%–20%',
    accentColor: '#15803d',
  },
  {
    id: 'personliga',
    name: '个人状态与驾驶责任',
    swedishName: 'Personliga förutsättningar',
    description: '酒驾红线（0.2‰）、疲劳与微睡眠、手持手机禁令、药物与群体压力',
    examWeight: '约 8%–12%',
    accentColor: '#9333ea',
  },
];

export const KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  // ==================== 1. 自动挡 B 驾照与考证规定 ====================
  {
    id: 'ab-1',
    category: 'automat-b',
    title: 'Villkor 78（自动挡限制码）含义与驾驶范围',
    swedishTerm: 'Körkort med villkor 78 (Automatväxlad bil)',
    summary:
      '使用无离合器踏板的自动挡汽车完成 B 照路考后，驾照背面第 12 栏会标注代码 78，限制你仅能驾驶自动挡车辆。',
    keyPoints: [
      '合法可开车辆：所有总重（Totalvikt）不超过 3 500 kg 的自动挡乘用车、轻型货车、纯电动车（Elbil）以及绝大多数插电混动车（Laddhybrid）。',
      '严格禁止：持有 Villkor 78 驾驶手动挡汽车属于违法无证驾驶（Olovlig körning），将面临警方立案、高额罚款及 Transportstyrelsen 吊销/禁考审查。',
      'B 照挂车基础上限：可牵引总重 ≤ 750 kg 的轻型挂车；若挂车 > 750 kg，则汽车总重 + 挂车总重之和不得超过 3 500 kg。',
    ],
    examTip: '理论考试（Kunskapsprov）本身不分手动挡和自动挡，题库与及格标准完全一致（65计分+5测试，52分及格）。',
    automatNote: '纯电动车没有传统离合器踏板，在瑞典法规中天然属于自动挡范畴，Villkor 78 可放心驾驶。',
    officialRef: 'Transportstyrelsen · Villkor på körkortet',
    highFrequency: true,
  },
  {
    id: 'ab-2',
    category: 'automat-b',
    title: '如何取消 Villkor 78（自动挡升手动挡）',
    swedishTerm: 'Ta bort villkor 78',
    summary:
      '若日后想合法驾驶手动挡汽车（非医疗原因导致的自动挡限制），流程比重新考驾照简单得多。',
    keyPoints: [
      '只需在 Trafikverket 预约并完成一次手动挡汽车的路考（Körprov / Uppkörning）。',
      '不需要重新参加理论考试（Kunskapsprov）。',
      '不需要重新申请驾照许可（Körkortstillstånd），Risk 1 与 Risk 2 若仍在有效期内也无需重上。',
      '注：若因身体/医疗原因被施加 Villkor 78，需先联系 Transportstyrelsen 评估医学证明。',
    ],
    examTip: '考点常问“自动挡换手动挡是否需要重考理论”——答案是不需要，只需补考手动挡路考。',
    officialRef: 'Transportstyrelsen · Utöka från automat till manuell',
  },
  {
    id: 'ab-3',
    category: 'automat-b',
    title: '2026 最新考证流程与各项有效期',
    swedishTerm: 'Körkortstillstånd, Riskutbildning & Giltighetstid (2026)',
    summary:
      '了解瑞典 B 照各阶段培训与考试的有效期，避免成绩过期白考。',
    keyPoints: [
      '驾照许可（Körkortstillstånd）：有效期 5 年，到期不可延期，必须重新体检视力与健康申报。',
      '风险培训（Riskettan 理论风险课 & Risktvåan 冰雪滑行实操）：两门单独计算，各自最长有效 5 年直至拿到驾照。',
      '理论考试（Kunskapsprov）新规：自 2026 年 8 月 19 日起通过的 B 照理论成绩有效期由 4 个月延长至 1 年（12个月），须在 1 年内通过路考。',
      '私人陪练新规：自 2026 年 8 月 1 日起取消强制线下陪练课（Handledarkurs），但陪练人（Handledare）仍须经 Transportstyrelsen 审批（年满 24 岁且近 10 年内累计持 B 照满 5 年）。',
    ],
    examTip: '进入考场前，Körkortstillstånd、Risk 1 和 Risk 2 必须全部在系统内处于有效状态。',
    officialRef: 'Trafikverket & Transportstyrelsen · 2026 现行规则',
    highFrequency: true,
  },
  {
    id: 'ab-4',
    category: 'automat-b',
    title: '2 年实习期（Prövotid）的真实含义',
    swedishTerm: 'Prövotid 2 år',
    summary:
      '通过路考取得 B 照后的前 2 年为实习期，重点在于吊销后的“重考代价”不同，而非扣分标准更严。',
    keyPoints: [
      '常见误区澄清：实习期内与老司机适用完全相同的交通法规与吊销标准，并没有“犯小错就吊销”的说法。',
      '真正区别：若普通老司机驾照被短期限吊销，禁驾期满通常可申请补发；但若在 2 年 Prövotid 内被吊销（Återkallelse），必须全部从头重来！',
      '从头重来包括：重新申请 Körkortstillstånd + 重上 Risk 1 & Risk 2 + 重考理论与路考。',
    ],
    examTip: '考题常以“实习期 2 年是否适用更严的交通规则？”设陷阱——正确理解是规则相同，但吊销后必须全部重考。',
    officialRef: 'Transportstyrelsen · Prövotid',
    highFrequency: true,
  },
  {
    id: 'ab-5',
    category: 'automat-b',
    title: '自动挡档位管理、蠕行与下坡制动',
    swedishTerm: 'P-R-N-D-B / Krypkörning / Motorbroms',
    summary:
      '在复杂路况与停车场景中正确操作自动挡（含混动/纯电）能显著提升安全性与环保表现。',
    keyPoints: [
      'P（驻车）、R（倒车）、N（空挡）、D（前进）、B/L（强动能回收或低速发动机制动挡）。',
      '长下坡控速：切勿长时间单靠脚刹（易导致刹车片过热失效），应切换至 B 挡、L 挡或手动降挡模式利用发动机制动/动能回收辅助减速。',
      '低速蠕行（Krypkörning）：在窄路、行人区或泊车时利用松开刹车后的怠速滑行，并用右脚稳控刹车踏板精准控速，避免误踩油门或强行 Kickdown。',
      '冰雪起步防打滑：自动挡在雪地避免猛踩油门触发 Kickdown 突然降挡输出大扭矩，应轻柔给油或启用雪地模式（Snow/Eco）。',
    ],
    automatNote: '停稳后先挂 P 挡并拉好电子手刹（Parkeringsbroms）再松脚刹，防止坡道变速箱锁止机构受力过大。',
    examTip: '下长坡时最佳减速方式永远是“发动机制动/能量回收配合间歇点刹”，而非挂 N 挡滑行。',
    officialRef: 'Trafikverket · Fordonsmanövrering',
  },
  {
    id: 'ab-6',
    category: 'automat-b',
    title: 'Trafikverket 官方机考结构与答题策略',
    swedishTerm: 'Kunskapsprovets upplägg (65 + 5)',
    summary:
      '知己知彼：摸清官方机考的 70 题结构、及格线和五大科目权重。',
    keyPoints: [
      '总题量 70 题 = 65 道计分题（Poänggivande frågor）+ 5 道不计分的官方测试题（Testfrågor）。',
      '考试时长 50 分钟，答对至少 52 道计分题即为通过（GODKÄND），最多允许错 13 道计分题。',
      '测试题随机混入试卷中，考生无法分辨哪 5 题不计分，因此必须认真作答全部 70 题。',
      '不倒扣分：绝不要留空题，不确定时利用排除法与“安全优先”原则作答。',
    ],
    examTip: '情景判断题通常同时考察“观察顺序 + 预判减速 + 路权法规”，选项中“盲目加速抢行”几乎必错。',
    officialRef: 'Trafikverket · Så går kunskapsprovet till',
    highFrequency: true,
  },

  // ==================== 2. 交通法规与路权规则 ====================
  {
    id: 'tr-1',
    category: 'trafikregler',
    title: '右先原则（Högerregeln）与五大例外情形',
    swedishTerm: 'Högerregeln & Undantag',
    summary:
      '在无标志、无信号灯的普通交叉路口，必须让行从右侧驶来的所有车辆（含自行车）。',
    keyPoints: [
      '适用场所：无让行/主干道标志的十字路口、T 型路口、停车场内通道及开阔广场。',
      '五大豁免（右先原则不适用）：① 面对让行标志（Väjningsplikt）或停车标志（Stopplikt）；② 行驶在主干道（Huvudled）上；③ 驶入或处于环岛（Cirkulationsplats）内；④ 信号灯正常工作的路口；⑤ 出口规则（Utfartsregeln）。',
      '左转特别规则（Svängningsregeln）：无论路口是否适用右先，左转时必须让行对向直行车和右转车，且转弯后不得妨碍拟驶入道路上的行人或骑行者。',
    ],
    examTip: 'T 型路口只要没有主干道/让行牌，同样适用右先原则！这是高频失分点。',
    officialRef: 'Trafikförordningen · 3 kap. 18 §',
    highFrequency: true,
  },
  {
    id: 'tr-2',
    category: 'trafikregler',
    title: '出口规则（Utfartsregeln）',
    swedishTerm: 'Utfartsregeln',
    summary:
      '从非普通行车道汇入主路时，对交叉道路上的所有交通（含行人、自行车）均负有全面让行义务。',
    keyPoints: [
      '触发场景：从停车场、加油站、私人院落/车库出口、人行道/非机动车道（Gång-/Cykelbana）、步行街（Gågata）或步行优先区（Gångfartsområde）驶出。',
      '跨越路缘石（Trottoarkant）或未设置主路标志的泥土小路汇入铺装路面，同样适用出口规则。',
      '即使对方从你的左侧驶来，你依然必须让行（此处不适用右先原则）。',
    ],
    examTip: '看到题干出现“从停车场 / 加油站 / Gångfartsområde 驶出”，立刻反应：自己让行所有方向！',
    officialRef: 'Trafikförordningen · 3 kap. 21 §',
    highFrequency: true,
  },
  {
    id: 'tr-3',
    category: 'trafikregler',
    title: '环岛通行与转向灯法规（Cirkulationsplats）',
    swedishTerm: 'Cirkulationsplats & Körriktningsvisare',
    summary:
      '瑞典环岛遵循逆时针绕行，入环让环内，出环必须打右转向灯。',
    keyPoints: [
      '让行义务：驶入环岛前必须让行已在环岛内行驶的所有车辆（从左侧来车）。环岛内不适用右先原则。',
      '入环打灯：法律不强制要求进环岛前打灯（因为只有逆时针一个方向），但变道或出环前必须规范打灯。',
      '出环打灯：无论去往哪个出口（包括直行或第一、二、三出口），驶出环岛时必须打右转向灯（Blinka höger vid utfart），方便后车与等待入环车辆预判。',
      '多车道环岛：直行或右转通常选右侧车道；左转或掉头通常选左侧/内侧车道，出环前向右侧并线时须确认盲区并打右灯。',
    ],
    examTip: '驶出环岛时如果右侧车道有直行车辆或自行车，变道出环的一方须确认安全并让行目标车道内车辆。',
    officialRef: 'Transportstyrelsen · Köra i cirkulationsplats',
    highFrequency: true,
  },
  {
    id: 'tr-4',
    category: 'trafikregler',
    title: '停放（Parkera）与临时停车（Stanna）的距离禁区',
    swedishTerm: 'Stanna & Parkera — 10m / 20m / 5m regler',
    summary:
      '“临时停车（Stanna）”指短暂停下上下客或装卸货；“停放（Parkera）”指车辆停驻超过上下客/装卸所需时间。两者禁区不同！',
    keyPoints: [
      '路口 10 米禁区：禁止在交叉路口内及距交叉车道最近外缘 10 米以内“临时停车”和“停放”（含 T 型路口）。',
      '人行横道/自行车道前 10 米：禁止在人行横道（Övergångsställe）、自行车通道（Cykelpassage/Cykelöverfart）上及其前方 10 米内临时停车或停放；紧挨着其“后方”（顺行方向已越过斑马线）只要不违反其他规则是允许的。',
      '公交/电车/校车站：站点标志杆前 20 米至后 5 米内禁止“停放（Parkera）”，但允许在不阻碍公交车进出的前提下“临时停车（Stanna）”供乘客上下。',
      '车库/院落出口（Utfart）：禁止在此“停放”，但允许短时“临时停车”上下客。',
      '单双号日期停放（Datumparkering）：单号日禁停单号门牌一侧，双号日禁停双号门牌一侧（常用于冬季清雪，留意具体时段牌）。',
    ],
    examTip: '记住核心区别：斑马线“前”10米不能停，斑马线“后”可以；公交站禁“停放”但可不碍事地“临时上下客”。',
    officialRef: 'Trafikförordningen · 3 kap. 47–55 §§',
    highFrequency: true,
  },
  {
    id: 'tr-5',
    category: 'trafikregler',
    title: '超车规则与绝对禁止超车场景',
    swedishTerm: 'Omkörning & Omkörningsförbud',
    summary:
      '瑞典原则上从左侧超车，在视野受阻或路口斑马线处严禁超车。',
    keyPoints: [
      '禁止超车场景：① 无人行信号灯保护的斑马线或自行车道前/上；② 视野受阻的弯道、坡顶（Backkrön）；③ 后方车辆已开始超车时；④ 适用右先原则的路口（部分超越两轮车或前车明确左转时除外）。',
      '允许从右侧超车的四大例外：① 前车明确打左灯并左转/靠左准备转弯；② 城区（或限速 ≤ 70 km/h 且多车道标线指向不同目的地）的并行多车道队列行驶；③ 超越两轮自行车或 Class II 轻便摩托车；④ 道路施工或交通警察现场指挥。',
    ],
    examTip: '若对向车道视线不清，或前车已在减速靠近斑马线，无论前车有多慢都绝对不能超车！',
    officialRef: 'Trafikförordningen · 3 kap. 31–39 §§',
    highFrequency: true,
  },
  {
    id: 'tr-6',
    category: 'trafikregler',
    title: '灯光法规：近光、远光、日行灯与雾灯组合禁忌',
    swedishTerm: 'Fordonsbelysning (Halvljus, Helljus, Varselljus, Dimljus)',
    summary:
      '在瑞典任何时候行驶都必须开启合法灯光，且多种灯具之间存在严格的“互斥禁止同亮”规则。',
    keyPoints: [
      '近光灯（Halvljus）：夜间、黄昏、黎明、能见度不佳（大雨/大雪/浓雾）以及有路灯照明的道路必须开启。',
      '日间行车灯（Varselljus / DRL）：仅限白天能见度良好时替代近光灯。注意：许多自动挡新车在 DRL 模式下尾灯是熄灭的！进入隧道或天色变暗、起雾时必须手动确认近光与尾灯已亮。',
      '互斥铁律：近光灯（Halvljus）绝对不能与日行灯（Varselljus）或前雾灯（Dimljus fram）同时点亮！',
      '远光灯（Helljus）：无路灯且不会炫目对向或前车时应尽量使用，以尽早发现行人/野生动物；会车时在距离过近炫目前及时切回近光，在两车即将错身瞬间（I mötesögonblicket）立即恢复远光。',
      '后雾灯（Dimbakljus）：仅在能见度极差（如浓雾导致可见距离不足百米）时开启，一旦后车已看见你或能见度恢复，必须立即关闭以免致盲后车。',
    ],
    examTip: '“近光灯 + 前雾灯”或“近光灯 + 日行灯”同开都是违法的，考题极爱考这两组错误搭配！',
    officialRef: 'Transportstyrelsen · Fordonsbelysning',
    highFrequency: true,
  },
  {
    id: 'tr-7',
    category: 'trafikregler',
    title: '限速规定与基本速度原则',
    swedishTerm: 'Hastighetsbegränsning & Grundregeln',
    summary:
      '最高限速牌只是上限，真正合法的速度必须随时能停在前方可见安全距离内。',
    keyPoints: [
      '基本原则：必须根据路面（冰雪/湿滑）、能见度、车况及自身状态调整车速，确保能在前方可预见路段内安全刹停。',
      '城区（Tättbebyggt område）一般限速 30/40/50 km/h（基准 50 km/h）；城区外公路通常 70/80/90/100/110/120 km/h（无标志乡间公路基准 70 km/h）。',
      '步行优先区（Gångfartsområde）与步行街（Gågata）：车速不得高于步行速度（约 5–7 km/h），且必须让行所有行人；步行优先区外不可随意停放（仅限划定车位）。',
      '高速公路（Motorväg）与快速路（Motortrafikled）：禁止行人、自行车、拖拉机、轻便摩托及设计/法定车速过慢的车辆进入；禁止倒车、掉头和在应急道外停车。',
    ],
    examTip: '看到“有孩子在路边玩耍”或“积雪结冰”，即使限速牌写 50，也必须大幅低于 50 行驶。',
    officialRef: 'Trafikförordningen · 3 kap. 14–17 §§',
  },

  // ==================== 3. 瑞典道路标志与标线 ====================
  {
    id: 'vm-1',
    category: 'vagmarken',
    title: '瑞典标志的颜色密码：为何警告与禁令是黄底红边？',
    swedishTerm: 'Varningsmärken & Förbudsmärken (Gul botten)',
    summary:
      '与欧洲大陆多数国家的白底不同，瑞典大部分警告和禁令标志采用高对比度黄底红边，以适应冬季白雪背景。',
    keyPoints: [
      '警告标志（Varningsmärken）：尖角朝上的三角形，红边黄底，提醒前方危险（弯道、动物、施工、路口、儿童、滑溜路面），须减速并提高警惕。',
      '禁令标志（Förbudsmärken）：圆形，红边黄底（停放/停车禁令为红边蓝底），明确禁止某类通行、超车、转弯或规定最高限速。',
      '让行类标志（Väjningspliktsmärken）拥有独一无二的外形，确保即使被积雪覆盖也能从轮廓识别：倒三角=让行（Väjningsplikt），八角形=停车让行（Stopplikt），黄菱形=主干道（Huvudled）。',
    ],
    examTip: '在风雪覆盖标志表面时，倒三角和八角形“独特几何轮廓”依然能让你瞬间认出必须让行或完全刹停。',
    officialRef: 'Vägmärkesförordningen (2007:90)',
    highFrequency: true,
  },
  {
    id: 'vm-2',
    category: 'vagmarken',
    title: '强制标志（Påbud）vs 指示标志（Anvisning）',
    swedishTerm: 'Påbudsmärken vs Anvisningsmärken',
    summary:
      '蓝色圆形代表“你必须这样做（Påbud）”，蓝色/绿色矩形或正方形代表“前方路况或规则指示（Anvisning）”。',
    keyPoints: [
      '蓝色圆形（Påbudsmärken）：强制性命令，例如强制右转、必须沿右侧绕行障碍物、强制进入环岛、专用自行车道。',
      '蓝/绿矩形或方形（Anvisningsmärken）：提供道路性质和特别规则，例如绿色=高速公路（Motorväg）/快速路（Motortrafikled），蓝色=单行道（Enkelriktad trafik）、步行优先区（Gångfartsområde）、建议车速、停车场。',
      '常见陷阱：蓝底白色直行箭头如果是“圆形”=强制直行不能转弯；如果是“矩形”=前方单行道（表示该路只准往此方向行驶，但路口若无禁止转弯牌仍可按规定转入其他道路）。',
    ],
    examTip: '“圆蓝强制，方蓝单行”——这一对长相几乎一样的箭头牌是瑞典理论考最经典的对比陷阱题！',
    officialRef: 'Transportstyrelsen · Vägmärken',
    highFrequency: true,
  },
  {
    id: 'vm-3',
    category: 'vagmarken',
    title: '附加牌（Tilläggstavlor）与时间括号解读',
    swedishTerm: 'Tilläggstavlor (Svarta/röda siffror)',
    summary:
      '附加牌永远只修饰正上方的主标志，看懂工作日、周六与红日时间写法就能避免海量罚单。',
    keyPoints: [
      '黑色不带括号数字（如 8–18）：周一至周五（Vardag utom dag före sön- och helgdag）的 08:00–18:00。',
      '黑色带括号数字（如 (8–18)）：周六及节假日前一天（Dag före sön- och helgdag）的 08:00–18:00。',
      '红色数字（如 8–18）：周日及法定节假日（Sön- och helgdag）的 08:00–18:00。',
      '带双向上下箭头的“150 m”：表示主标志规则在该距离“全路段持续有效”（Sträcka），不带箭头单纯“150 m”表示“前方 150 米处开始”（Avstånd）。',
    ],
    examTip: '没有括号的黑色时段 = 普通工作日（不含周六）；有括号 = 周六；红色 = 周日与红日子。',
    officialRef: 'Transportstyrelsen · Tilläggstavlor',
    highFrequency: true,
  },
  {
    id: 'vm-4',
    category: 'vagmarken',
    title: '路面标线：实线、虚线、停止线与让行线',
    swedishTerm: 'Vägmarkeringar (Heldragen linje, Stopplinje, Väjningslinje)',
    summary:
      '白色路面标线直接具有法律效力，黄色/橙色临时标线在施工期间优先于白色标线。',
    keyPoints: [
      '连续实线（Heldragen linje）：禁止越线或骑线行驶（包括借道超车）。',
      '警告线（Varningslinje，较长线段较短间隔）：提醒前方即将出现实线或视线不良区域，通常不再适合发起超车。',
      '停车线（Stopplinje，粗实线）：配合 Stopplikt 标志，必须在车轮完全停稳在停止线前；若无停止线，则在驶入交叉路口前视线良好处完全停稳。',
      '让行线（Väjningslinje，一排白色小三角形“鲨鱼齿”）：配合让行标志提示让行等待位置。',
    ],
    examTip: '道路施工期间若出现橙色/黄色临时标线，必须服从橙色标线而忽略原有白色标线。',
    officialRef: 'Transportstyrelsen · Vägmarkeringar',
  },

  // ==================== 4. 交通安全与情景判断 ====================
  {
    id: 'ts-1',
    category: 'trafiksakerhet',
    title: '反应距离、制动距离与停车总距离（平方规律）',
    swedishTerm: 'Reaktionssträcka + Bromssträcka = Stoppsträcka',
    summary:
      '车速翻倍时，反应距离翻倍，但制动距离直接变成原来的 4 倍！',
    keyPoints: [
      '公式：停车总距离（Stoppsträcka）= 反应距离（Reaktionssträcka）+ 制动距离（Bromssträcka）。',
      '反应距离（线性关系）：从发现危险到踩下刹车踏板期间车辆走过的距离。受车速与驾驶员反应时间（疲劳/分心/酒驾会剧增）影响，不受路面摩擦力和轮胎影响。速算（反应时间1秒）：车速去掉个位数 × 3（例：50 km/h ≈ 5 × 3 = 15 m）。',
      '制动距离（平方关系）：从踩下刹车到完全停稳的距离。车速 × 2 → 制动距离 × 4（2²）；车速 × 3 → 制动距离 × 9（3²）。受车速、路面状况（冰面可达干燥路面的数倍至十倍）、轮胎、刹车及载重影响。',
      '经典对比：干燥路面 50 km/h 停下约需 25 m；若在 70 km/h 行驶，50 km/h 的刹停点处车速依然高达约 50 km/h！',
    ],
    examTip: '只要题目问“影响反应距离的因素”，千万别选“结冰路面/磨损轮胎”——路面和轮胎只影响制动距离！',
    officialRef: 'Trafikverket · Hastighet och stoppsträcka',
    highFrequency: true,
  },
  {
    id: 'ts-2',
    category: 'trafiksakerhet',
    title: '安全跟车距离：3 秒法则与窄路错车',
    swedishTerm: 'Tresekundersregeln & Säkerhetsavstånd',
    summary:
      '在城区外高速行驶时保持至少 3 秒时间间隔，冰雪湿滑天应进一步拉大至 5 秒以上。',
    keyPoints: [
      '3 秒测量法：当前车车尾经过路边标志牌/电线杆时开始默数“1001, 1002, 1003”，若数完前自己车头就到达同一参照物，说明跟车太近。',
      '跟车过近后果：除追尾风险外，还会严重遮挡前方视野，且引发不必要的急刹消耗更多燃油。',
      '窄路会车避让：在道路变窄且有“Mötesföreträde（黑底红白箭头）”或障碍物一侧时，受阻一方或红箭头一方必须停车让行。',
    ],
    examTip: '在雨雪冰面下，由于制动距离大幅拉长，仅靠 3 秒往往不够，须主动扩大安全车距。',
    officialRef: 'Trafikverket · Avstånd till framförvarande',
  },
  {
    id: 'ts-3',
    category: 'trafiksakerhet',
    title: '野生动物碰撞预防与事故处置（Viltolycka）',
    swedishTerm: 'Viltolycka & Anmälningsplikt',
    summary:
      '瑞典森林路段驼鹿（Älg）、狍子（Rådjur）与野猪极多，撞击法定动物无论是否逃跑都必须报警！',
    keyPoints: [
      '高发时段与区域：黎明与黄昏（Gryning och skymning）、森林边缘衔接开阔田野地带、以及挂有野生动物警示牌路段。',
      '视觉规律：一只鹿穿过马路后，往往紧跟着第二、三只，切勿只看第一只而急加速。',
      '撞击后法定三步：① 开启双闪并在安全距离放置三角警示牌，救治伤员；② 必须拨打 112 报警（即使动物受伤跑进树林、车辆无损也必须报警，否则构成逃逸 Smitning）；③ 在碰撞点路边挂上标记带（Viltolycksremsa）或记录精确 GPS 定位，供猎人追踪救助受伤动物。',
      '需强制报警动物包含：驼鹿、狍子、马鹿、黇鹿、野猪、熊、狼、猞猁、狼獾、老鹰、水獭、摩弗伦羊。',
    ],
    examTip: '撞到狍子后它自己跑进森林了、车也没坏——要不要打 112？答案：必须打 112 并标记位置！',
    officialRef: 'Polisen & Nationella Viltolycksrådet',
    highFrequency: true,
  },
  {
    id: 'ts-4',
    category: 'trafiksakerhet',
    title: '夜间驾驶与弱势交通参与者（Oskyddade trafikanter）',
    swedishTerm: 'Mörkerkörning & Oskyddade trafikanter',
    summary:
      '夜间人眼对低对比度深色衣服行人的感知极晚，转弯与斑马线前需进行双重扫视。',
    keyPoints: [
      '夜间能见对比：穿深色衣服无反光条的行人，用近光灯仅在约 20–30 米才可见（50–70 km/h 时往往来不及刹停）；佩戴反光牌（Reflex）后在 125 米外即可见。',
      '近光停驻技巧：夜间路边靠停时应关闭大灯仅留示宽灯（Parkeringsljus），防止炫目对向来车遮挡车旁行人。',
      '保护弱势群体：遇盲人白杖（Vit käpp）、儿童、老人、骑行者及闪灯停靠的校车（Skolskjuts）时必须预判其突然横穿，提前减速并保留足够横向空间（超自行车至少 1.5 米左右）。',
      '右转盲区（Döda vinkeln）：城市路口右转前务必扭头观察右侧后视镜与 B/C 柱盲区（Höger- eller vänsterblick），避免碰撞直行自行车。',
    ],
    examTip: '近光灯下深色行人可见距离仅 20–30 米，是 80 km/h 停车总距离的不到一半！',
    officialRef: 'Trafikverket · Mörker och oskyddade trafikanter',
  },

  // ==================== 5. 车辆知识与环保驾驶 ====================
  {
    id: 'fm-1',
    category: 'fordon-miljo',
    title: '冬季胎（Vinterdäck）与镶钉胎（Dubbdäck）法定期限',
    swedishTerm: 'Vinterdäck, Dubbdäck & Mönsterdjup',
    summary:
      '记住两套日期、两个胎纹深度门槛，以及“好胎装后轴”铁律。',
    keyPoints: [
      '强制冬胎期：12 月 1 日 – 3 月 31 日期间，只要路面或路肩存在冰雪、雪泥或结霜（Vinterväglag），必须使用冬季胎（带雪花山峰标志 3PMSF）。',
      '镶钉胎（Dubbdäck）允许期：10 月 1 日 – 4 月 15 日；在此之外仅当实际存在或预计出现冬季路况时才可用。',
      '法定最低胎纹深度：冬季胎 ≥ 3 mm；夏季胎 ≥ 1.6 mm（雨天安全建议 ≥ 3 mm 防滑水 Vattenplaning）。',
      '最佳轮胎安装位置：胎纹更深、抓地力更好的两条轮胎必须装在“后轴（Bakaxeln）”，无论前驱还是后驱车皆如此，以降低后轮侧滑甩尾（Sladd）风险。',
      '禁止混装：同一辆车严禁混用镶钉胎与无钉冬胎（Friktionsdäck）。',
    ],
    examTip: '“好胎放后轮”与“12/1–3/31 冬季路况强制冬胎 + 最低 3 mm”是历年高频必考题！',
    officialRef: 'Transportstyrelsen · Vinterdäck',
    highFrequency: true,
  },
  {
    id: 'fm-2',
    category: 'fordon-miljo',
    title: '安全系统与行车前安全检查（ABS / ESC / Säkerhetskontroll）',
    swedishTerm: 'ABS-bromsar, ESC (Antisladd) & Säkerhetskontroll',
    summary:
      '理解电子辅助系统的极限：它们提升可控性，但无法违背物理定律。',
    keyPoints: [
      'ABS 防抱死制动系统：急刹时防止车轮锁死，让你在全力踩死刹车的同时仍能保持转向避险能力；触发时踏板震动属正常现象，绝不可松脚。',
      'ESC 电子稳定系统（Antisladd）：通过独立制动单侧车轮抑制侧滑，能大幅降低失控翻车事故，但无法缩短极限摩擦下的刹车距离。',
      '行车前检查重点：车灯、雨刮与玻璃水、轮胎胎压与胎纹、制动系统（踩下刹车踏板应稳固不软塌、不持续下沉）、后视镜与座椅头枕高度（头枕顶部齐平头顶）。',
      '胎压（Lufttryck）：胎压过低会增加滚动阻力、油耗与爆胎风险，并在高速水膜上更易打滑（Vattenplaning）。',
    ],
    examTip: '急刹触发 ABS 踏板“咔咔震动”时正确操作是：继续全力踩死刹车踏板，同时打方向避让障碍！',
    officialRef: 'Trafikverket · Säkerhetskontroll',
  },
  {
    id: 'fm-3',
    category: 'fordon-miljo',
    title: '环保驾驶（Eco-driving）与自动挡节能技巧',
    swedishTerm: 'Sparsam körning (Eco-driving) & Miljö',
    summary:
      '环保驾驶既减排又省钱，在自动挡及新能源车型上核心是“看远方、少急刹、善用动能回收”。',
    keyPoints: [
      '预判滑行：提前观察红绿灯与前方车流，早松油门让车辆利用惯性滑行减速（切断供油，油耗为 0，或电动车转为回收发电），减少反复加减速。',
      '冷启动与预热：冷机启动后污染排放（特别是 CO 和碳氢化合物）最高，应立即平稳起步驾驶让发动机/电池尽快进入工作温度，切忌原地怠速热车（瑞典多数市政规定怠速不得超过 1 分钟）。',
      '车重与风阻：及时拆下不用的车顶箱（Takbox）与行李架，清理后备箱多余重物；高速时关窗比开窗更省油，但低速空调能耗占比相对高。',
      '二氧化碳（CO₂）与燃油消耗呈绝对正比：唯一直接降低 CO₂ 的方式就是减少化石燃料消耗量或改用可再生能源/纯电。',
    ],
    automatNote: '自动挡与纯电车应平顺加速至巡航车速，避免频繁地板油触发高转速降挡（Kickdown），下坡切换 B 挡可最大化能量回收。',
    examTip: '催化转化器（Katalysator）需要达到高温才能有效净化尾气，因此冷车短途行驶对环境和发动机磨损都最不利。',
    officialRef: 'Trafikverket · Miljö och sparsam körning',
    highFrequency: true,
  },
  {
    id: 'fm-4',
    category: 'fordon-miljo',
    title: '瑞典环保区（Miljözon Klass 1, 2, 3）',
    swedishTerm: 'Miljözoner i Sverige (Klass 1–3)',
    summary:
      '主要大城市（如斯德哥尔摩）设立不同等级环保区限制高排放车辆进入。',
    keyPoints: [
      'Miljözon Klass 1：仅针对重型卡车和重型客车（> 3.5 吨），普通 B 照家用车不受限。',
      'Miljözon Klass 2（例如斯德哥尔摩 Hornsgatan）：涵盖乘用车！要求汽油车至少达到 Euro 5 排放标准，柴油车至少达到 Euro 6；纯电、氢燃料及燃气车始终允许通行（垂直横穿该街道不受限，沿街行驶受限）。',
      'Miljözon Klass 3：最严等级，仅限纯电动车、氢燃料车以及符合严苛排放标准的特定燃气/插混车型进入。',
    ],
    examTip: '记住 B 照乘用车重点关注 Klass 2（汽油 Euro 5 / 柴油 Euro 6）和 Klass 3（零排放为主）。',
    officialRef: 'Transportstyrelsen · Miljözoner',
  },

  // ==================== 6. 个人状态与驾驶责任 ====================
  {
    id: 'ps-1',
    category: 'personliga',
    title: '酒精与毒品零容忍红线（0.2 ‰ 与 1.0 ‰）',
    swedishTerm: 'Rattfylleri & Grovt rattfylleri',
    summary:
      '瑞典是欧洲酒驾执法最严的国家之一，“喝了一杯啤酒没事”在瑞典法律下极可能已构成犯罪。',
    keyPoints: [
      '酒驾标准（Rattfylleri）：血液酒精浓度达到 0.2 ‰（或呼气酒精浓度 0.10 mg/L）即构成犯罪，通常面临日额罚金或最高 6 个月监禁，并吊销驾照（含 1 年左右禁考期 Spärrtid）。',
      '严重酒驾（Grovt rattfylleri）：血液 ≥ 1.0 ‰（或呼气 ≥ 0.50 mg/L），或明显无法安全驾驶，通常判处监禁及长期吊销驾照。',
      '代谢速度与宿醉（Baksmälla）：人体平均每小时约代谢 0.1–0.15 ‰ 酒精，洗桑拿、喝浓咖啡、冷水澡或运动均无法加速酒精代谢！宿醉次日早晨体内仍可能超标且伴随严重疲劳。',
      '毒品与致幻药物（Drograttfylleri）：对非法麻醉品实行严格零容忍（0.0 ‰），一旦检出立即构成涉毒驾驶。',
    ],
    examTip: '考题问“如何快速醒酒降酒精浓度”——唯一答案是时间（Tiden），其他任何偏方均无效。',
    officialRef: 'Lag (1951:649) om straff för vissa trafikbrott',
    highFrequency: true,
  },
  {
    id: 'ps-2',
    category: 'personliga',
    title: '疲劳驾驶、微睡眠与夜间生理低谷',
    swedishTerm: 'Trötthet & Mikrosömn',
    summary:
      '严重疲劳对反应能力与判断力的损害堪比酒驾，甚至造成致命的“微睡眠（Mikrosömn）”。',
    keyPoints: [
      '危险时间段：凌晨 02:00–05:00（以及午后轻微低谷）人体警觉度最低，单车冲出路面事故率最高。',
      '疲劳信号：眼皮沉重、打哈欠、视线模糊、忘记刚开过的几公里路段、车道轻微跑偏。',
      '唯一有效对策：在安全地点停车小睡 15–20 分钟（Powernap）或更换清醒驾驶员！开窗吹风、放大音响、喝咖啡只是短暂掩盖疲劳，无法消除微睡眠风险。',
    ],
    examTip: '出现疲劳征兆时，“开冷风/听摇滚乐继续开”在考试情景题中永远是错误选项，必须停车休息！',
    officialRef: 'Trafikverket · Trötthet i trafiken',
    highFrequency: true,
  },
  {
    id: 'ps-3',
    category: 'personliga',
    title: '手持通讯设备禁令与认知分心',
    swedishTerm: 'Mobiltelefon & Distraktion',
    summary:
      '驾驶机动车期间，严禁手持使用手机或其他通讯设备，无论车速快慢或等红灯堵车。',
    keyPoints: [
      '法律明令禁止：行驶过程中手握手机接打电话、发短信、刷导航或拍照均属违法（违者罚款）。',
      '车载支架与免提：使用固定在支架上的导航或免提通话虽合法，但依然会造成“认知分心（Kognitiv distraktion）”与盲视效应（Tunnel-seende）。',
      '输入目的地原则：长文本输入、复杂路线设置应在车辆安全停妥后再操作，切勿边开边操作中控大屏。',
    ],
    examTip: '等红灯时拿起手机回消息同样违规！只有在安全停放（Parkerat）后才可手持操作。',
    officialRef: 'Trafikförordningen · 4 kap. 10 e §',
  },
  {
    id: 'ps-4',
    category: 'personliga',
    title: '药物警示（Röd varningstriangel）与群体压力',
    swedishTerm: 'Läkemedel & Grupptryck',
    summary:
      '部分处方及非处方药会显著削弱反应速度和协调力，而同行乘客起哄常诱发年轻驾驶人冒险。',
    keyPoints: [
      '药物评估责任：无论药品包装是否保留红色警告三角标志，驾驶人都有法律责任自行评估自身是否适合安全驾驶；强镇静、强止痛、部分抗过敏药均可构成危险驾驶或涉药驾驶。',
      '隧道视野（Tunnelseende）：高速行驶、紧张焦虑或严重压力会缩窄周边视野，使驾驶人漏看路边突然窜出的行人或侧方来车。',
      '应对群体压力（Grupptryck）：若乘客催促超速或冒险超车，必须坚定按安全规则驾驶，必要时靠边停车沟通。',
    ],
    examTip: '医生开具了某种药不代表可以放心开车——法律规定“由驾驶人本人负责判断当下驾驶状态是否安全”。',
    officialRef: 'Transportstyrelsen · Sjukdomar och läkemedel',
  },
];
