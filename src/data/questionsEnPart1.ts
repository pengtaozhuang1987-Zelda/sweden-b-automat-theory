import { QuestionEnEntry } from '../types';

export const QUESTIONS_EN_PART_1: Record<string, QuestionEnEntry> = {
  q01: {
    p: 'Code "78" (Villkor 78) is printed in column 12 on the back of your Swedish Category B driving licence. Which vehicles are you legally allowed to drive?',
    o: [
      'Any passenger car up to 3,500 kg gross vehicle weight with automatic transmission, battery electric vehicles (EVs), and hybrids without a clutch pedal',
      'Only petrol/diesel automatic cars; driving a pure EV requires a separate EV endorsement',
      'Manual passenger cars for short urban emergencies',
      'Any automatic light truck up to 4,500 kg gross weight',
    ],
    e: 'Villkor 78 restricts you to vehicles with automatic transmission (no manually operated clutch pedal). Battery EVs and virtually all plug-in hybrids count as automatic and are legal up to the Category B 3,500 kg gross weight limit, whereas driving any manual vehicle is prohibited.',
  },
  q02: {
    p: 'If you currently hold a Swedish Category B licence with Villkor 78 (automatic only, non-medical restriction) and now want to legally drive manual cars, what must you complete?',
    o: [
      'Retake both the theory test (Kunskapsprov) and a manual practical driving test (Körprov)',
      'Only pass a practical driving test (Körprov) in a manual car at Trafikverket — no theory test retake is required',
      'Obtain a 5-hour manual driving certificate from a driving school and send it to Transportstyrelsen',
      'Reapply for Körkortstillstånd and retake Risk 1 and Risk 2',
    ],
    e: 'To remove a non-medical Villkor 78 code, you only need to book and pass a practical driving test (Körprov) in a manual vehicle. You do not need to retake the theory exam, learner permit, or risk training courses.',
  },
  q03: {
    p: '[Scenario] You hold a Villkor 78 automatic-only Category B licence. At a party, a friend suddenly feels unwell and asks you to drive his manual car 2 km home. What should you do?',
    o: [
      'Drive slowly back without speeding since it is a special situation',
      'Manual driving is permitted within a 5 km emergency radius on an automatic licence',
      'Refuse to drive the manual car — driving manual with Code 78 is unlawful driving without entitlement (Olovlig körning); help arrange a taxi or call 112/1177 instead',
      'Drive the manual car legally as long as your friend sits in the passenger seat as a supervisor',
    ],
    e: 'Driving a manual vehicle while restricted by Villkor 78 constitutes Olovlig körning (unlawful driving), leading to police prosecution, fines, and potential licence review/revocation. Call a taxi or medical services (112/1177) rather than breaking the law.',
  },
  q04: {
    p: 'Under the new Swedish rules taking effect on 19 August 2026, how long is a passed Category B theory test (Kunskapsprov) valid?',
    o: [
      '4 months',
      '6 months',
      '1 year (12 months)',
      '5 years (same as Riskettan)',
    ],
    e: 'From 19 August 2026, Sweden extended the validity of a passed Category B theory test from 4 months to 1 year (12 months), within which you must pass the practical driving test.',
  },
  q05: {
    p: 'Which statement about the 2-year probation period (Prövotid) after obtaining a Category B driving licence is completely accurate?',
    o: [
      'Exceeding the speed limit by 10 km/h revokes the licence during probation, unlike for experienced drivers',
      'The exact same traffic laws apply as to experienced drivers; however, if your licence is revoked during the 2-year probation, you must redo the permit, Risk 1 & 2, theory test, and driving test from scratch',
      'Automatic Category B licences (Villkor 78) have only a 1-year probation period',
      'Motorway overtaking and solo night driving are prohibited during probation',
    ],
    e: 'Probation does not make infringement thresholds stricter — it changes the recovery cost if revoked. If your licence is revoked during the 2-year Prövotid, you cannot simply request a replacement after the ban; you must redo every step including Körkortstillstånd, Risk 1 & 2, Kunskapsprov, and Körprov.',
  },
  q06: {
    p: '[Scenario] As shown in the diagram, you drive the blue car straight into an intersection with no signs, road markings, or traffic lights, while red car B approaches from the right. What must you do?',
    o: [
      'You are going straight and have absolute priority; maintain speed and proceed',
      'The right-hand rule (Högerregeln) applies — slow down in good time and prepare to yield to car B from the right',
      'Whichever vehicle reaches the stop line first goes first',
      'Sound your horn to warn car B to slow down and pass quickly',
    ],
    e: 'At an uncontrolled intersection without give-way signs, priority-road signs, or signals, Högerregeln applies: you must give way to vehicles approaching from your right regardless of whether you are going straight or turning.',
  },
  q07: {
    p: '[Scenario] As shown, you are exiting a supermarket car park to turn left onto a city street while a yellow car approaches from the left on the road. Who has priority?',
    o: [
      'You have priority because the main-road car is on your left (right-hand rule)',
      'The yellow car on the road has priority; the exit rule (Utfartsregeln) applies to you, so you must yield to all vehicles and pedestrians on the road',
      'If the oncoming car is more than 20 m away you may pull straight out',
      'You only need to yield if the road displays a yellow diamond Huvudled sign',
    ],
    e: 'Exiting a car park, petrol station, private property, or pedestrian zone falls under Utfartsregeln (Exit Rule). The right-hand rule does not apply; you must yield to all road users approaching from both left and right.',
  },
  q08: {
    p: '[Scenario] As shown, you are driving inside a roundabout and plan to take the right (east) exit. What rules apply to signalling and right of way?',
    o: [
      'No indicator is needed when going straight across a roundabout',
      'You must signal right before exiting; if changing from the inner lane to exit right, check your right blind spot and yield to traffic already in the outer lane',
      'Högerregeln applies inside roundabouts so entering vehicles have priority',
      'Turn on hazard warning lights while exiting to alert drivers behind',
    ],
    e: 'Regardless of which exit you take, you must signal right before leaving a roundabout (Blinka höger vid utfart). Changing lanes from the inner lane to exit requires checking mirrors and blind spot and yielding to vehicles in the outer lane.',
  },
  q09: {
    p: '[Scenario] As shown on an urban street with no extra parking signs, red car A is parked 6 m before a pedestrian crossing, while green car B is parked 2 m after the crossing (and >10 m from any junction). Which car is legally parked?',
    o: [
      'Both are legal as long as they are not on the zebra stripes',
      'Red car A is legal; green car B is illegal',
      'Green car B is legal; red car A is illegal (stopping and parking are strictly prohibited within 10 m before a pedestrian crossing)',
      'Both are illegal because parking is banned 10 m before and after a zebra crossing',
    ],
    e: 'Stopping or parking is prohibited on and within 10 metres BEFORE a pedestrian crossing or bicycle crossing (so drivers have a clear view of pedestrians). Parking immediately AFTER the crossing (already past it in the direction of travel) is legal unless another rule such as the 10 m junction rule is broken.',
  },
  q10: {
    p: '[Scenario] As shown, you need to drop off a passenger quickly right ahead, where there is a bus stop with no additional no-stopping signs. May you stop there briefly?',
    o: [
      'Never — stopping for even 1 second from 20 m before to 5 m after a bus stop is banned',
      'Yes, you may briefly stop (Stanna) to let a passenger board or alight without obstructing any bus, but parking (Parkera) is prohibited',
      'Only after 22:00 at night',
      'You may only stop beyond 5 m past the bus stop sign',
    ],
    e: 'Parking (Parkera) is prohibited within 20 m before and 5 m after a bus stop sign (unless marked otherwise), but brief stopping (Stanna) to pick up or drop off passengers is permitted provided you do not hinder any bus.',
  },
  q11: {
    p: 'Within how many metres of the nearest outer edge of an intersecting carriageway (including T-junctions) are BOTH parking (Parkera) and stopping (Stanna) prohibited?',
    o: ['5 metres', '10 metres', '15 metres', '20 metres'],
    e: 'To preserve sightlines at junctions, the law prohibits both stopping and parking inside an intersection and within 10 metres of the nearest outer edge of the intersecting carriageway (including all sides of a T-junction).',
  },
  q12: {
    p: '[Scenario] As shown, you are following a 30 km/h tractor on a two-way country road approaching a hill crest (Backkrön) where oncoming traffic is hidden. What should you do?',
    o: [
      'Use kickdown acceleration to overtake quickly while the tractor is slow',
      'Honk or flash high beam and overtake if there is no reply',
      'Never overtake with obstructed oncoming sight before a crest; keep a safe distance and wait until clear visibility past the crest',
      'Since the centre line is dashed, overtaking is legally safe here',
    ],
    e: 'Even if the centre line is dashed, overtaking into an oncoming lane is strictly prohibited near hill crests or blind bends where you cannot see well enough ahead to be certain the oncoming lane is clear.',
  },
  q13: {
    p: 'In which situation does Swedish law allow you to overtake another motor vehicle on the RIGHT?',
    o: [
      'When the vehicle ahead drives 20 km/h below the limit and the right shoulder is wide',
      'On a 90 km/h two-lane motorway when a slower driver stays in the left lane',
      'When the vehicle ahead clearly signals left and keeps left to turn left, provided there is safe space on the right',
      'At night on a standard two-way rural road to avoid oncoming headlight glare',
    ],
    e: 'Overtaking in Sweden is normally on the left. Overtaking on the right is permitted when: the vehicle ahead turns or clearly prepares to turn left; in multi-lane queues where speed is ≤70 km/h; or when passing bicycles/Class II mopeds.',
  },
  q14: {
    p: '[Scenario] At night on an unlit rural road with high beams (Helljus) on, an oncoming car approaches. When should you switch to low beam and when should you switch high beams back on?',
    o: [
      'Dip as soon as a tiny light appears miles away and wait until its taillights disappear completely',
      'Dip to low beam before dazzling the oncoming driver, then switch high beams back on at the exact moment of passing (I mötesögonblicket)',
      'Leave automatic high beam on without intervening',
      'Switch to front fog lights plus DRL while passing',
    ],
    e: 'Do not dip too late (dazzling the other driver) or too early (leaving yourself driving blind). Switch to low beam when dazzle begins (typically ~200–300 m on straight roads) and restore high beams right at the passing moment to spot pedestrians or animals behind the oncoming car.',
  },
  q15: {
    p: 'Which lighting combination is strictly PROHIBITED while driving on Swedish roads?',
    o: [
      'Using daytime running lights (Varselljus) alone in clear daylight',
      'Using high beams (Helljus) on dark unlit country roads',
      'Illuminating low beam (Halvljus) and front fog lights (Dimljus fram) at the same time',
      'Using front fog lights alone instead of low beam in dense daytime fog',
    ],
    e: 'Low beam (Halvljus) may NEVER be combined simultaneously with front fog lights (Dimljus fram) or daytime running lights (Varselljus). In dense daytime fog you may use front fog lights instead of low beam.',
  },
  q16: {
    p: '[Scenario] Driving a modern automatic car with lights set to AUTO in sudden bright daytime fog, you notice only the DRL symbol is lit and cars behind brake late. What hazard did you likely miss?',
    o: [
      'Automatic cars disable ESC stability control in fog',
      'On many cars in DRL mode (Varselljus), rear taillights are completely off; if AUTO fails to trigger low beams in bright fog or dusk, drivers behind cannot see your rear',
      'DRL drains battery power and limits top speed',
      'Hazard warning lights are legally required in fog',
    ],
    e: 'In bright fog, snow, or twilight, light sensors often keep the car in DRL mode where taillights remain unlit. Always manually turn the switch to Halvljus (low beam) so both front and rear lights are illuminated.',
  },
  q17: {
    p: 'In heavy snow, the face of this road sign is completely covered by snow, leaving only its outer shape visible. Based on its silhouette, what rule applies?',
    o: [
      'Come to a full stop for 3 seconds before proceeding',
      'You are on a priority road with right of way',
      'Give way (Väjningsplikt) to all intersecting traffic',
      'All motor vehicles are prohibited from entering',
    ],
    e: 'The inverted triangle (point facing down) has a unique shape dedicated exclusively to Väjningsplikt (Give Way), so it remains legally enforceable even when covered in snow or ice.',
  },
  q18: {
    p: 'Approaching the octagon STOP sign shown, visibility is completely clear in both directions with zero traffic. What is the only legal action?',
    o: [
      'Slow below 5 km/h and roll gently across the stop line',
      'Bring the wheels to a complete standstill (0 km/h) before the stop line and observe carefully before moving off',
      'Come to a full stop only if a vehicle approaches from the right',
      'Have a passenger check both sides while you roll slowly through',
    ],
    e: 'Stopplikt requires bringing the vehicle to a complete standstill (0 km/h) at the stop line (or before entering the junction if no line is visible). Any rolling stop (Rullstopp) is illegal.',
  },
  q19: {
    p: 'When driving along a road marked with the yellow diamond sign (Huvudled) shown, which rule applies?',
    o: [
      'Vehicles entering from side roads on the right have priority',
      'You are on a priority road with right of way, and parking (Parkera) on the carriageway is generally prohibited',
      'The speed limit automatically increases to 90 km/h',
      'The sign applies only at the very next junction',
    ],
    e: 'Huvudled (Priority Road) gives you right of way over intersecting side roads until a "Priority road ends" sign appears; parking (Parkera) on the carriageway is prohibited, though brief stopping (Stanna) is permitted.',
  },
  q20: {
    p: 'What does the round red sign with a horizontal bar (C1) at the entrance of a street mean?',
    o: [
      'Roadworks ahead — local residents only',
      'No entry for any vehicles from this direction (Förbud mot infart med fordon), commonly placed at the exit end of one-way streets',
      'Motor vehicles prohibited, but bicycles may ride in',
      'Toll road ahead — slow down to pay',
    ],
    e: 'C1 "No entry" applies to ALL vehicles — including cars and bicycles — and is typically used at the wrong end of one-way streets or motorway exit ramps.',
  },
  q21: {
    p: 'You drive into the blue rectangular zone shown (Gångfartsområde / Home Zone). Which rules must you follow here?',
    o: [
      'Max speed 30 km/h; park anywhere along the kerb',
      'Drive no faster than walking speed (~5–7 km/h), yield to all pedestrians, and park only in clearly marked parking bays',
      'Motor vehicles are completely banned from entering',
      'Högerregeln applies when exiting the zone',
    ],
    e: 'Inside a Gångfartsområde (living street / shared pedestrian-priority zone), you may not exceed walking speed, must give way to pedestrians, may only park in designated bays, and must yield to all traffic when exiting (Utfartsregeln).',
  },
  q22: {
    p: 'A parking sign has time plates showing "8–18", "(8–15)", and red "8–15". When do the black numbers in parentheses "(8–15)" apply?',
    o: [
      'Mondays to Fridays 08:00–15:00 only',
      'Saturdays and days immediately preceding a Sunday or public holiday (Dag före sön- och helgdag) 08:00–15:00',
      'Sundays and public holidays (Sön- och helgdag) 08:00–15:00',
      'Winter months December to March only',
    ],
    e: 'Swedish supplementary time-plate convention: black unbracketed = ordinary weekdays (Mon–Fri); black in parentheses = Saturdays and days before public holidays; red digits = Sundays and public holidays.',
  },
  q23: {
    p: '[Scenario] Approaching a narrow single-lane country bridge, you see this circular red-bordered sign (left red upward arrow, right black downward arrow) while an oncoming car heads onto the bridge. What must you do?',
    o: [
      'The red arrow grants acceleration priority — cross first',
      'The black arrow means the oncoming car must wait',
      'You (red arrow direction) must give way and wait for oncoming traffic to clear the narrow section',
      'Whichever vehicle is smaller crosses first',
    ],
    e: 'Sign B6 (Give way to oncoming vehicles): the red arrow represents your direction of travel and indicates that you must yield to oncoming traffic.',
  },
  q24: {
    p: 'How does a supplementary plate reading "↑ 2 km ↓" (with upward/downward arrows) differ from one reading simply "2 km" (without arrows)?',
    o: [
      'Identical — both mean the rule begins in 2 km',
      'With arrows means the rule/hazard applies continuously along a 2 km stretch from the sign; without arrows means the distance ahead (2 km) until it starts',
      'With arrows means a two-way single lane max width 2 m',
      'Without arrows forbids overtaking; with arrows permits overtaking',
    ],
    e: 'T1 (no arrows) indicates Distance (Avstånd) to the hazard/rule; T2 (arrows on both sides) indicates Length of stretch (Sträcka) over which the main sign remains active.',
  },
  q25: {
    p: '[Scenario] As shown, you are on a motorway acceleration lane preparing to merge onto a 110 km/h mainline while a heavy truck drives in the right lane. What is the correct procedure?',
    o: [
      'Mainline traffic must brake or change lanes unconditionally — just cut in',
      'Stop completely at the end of the acceleration lane until the mainline is empty for 1 km',
      'Accelerate smoothly to match mainline speed, signal left, check your blind spot, and merge cleanly ahead of or behind the truck through mutual cooperation (Samspel)',
      'Continue accelerating along the hard shoulder to overtake the truck',
    ],
    e: 'When joining a motorway via an acceleration lane, mutual adaptation (Samspel) applies: match the mainline speed briskly and merge smoothly into a gap without forcing mainline drivers to brake hard or stopping unnecessarily on the ramp.',
  },
  q26: {
    p: '[Scenario] As shown, you signal right at an urban junction to turn right across a parallel cycle path where a cyclist is riding straight ahead quickly. Who must give way?',
    o: [
      'You already signalled right, so the cyclist must brake',
      'You must yield to the cyclist going straight across the junction — check your right mirror and shoulder blind spot before turning',
      'If your car nose is half a car-length ahead, the cyclist must stop',
      'Only when the cycle path has zebra stripes',
    ],
    e: 'Under turning rules and protection of vulnerable road users, turning drivers must yield to cyclists/mopeds continuing straight along the road. Always perform a head-turn blind-spot check (Döda vinkeln-blick) before turning.',
  },
  q27: {
    p: 'On a street governed by odd/even date parking (Datumparkering), if today is the 15th of the month (an odd date), which side of the street is parking prohibited on?',
    o: [
      'The side with even house numbers (2, 4, 6, ...)',
      'The side with odd house numbers (1, 3, 5, ...)',
      'Both sides are banned from midnight 00:00',
      'Odd date allows parking on the odd-numbered side on weekdays only',
    ],
    e: 'Remember Datumparkering simply: Odd date = NO parking on the odd-numbered side; Even date = NO parking on the even-numbered side (making street cleaning and snow ploughing possible). Always verify the active hours on the sign.',
  },
  q28: {
    p: 'At a roadworks site, temporary orange (or yellow) road markings have been laid while the original white markings are still faintly visible. Which markings apply?',
    o: [
      'White markings always take priority over temporary markings',
      'Orange/yellow temporary markings override the white markings and must be followed',
      'You may choose whichever line gives a wider lane',
      'Temporary markings apply only if police are present',
    ],
    e: 'Temporary orange/yellow road markings at roadworks legally supersede existing white markings and must be followed strictly.',
  },
  q29: {
    p: 'Outside built-up areas (Utom tättbebyggt område) where no speed limit signs are posted, what is Sweden’s default base speed limit (Bashastighet)?',
    o: ['50 km/h', '70 km/h', '80 km/h', '90 km/h'],
    e: 'Sweden’s base speed limits are 50 km/h inside built-up areas (Tättbebyggt område) and 70 km/h outside built-up areas (Utom tättbebyggt område), unless signposted otherwise (30/40/60/80/90/100/110/120).',
  },
  q30: {
    p: '[Scenario] Driving on a two-way road with a solid centre line, an ambulance with blue lights and sirens approaches rapidly from behind. How should you give way?',
    o: [
      'Keep normal speed without crossing the solid line until it turns dashed',
      'Slam your brakes in the middle of the lane so the ambulance can find its own way around',
      'Stay calm, observe traffic, slow smoothly and keep as far right as safely possible (crossing a line or using a safe shoulder if needed) to clear a path, then resume once it passes',
      'Accelerate rapidly ahead of the ambulance to lead the way',
    ],
    e: 'All road users have a legal duty to clear a free path for emergency vehicles sounding sirens/blue lights. Slow down safely and pull right as far as conditions allow rather than panicking or braking abruptly in blind spots.',
  },
  q31: {
    p: 'At a junction you see a blue sign with a white straight-ahead arrow. When does it mean "mandatory direction — straight ahead only" versus "one-way street"?',
    o: [
      'Round sign = mandatory direction (straight only); square/rectangular sign = one-way traffic (Enkelriktad trafik)',
      'Square sign = mandatory direction; round sign = one-way street',
      'Both have identical legal meaning and forbid all turns',
      'Any blue sign means parking ahead',
    ],
    e: 'Round blue = mandatory instruction (Påbudsmärke D1: must go straight); Square/rectangular blue = information sign (Anvisningsmärke E16: informs you it is a one-way street, though legal turns at junctions may still be permitted).',
  },
  q32: {
    p: '[Scenario] Approaching a traffic-light intersection, the traffic lights are completely dark (power outage), but a triangle Väjningsplikt (Give Way) sign is mounted on the signal post. Which rule applies?',
    o: [
      'Högerregeln automatically applies whenever traffic lights fail',
      'Obey the Give Way sign (Väjningsplikt) mounted on the post',
      'Proceed at full speed straight ahead because cross-street lights are also dark',
      'Stop and step out of the car to check traffic before crossing',
    ],
    e: 'Hierarchy of traffic control (highest to lowest): Police hand signals > Traffic lights > Road signs > General rules (such as Högerregeln). When signals fail or flash amber, the mounted road signs immediately take over.',
  },
  q33: {
    p: 'As shown, on identical dry asphalt, if your speed doubles from 30 km/h to 60 km/h, what happens to your braking distance (Bromssträcka)?',
    o: [
      'It becomes 2 times longer (~9 m)',
      'It becomes 3 times longer (~13.5 m)',
      'It becomes 4 times longer (~18 m)',
      'It stays unchanged; only reaction distance doubles',
    ],
    e: 'Braking distance increases with the SQUARE of speed (kinetic energy $E_k = \\frac{1}{2}mv^2$). Doubling speed increases braking distance by $2^2 = 4$ times; tripling speed increases it by $3^2 = 9$ times.',
  },
  q34: {
    p: 'A driver has a 1-second reaction time and drives at 70 km/h. Roughly how long is the reaction distance (Reaktionssträcka), and does it grow on icy roads?',
    o: [
      'About 21 m; icy roads multiply reaction distance by 4',
      'About 21 m; reaction distance is unaffected by road slipperiness or tyres and depends only on speed and driver reaction time',
      'About 49 m; reaction distance is always 49 m at this speed',
      'About 14 m; ice shortens reaction time',
    ],
    e: 'Reaction distance occurs BEFORE you press the brake pedal (rule-of-thumb: $(70/10)\\times 3 \\approx 21$ m; exact ~19.4 m). Surface grip, tyres, and brakes affect braking distance, not reaction distance.',
  },
  q35: {
    p: '[Scenario] Driving at 80 km/h along a forest edge at dusk, a roe deer (Rådjur) dashes across the road a few dozen metres ahead into the right-hand trees. What should you anticipate and do?',
    o: [
      'The animal has cleared the road so accelerate back up',
      'Slow down immediately and scan both sides closely — deer usually travel in groups and a second or third animal often bolts out right behind',
      'Sound a long horn blast at 80 km/h to scare animals away',
      'Switch off your headlights so lights do not attract more deer',
    ],
    e: 'Wild deer frequently move in herds or pairs: "seeing one means more are likely nearby." Reduce speed immediately, cover the brake, and scan both forest edges.',
  },
  q36: {
    p: '[Scenario] At night on a rural road you accidentally hit a wild deer. Your car has minor scratches and the deer runs off into the woods. What does the law require you to do?',
    o: [
      'Drive home since the car works and the animal ran away',
      'Leave a warning triangle by the kerb and continue your trip',
      'Stop safely, place a warning triangle, call 112 to report a wildlife collision (Viltolycka), and clearly mark the exact location with a marker strip or coordinates',
      'Follow the injured animal into the forest yourself without calling police',
    ],
    e: 'Under the Hunting Ordinance (40 §), collisions with listed wildlife (elk/moose, roe deer, wild boar, etc.) carry a mandatory reporting duty regardless of vehicle damage or whether the animal ran away. Failure to report is punishable like a hit-and-run (Smitning).',
  },
  q37: {
    p: '[Scenario] Ahead on a country road, a school bus (Skolskjuts) is stopped on the right shoulder with amber hazard/warning lights flashing, partially blocking your view. How should you pass?',
    o: [
      'Pass briskly at 70 km/h on the left so you do not hold up oncoming traffic',
      'Overtaking a stopped school bus in any direction is banned; wait behind until it moves off',
      'Slow down drastically, be ready to stop instantly, give wide lateral space, and watch out for children darting out from behind or in front of the bus',
      'Honk to warn children before accelerating past',
    ],
    e: 'Children are small and unpredictable and may run across the road from behind or ahead of a stopped school bus. Reduce speed sharply (near walking/very slow pace), keep plenty of lateral margin, and prepare to stop immediately.',
  },
  q38: {
    p: '[Scenario] Driving an automatic hybrid or petrol car down a 3 km snowy 8% mountain descent, which gear/braking technique best prevents brake overheating and loss of braking power?',
    o: [
      'Shift into N (Neutral) and ride the foot brake gently all the way down',
      'Keep D and maintain light continuous pressure on the foot brake to the bottom',
      'Select B (strong regen) or L / lower manual gear mode for engine braking, combined with firm intermittent braking when needed',
      'Shift into P while rolling to slow the wheels',
    ],
    e: 'Never coast in N on long descents (loss of engine braking and potential gearbox lubrication damage), and avoid continuous light braking that causes brake fade. Use B/L or low gear engine braking with brief intermittent foot braking.',
  },
  q39: {
    p: 'On an unlit rural road at night, at roughly what distance can a driver on low beams (Halvljus) usually spot a pedestrian wearing dark clothing WITHOUT any reflector?',
    o: [
      'About 125 metres',
      'About 80 metres',
      'Only about 20–30 metres',
      'About 200 metres',
    ],
    e: 'Dark clothing reflects very little light, making a pedestrian visible at only ~20–30 m on low beam — well inside the stopping distance at 70–80 km/h (45–60+ m). Wearing a reflector (Reflex) extends visibility to ~125 m.',
  },
  q40: {
    p: 'Using the 3-second rule (Tresekundersregeln) for following distance, if you count "1001, 1002" and your front bumper already reaches the landmark passed by the car ahead before "1003", what does that mean?',
    o: [
      'Ideal fuel-saving slipstream gap',
      'You are tailgating with an unsafe safety margin — ease off the accelerator to widen the gap (5+ seconds on snow/ice)',
      'The car ahead is speeding',
      'You must immediately move into the oncoming lane to overtake',
    ],
    e: 'On dry roads maintain at least a 3-second following gap, and lengthen it significantly on wet, icy, or low-visibility roads. Driving too close cuts reaction time and blocks forward sight.',
  },
  q41: {
    p: '[Scenario] Driving at 100 km/h in heavy motorway rain, the steering suddenly goes light, grip disappears, and you hear water splashing loudly (aquaplaning / Vattenplaning). What is the right action?',
    o: [
      'Slam the brakes hard and steer sharply toward the shoulder',
      'Ease off the accelerator smoothly to let speed drop naturally, hold the steering wheel steady straight ahead, and avoid braking or sharp steering until the tyres regain grip',
      'Press the throttle harder to spin water out of the treads',
      'Quickly shift an automatic gearbox from D to R to slow down',
    ],
    e: 'During aquaplaning, tyres float on a film of water. Braking hard or turning sharply causes violent skidding the instant grip returns. Release the accelerator and steer straight until tyres bite again.',
  },
  q42: {
    p: '[Scenario] Braking hard in an emergency on snow/ice in an automatic car with ABS, you feel rapid pulsing vibrations and clicking through the brake pedal. What should you do?',
    o: [
      'Lift halfway off the pedal and pump the brakes manually',
      'Keep full, steady pressure on the brake pedal without lifting off while calmly steering around the hazard',
      'Pull the electronic parking brake immediately',
      'Push the selector into P to lock the drive wheels',
    ],
    e: 'Pedal pulsing means ABS is actively preventing wheel lockup so you retain steering control. Keep pressing hard and steer around obstacles.',
  },
  q43: {
    p: '[Scenario] In town, a pedestrian holding a white cane (Vit käpp) stands at the kerb by a pedestrian crossing, not yet stepping onto the stripes, with the cane slightly raised. How should you act?',
    o: [
      'Continue driving past until their foot steps onto the stripes',
      'Slow down smoothly and come to a calm, full stop to let them cross safely without ever honking',
      'Give two short horn beeps to signal you are passing',
      'Swerve into the oncoming lane to bypass them quickly',
    ],
    e: 'A white cane (sometimes with red rings for deafblindness) identifies a visually impaired pedestrian. Always stop calmly in good time and never use the horn to startle them.',
  },
  q44: {
    p: 'A 7-year-old child measuring 125 cm tall is travelling in your car. Under Swedish child restraint laws, what must be used?',
    o: [
      'An adult three-point seatbelt alone is sufficient',
      'Children shorter than 135 cm must use an approved child restraint device (such as a booster cushion/seat — Bälteskudde/Bältesstol) together with the seatbelt',
      'No extra device is needed if seated in the rear middle seat',
      'A rear-facing infant carrier until age 10',
    ],
    e: 'Swedish law requires all children under 135 cm to use an approved child restraint suited to their height/weight so the diagonal belt sits across the shoulder/collarbone and lap belt low on the hips rather than across the neck or abdomen.',
  },
  q45: {
    p: '[Scenario] You are carrying 3 passengers and the front passenger airbag is ACTIVE (enabled). A friend wants to place a rear-facing infant seat (Bakåtvänt babyskydd) in that front seat. What should you decide?',
    o: [
      'Allow it since dual airbags provide double protection',
      'Allow it after sliding the front seat all the way back',
      'Strictly forbid it — NEVER place a rear-facing child seat in front of an active frontal airbag, as deployment can fatally injure the child; put it in the rear or properly deactivate the airbag first',
      'Have the friend hold the baby in their arms in the front seat',
    ],
    e: 'An inflating frontal airbag strikes the back of a rear-facing child seat with explosive lethal force. Rear-facing child seats may only be mounted in front if the frontal airbag is officially deactivated.',
  },
  q46: {
    p: 'Between which dates in Sweden must passenger cars be fitted with winter tyres (Vinterdäck) whenever winter road conditions (Vinterväglag) exist or are expected?',
    o: [
      '1 October – 15 April',
      '1 November – 15 March',
      '1 December – 31 March',
      '15 December – 28 February',
    ],
    e: 'Winter tyres are mandatory from 1 December to 31 March during winter road conditions. Studded tyres (Dubbdäck) are permitted from 1 October to 15 April (or longer if winter conditions occur).',
  },
  q47: {
    p: 'What are the legal minimum tread depths (Mönsterdjup) for passenger car winter tyres (in winter conditions) and summer tyres in Sweden?',
    o: [
      'Winter ≥ 1.6 mm; Summer ≥ 1.0 mm',
      'Winter ≥ 3.0 mm; Summer ≥ 1.6 mm',
      'Winter ≥ 4.0 mm; Summer ≥ 3.0 mm',
      'Both winter and summer ≥ 2.0 mm',
    ],
    e: 'Legal minimums are 3.0 mm for winter tyres during winter conditions and 1.6 mm for summer tyres (though ≥3 mm is strongly recommended for summer wet-grip and aquaplaning resistance).',
  },
  q48: {
    p: '[Scenario] Fitting winter tyres onto your front-wheel-drive automatic car, you find two tyres have 7 mm tread and two have 4 mm tread. Which axle should the two better (7 mm) tyres go on?',
    o: [
      'Front axle, because front wheels handle both drive and steering on a FWD car',
      'Always the REAR axle (Bakaxeln) regardless of FWD, RWD, or AWD, to minimise dangerous rear-end skidding (oversteer)',
      'Diagonally (front-left and rear-right)',
      'It makes no difference on front-wheel-drive cars',
    ],
    e: 'Always mount the tyres with the best grip/tread on the rear axle regardless of drivetrain. Rear-axle loss of grip causes sudden spin-outs (sladd) that are far harder to recover than front-wheel understeer.',
  },
  q49: {
    p: 'On a car equipped with Electronic Stability Control (ESC / Antisladdsystem), what CAN and CANNOT the system do?',
    o: [
      'Halve braking distance on ice',
      'Brake individual wheels to counteract skids and dramatically improve directional stability, but it cannot overcome physical friction limits or shorten straight-line braking distance',
      'Replace the need for winter tyres in winter',
      'Automatically yield under Högerregeln at junctions',
    ],
    e: 'ESC is a highly effective skid-prevention system, yet it remains bound by tyre-to-road physics and cannot bend the laws of friction or reduce straight-line stopping distances.',
  },
  q50: {
    p: 'With a standard Swedish Category B licence (no BE or B96 extension), you drive an automatic EV with a gross vehicle weight (Totalvikt) of 2,200 kg. What maximum trailer Totalvikt may you legally tow?',
    o: [
      'Up to 750 kg light trailer only',
      'Up to 1,300 kg trailer Totalvikt (so car + trailer Totalvikt ≤ 3,500 kg, and not exceeding the car’s approved towing limit)',
      'A 2,050 kg caravan (4,250 kg combined)',
      'Pure EVs are legally barred from towing trailers',
    ],
    e: 'With standard Category B: you may always tow a light trailer ≤ 750 kg (even up to 4,250 kg combined); for trailers > 750 kg, the combined Totalvikt of car + trailer must not exceed 3,500 kg (3,500 - 2,200 = 1,300 kg), while obeying the vehicle’s max towing rating.',
  },
  q51: {
    p: 'During pre-drive safety checks (Säkerhetskontroll), you press and hold firm pressure on the brake pedal of an automatic car and feel it slowly sinking further down. What does this indicate?',
    o: [
      'Normal operation of automatic hill-hold',
      'A likely hydraulic leak or internal master-cylinder fault posing serious brake-failure risk — do not drive; get it repaired',
      'New brake pads needing a few kilometres to bed in',
      'Slightly high tyre pressure',
    ],
    e: 'A healthy brake pedal should feel firm and hold steady (stumt). A spongy pedal or one that sinks slowly under steady foot pressure indicates hydraulic leakage, air in lines, or master-cylinder failure.',
  },
  q52: {
    p: 'When carrying cargo that protrudes more than 1 metre behind the rear of the vehicle, what warning marking is legally required?',
    o: [
      'No marking in daylight; a red cloth at night only',
      'A clear, conspicuous flag or warning marker (e.g., red/yellow cloth or reflector) in daylight, plus a red rear light and red reflector in darkness/poor light',
      'Cargo may never extend more than 50 cm past the rear',
      'Opening the tailgate with hazard lights on waives all marking rules',
    ],
    e: 'Cargo projecting >1 m behind (or ≥1 m ahead, or <1 m if poorly visible) must be clearly marked: high-visibility flag/marker in daylight, white lamp/reflector forward and red lamp/reflector rearward in darkness. Total width with load may not exceed 260 cm (max 20 cm projection per side).',
  },
  q53: {
    p: 'If front-seat head restraints (Nackstöd) are adjusted too low (supporting the neck instead of the back of the head), what severe injury risk increases in a rear-end collision?',
    o: [
      'Airbags fail to deploy',
      'Severe backward whipping of the cervical spine — whiplash injury (Whiplashskada)',
      'Slightly more fatigue with no safety impact',
      'Seatbelt pretensioners fail to lock',
    ],
    e: 'Position the top of the head restraint roughly level with the top of your head (supporting the centre of the back of the head) and close to the head to prevent violent neck hyperextension in rear impacts.',
  },
  q54: {
    p: 'Can you fit studded winter tyres (Dubbdäck) on the front axle and studless friction winter tyres (Friktionsdäck) on the rear axle of the same car?',
    o: [
      'Yes, as long as all four are winter tyres',
      'Prohibited — mixing studded and non-studded tyres on a vehicle creates severe front-rear grip imbalance and skid risk',
      'Allowed on AWD automatic cars only',
      'Legal if studded tyres are on the rear and friction tyres on the front',
    ],
    e: 'Mixing studded and studless tyres on the same vehicle is prohibited because extreme front-vs-rear grip differences on ice trigger uncontrollable spin-outs. Moreover, if the towing car uses studded tyres in winter conditions, a braked/towed trailer must also have studded tyres.',
  },
  q55: {
    p: 'On a cold winter morning in Sweden, what is the best practice for starting and driving off in a petrol/hybrid automatic car from an environmental and engine-care standpoint?',
    o: [
      'Leave the car idling in P for 10 minutes until the cabin is warm',
      'Clear snow and ice from windows for full visibility, then drive off immediately and accelerate gently so engine and catalytic converter warm up fast (most municipalities limit idling to ≤1 min)',
      'Rev heavily right after ignition to raise coolant temperature quickly',
      'Keep cabin heating off until arriving at your destination',
    ],
    e: 'Cold idling pollutes heavily and heats the catalytic converter very slowly. After clearing all windows and lights of snow/ice, drive away smoothly right away.',
  },
  q56: {
    p: 'Driving an automatic car onto a Swedish city street designated as "Miljözon Klass 2" (Low Emission Zone Class 2, e.g., Hornsgatan in Stockholm), which passenger cars are permitted?',
    o: [
      'All petrol cars (including old Euro 3) and all diesel cars',
      'Petrol cars meeting at least Euro 5, diesel cars meeting at least Euro 6, plus pure EVs, hydrogen, and gas vehicles',
      'Battery EVs only — any combustion engine is banned in Class 2',
      'Any car equipped with an automatic gearbox',
    ],
    e: 'Miljözon Klass 2 requires passenger cars to meet at least Euro 5 (petrol) or Euro 6 (diesel), while pure EVs, hydrogen, and gas vehicles are permitted. (Class 3 is the strictest zero-emission zone.)',
  },
  q57: {
    p: '[Scenario] Driving your automatic car down an urban boulevard, a traffic light 150 m ahead just turned red. What is the safest and most eco-friendly (Eco-driving) approach?',
    o: [
      'Keep accelerating at 50 km/h and brake hard 20 m before the stop line',
      'Shift into N and coast to the line',
      'Lift off the accelerator early in D (or B regen mode on EVs/hybrids) to coast smoothly toward the junction — ideally catching the green wave without coming to a dead stop',
      'Accelerate until automatic emergency braking (AEB) stops the car',
    ],
    e: 'Eco-driving centres on looking far ahead and lifting off early: modern cars cut fuel supply to zero when coasting in gear (and EVs/hybrids regenerate electricity) while sparing brakes and tyres.',
  },
  q58: {
    p: 'Which vehicle exhaust gas is directly proportional to fossil fuel consumption, drives global warming, and CANNOT be removed by a catalytic converter?',
    o: [
      'Carbon monoxide (CO)',
      'Nitrogen oxides (NOx)',
      'Carbon dioxide (CO₂)',
      'Hydrocarbons (HC)',
    ],
    e: 'Catalytic converters dramatically reduce CO, HC, and NOx, but they cannot eliminate CO₂. Lowering fossil CO₂ requires using less fuel (eco-driving/lower speed) or switching to electricity/renewable fuels.',
  },
  q59: {
    p: 'Which everyday habit quietly increases fuel/energy consumption and emissions the most?',
    o: [
      'Keeping tyres inflated to recommended full-load pressure',
      'Leaving an empty roof box (Takbox) mounted year-round and carrying tens of kilos of unneeded items in the boot',
      'Lifting off the accelerator early before downhill stretches',
      'Carpooling to reduce solo car trips',
    ],
    e: 'An empty roof box creates heavy aerodynamic drag (+10–20% consumption at motorway speeds), and unnecessary extra weight or low tyre pressure further drives up energy use.',
  },
  q60: {
    p: 'Under Swedish law, what are the blood alcohol concentration (BAC) thresholds for drink driving (Rattfylleri) and aggravated drink driving (Grovt rattfylleri)?',
    o: [
      '0.5‰ and 1.5‰',
      '0.2‰ and 1.0‰',
      '0.8‰ and 2.0‰',
      '0.0‰ and 0.5‰',
    ],
    e: 'Sweden enforces strict limits: BAC ≥ 0.2‰ (breath ≥ 0.10 mg/L) is Rattfylleri; BAC ≥ 1.0‰ (breath ≥ 0.50 mg/L) is Grovt rattfylleri.',
  },
  q61: {
    p: '[Scenario] After drinking heavily Friday night, you wake at 08:00 Saturday feeling slightly hungover, take a 30-minute sauna, cold shower, and drink two black coffees. May you drive to the supermarket now?',
    o: [
      'Yes, sauna and black coffee flush alcohol out of your body',
      'No — only your liver and time eliminate alcohol; saunas, coffee, and exercise do not lower BAC, and a hangover also severely impairs reaction and judgement',
      'Yes, if you drive slowly along side streets',
      'Legal if the shop is under 3 km away in an automatic car',
    ],
    e: 'Nothing speeds up alcohol metabolism (the body burns roughly 0.1–0.15‰ per hour). Morning-after driving ("dagen efter") is one of the most common ways drivers are caught over the 0.2‰ limit in Sweden.',
  },
  q62: {
    p: '[Scenario] Driving solo at 03:30 with 40 minutes left, you realise you cannot remember driving the last 5 km and your eyelids feel extremely heavy. What should you do?',
    o: [
      'Open all windows for cold air and turn up the stereo to push through',
      'Pull into a safe rest area, drink a caffeinated beverage if helpful, and immediately take a 15–20 minute power nap before continuing',
      'Increase speed slightly so you reach bed sooner',
      'Engage cruise control and lane keeping so you can rest your eyes briefly',
    ],
    e: 'Forgetting the last few kilometres signals imminent microsleep (Mikrosömn). Cold air and music only mask fatigue briefly, and cruise control reduces alertness further. Stop safely and sleep 15–20 minutes.',
  },
  q63: {
    p: '[Scenario] Stopped completely with your foot on the brake at a city red light during rush hour, you pick up your phone to tap out a three-word reply. Is this legal?',
    o: [
      'Yes, because the wheels are stationary',
      'Illegal — in Sweden you may not hold a mobile phone or other communication device while driving (including waiting at red lights or in traffic queues); you must park legally first',
      'Allowed in an automatic car if holding the foot brake',
      'Allowed as long as the reply takes under 5 seconds',
    ],
    e: 'Under Chapter 4 § 10e of the Traffic Ordinance, handheld use of mobile phones or distracting communication devices is prohibited throughout driving, including when stationary at traffic lights or in queues.',
  },
  q64: {
    p: 'A doctor prescribes a medication that causes drowsiness, but there is no red warning triangle on the box. Does that guarantee it is safe and legal to drive after taking it?',
    o: [
      'Yes — no red triangle means driving is legally permitted',
      'No — Sweden abolished mandatory red warning triangles on medicine boxes; the driver is always legally responsible for refraining from driving whenever medication or illness impairs safe control',
      'Any doctor-prescribed drug is legal to drive on even if dizzy',
      'Only restricted on motorways',
    ],
    e: 'No red triangle does NOT mean safe. Many sedating antihistamines, strong painkillers, and sleep aids lack the old symbol. Read the leaflet, ask your doctor/pharmacist, and never drive while impaired.',
  },
  q65: {
    p: '[Scenario] Recently licensed, you drive friends on a weekend trip while backseat passengers tease you for driving too cautiously and urge you to overtake before bends. How should you handle this peer pressure (Grupptryck)?',
    o: [
      'Speed up to avoid looking inexperienced',
      'Hold firmly to your safe pace and politely decline risky manoeuvres; if passengers keep distracting you, stop safely to address it',
      'Drive just 10 km/h over the limit to compromise',
      'Let rear passengers lean forward to spot oncoming traffic for you',
    ],
    e: 'The driver bears sole legal and moral responsibility for everyone in the car. Resisting peer pressure (Grupptryck) is a core safety competency for newly licensed drivers.',
  },
  q66: {
    p: '[Scenario] On a two-way single-lane street, the white car ahead suddenly brakes to a halt near a non-signalised pedestrian crossing with no signs explaining why it stopped. What should you do?',
    o: [
      'Assume it broke down and overtake on the left across the crossing',
      'Immediately suspect it stopped for an unseen pedestrian — never overtake before a pedestrian crossing; slow down and prepare to stop behind it',
      'Sound your horn to urge the car ahead to move',
      'Bypass it along the right-hand pavement',
    ],
    e: 'Overtaking or passing a vehicle that has slowed or stopped before a pedestrian crossing (or cycle crossing) is strictly forbidden and is a leading cause of hidden-pedestrian collisions.',
  },
  q67: {
    p: 'Which action on a Swedish motorway (Motorväg) is strictly illegal?',
    o: [
      'Driving smoothly at 100 km/h in the right lane',
      'Reversing 50 metres along the hard shoulder after missing your exit ramp',
      'Slowing progressively and activating hazard lights when approaching sudden heavy congestion',
      'Returning safely to the right lane after overtaking a slower truck',
    ],
    e: 'Reversing, making U-turns, or crossing the central reservation on motorways and expressways (Motortrafikled) is strictly prohibited. If you miss an exit, drive on to the next exit.',
  },
  q68: {
    p: 'Under the Swedish private practice driving (Privat övningskörning) rules effective 1 August 2026, which statement about supervisors (Handledare) is correct?',
    o: [
      'Anyone licensed for 1 year can supervise without Transportstyrelsen approval',
      'Although the mandatory classroom Handledarkurs was abolished from Aug 2026, the supervisor must still be approved by Transportstyrelsen, be at least 24, and have held a valid licence of the same category for at least 5 of the last 10 years',
      'Automatic cars require no supervisor during private practice',
      'The supervisor must be at least 30 and hold a manual licence to supervise automatic practice',
    ],
    e: 'Even after removing the compulsory supervisor course from 1 August 2026, strict supervisor criteria remain: formal Transportstyrelsen approval, minimum age 24, and holding the relevant category licence for at least 5 out of the past 10 years.',
  },
  q69: {
    p: '[Scenario] Turning right onto a residential side street without painted zebra stripes, you see a pedestrian walking along that street about to cross the mouth of the road you are turning into. Who has priority?',
    o: [
      'Without zebra stripes, the pedestrian must wait for the turning car',
      'Under the turning rule (Svängningsregeln), a turning vehicle must not obstruct pedestrians crossing the carriageway you are turning onto — slow down or stop to yield',
      'Signalling in advance requires the pedestrian to wait',
      'Only yield if the pedestrian is >10 m past the corner',
    ],
    e: 'Even without a marked pedestrian crossing, drivers turning into a junction (Svängningsregeln) must yield to pedestrians and cyclists crossing the road they are entering.',
  },
  q70: {
    p: 'What is the essential difference between the blue round sign with ONE red diagonal slash (C35) and the one with a red "X" cross (C39)?',
    o: [
      'Single slash = max 2h parking; red X = max 15 min parking',
      'Single slash = No Parking (Parkera banned, brief Stanna to load/drop off permitted); red X = No Stopping and No Parking (both Stanna and Parkera banned)',
      'Single slash applies only to trucks; red X to all automatic cars',
      'Single slash applies daytime only; red X nighttime only',
    ],
    e: 'C35 (one slash) prohibits parking but permits brief stopping to drop off/pick up passengers or actively load/unload goods. C39 (red cross) forbids stopping even for 10 seconds to let someone out.',
  },
  q71: {
    p: '[Scenario] Ahead in town, a parked car stands along the kerb with no driver inside, just 5 m from the edge of a T-junction. May you briefly stop directly behind it to drop off a passenger?',
    o: [
      'Yes, the car ahead is already parked there and you only stop for 10 seconds',
      'No — within 10 m of a junction (including T-junctions), BOTH parking and brief stopping (Stanna) for passenger drop-off are strictly prohibited',
      'Legal if you switch on hazard warning lights',
      'T-junctions are exempt from the 10-metre rule',
    ],
    e: 'Never imitate an illegally parked vehicle. Within 10 m of any intersection (including T-junctions), both stopping (Stanna) and parking (Parkera) are prohibited; hazard lights grant no exemption.',
  },
  q72: {
    p: '[Scenario] Setting off uphill from a snow-covered residential kerb in your FWD pure-electric automatic car, the front tyres begin spinning on the spot as you touch the pedal. What adjustment works best?',
    o: [
      'Floor the accelerator using instant EV max torque to power through the snow',
      'Keep the front wheels pointed straight, apply very gentle smooth throttle (enable Snow/Eco mode if equipped to soften torque), and gently rock back and forth slightly if stuck',
      'Switch off ESC stability control and floor it',
      'Keep the selector in P to warm the motor first',
    ],
    e: 'EVs and automatics deliver high low-end torque quickly. Heavy throttle polishes snow into ice. Straighten wheels, use gentle/Snow mode throttle, and avoid spinning the tyres.',
  },
  q73: {
    p: 'After a traffic collision, when should you move vehicles off the carriageway vs leave them in place after setting out a warning triangle?',
    o: [
      'Leave vehicles parked in a motorway lane for every minor scrape until police arrive',
      'If nobody is injured and it is a minor property scrape creating a hazard, take photos first and move cars to a safe spot to prevent secondary rear-end crashes; if people are seriously injured, prioritise life-saving aid, warning triangle, and calling 112',
      'No warning triangle is ever needed if insured',
      'Place the warning triangle 1 m directly behind the rear bumper',
    ],
    e: 'Preventing deadly secondary collisions is vital: place the warning triangle far enough back (~50–100+ m on rural/motorway roads) and clear minor non-injury scrapes off fast lanes once documented.',
  },
  q74: {
    p: 'On a 70 km/h rural road with no no-overtaking signs and a clear paved hard shoulder (Vägren), are you legally required to drive on the shoulder to let faster cars pass?',
    o: [
      'Yes, all cars under 70 km/h must stay on the shoulder permanently',
      'You may temporarily pull onto the shoulder to ease overtaking when visibility is clear and no cyclists, pedestrians, or obstacles are present, though it is not strictly mandatory — never enter the shoulder blindly in poor visibility',
      'Shoulders are exclusively for tractors; crossing the line brings an automatic fine',
      'Speed limit increases by 20 km/h when driving on the shoulder',
    ],
    e: 'Pedestrians, cyclists, and broken-down vehicles often use Swedish rural shoulders. Only use the shoulder briefly to facilitate overtaking when sightlines are completely clear ahead.',
  },
  q75: {
    p: '[Scenario] After a frosty night outdoors, you are late for work and scrape only an A4-sized peephole on the windscreen directly in front of the driver’s seat before setting off. Is this legal?',
    o: [
      'Yes, as long as you can vaguely see straight ahead',
      'Illegal — you must thoroughly clear frost, snow, and mist from the windscreen, front side windows, mirrors, and roof snow (so it cannot slide onto the screen under braking) before driving',
      'Legal after running wipers and defroster for 10 seconds',
      'Side windows only need to be clear on motorways',
    ],
    e: 'Peephole driving (Titthålskörning) risks heavy fines or even licence revocation for endangering road safety. Clear all essential glass, mirrors, lights, and heavy roof snow before moving off.',
  },
  q76: {
    p: 'At a railway level crossing (Järnvägskorsning), red warning lights are flashing but the barriers have not dropped yet. May you accelerate across the tracks?',
    o: [
      'Yes, if no train is visible and the barriers are still up',
      'Strictly prohibited — whenever red lights flash, bells ring, barriers move/are down, or a train approaches, you must stop safely before the line/crossing and wait',
      'Only prohibited once both barriers are fully horizontal',
      'Flashing red lights at night mean proceed with caution',
    ],
    e: 'Trains take hundreds of metres to stop and cannot swerve. Flashing red lights strictly prohibit crossing. Also ensure space exists on the far side before entering tracks so you never get trapped on them.',
  },
  q77: {
    p: 'Why does Swedish eco-driving guidance strongly advise walking or cycling for short trips under 2–3 km rather than taking a combustion-engine car?',
    o: [
      'Short drives break automatic gearboxes',
      'During the first few kilometres after a cold start, the engine and catalytic converter have not reached operating temperature, resulting in dramatically higher fuel use and exhaust pollution per km',
      'Swedish law bans car journeys under 3 km',
      'ABS fails to initialise on short trips',
    ],
    e: 'Until the catalytic converter heats up to ~300–400 °C (several minutes of driving), harmful exhaust gases pass out largely untreated and cold oil friction spikes fuel burn.',
  },
  q78: {
    p: '[Scenario] On an 80 km/h road behind a semi-trailer truck, the truck signals right and edges slightly right on a long straight stretch. What is the safest judgement?',
    o: [
      'The truck is guaranteeing a clear road — floor it past immediately',
      'The truck may be signalling to yield or preparing to turn right; you alone remain 100% legally responsible for verifying clear oncoming sight, no overtaking bans, and no car behind already overtaking you',
      'Pass on the right shoulder immediately',
      'It is a truck breakdown distress signal — stop right behind it',
    ],
    e: 'Even when a lorry driver flashes right as a courtesy, legal responsibility for safe overtaking always rests solely with the overtaking driver — and the lorry could also be swinging out for a tight right turn.',
  },
  q79: {
    p: 'When waiting at a long red light or closed railway crossing (e.g., over 1 minute) in an automatic car, how should you manage the vehicle safely and legally?',
    o: [
      'Turn off the car, unlock doors, and walk around outside',
      'For brief stops hold the foot brake (or Auto Hold); for longer waits such as level crossings, shift to P/engage parking brake and shut off the engine (stop-start does this automatically) to cut idling emissions while staying alert',
      'Select R at railway crossings to be ready to reverse',
      'Pull the handbrake while holding D and lightly pressing the throttle',
    ],
    e: 'Selecting P / parking brake and switching off the engine during longer stops (e.g., >1 min at level crossings) prevents accidental creep onto tracks and complies with Swedish municipal 1-minute idling bans.',
  },
  q80: {
    p: '[Scenario] Today you have a high fever (38.8 °C) and body aches, with an important 15-minute job interview ahead. After taking fever medicine and feeling slightly better, should you drive yourself?',
    o: [
      'Yes, if you stay slowly in the rightmost lane',
      'No — fever and acute illness severely impair reaction time, concentration, and peripheral vision; take public transport, a taxi, or arrange another driver',
      'Illness is never covered by traffic law as long as you have not drunk alcohol',
      'Automatic cars require minimal effort so fever has no impact',
    ],
    e: 'Chapter 3 § 1 of the Traffic Ordinance explicitly forbids driving whenever illness, fatigue, or any substance renders a person unable to drive the vehicle in a safe manner.',
  },
  q81: {
    p: 'Seeing this triangular warning sign with two equal-width crossed black lines (A28 Varning för vägkorsning) on a rural road, which right-of-way rule applies at the upcoming junction?',
    o: [
      'You are on a priority road and side traffic must yield',
      'A roundabout is ahead',
      'The right-hand rule (Högerregeln) applies — slow down and prepare to yield to vehicles approaching from the right',
      'Left turns and U-turns are banned ahead',
    ],
    e: 'Sign A28 depicts two equal-width lines, warning of an uncontrolled junction where Högerregeln applies. Do not confuse it with the priority-road junction sign (A29) which shows a thick trunk line.',
  },
  q82: {
    p: '[Scenario] On a wet, icy winter night you see the curve warning sign (A1) ahead in an automatic car. What is the correct speed and pedal rhythm before and inside the bend?',
    o: [
      'Enter at cruise speed and brake hard mid-bend if it tightens',
      'Lift off and complete your braking on the straight BEFORE entering the curve, then glide smoothly at steady low speed through the bend without sudden braking or throttle',
      'Shift to N before the bend and coast around',
      'Floor the throttle mid-corner to trigger kickdown for extra traction',
    ],
    e: 'Grip physics (friction circle): tyres sharing simultaneous braking and cornering forces easily exceed available grip on ice. Do all braking straight before the turn-in.',
  },
  q83: {
    p: 'Shown at the entrance of a street or bridge is a yellow round sign with a red border (C2 Förbud mot trafik med fordon). Which vehicles may drive in?',
    o: [
      'Bicycles and e-scooters may enter; only cars are barred',
      'Zero-emission battery EVs may enter',
      'All vehicles in BOTH directions are prohibited (cars, motorcycles, and bicycles, unless exempted by a supplementary plate)',
      'Prohibited only from your entry side; oncoming cars may exit',
    ],
    e: 'C2 is broader than C1 (No Entry): it prohibits all vehicular traffic in both directions (including cycling, though walking and pushing a bicycle is permitted).',
  },
  q84: {
    p: 'Past the "No overtaking" sign (C27), you catch up to a slow two-wheeled pedal cyclist on a straight road with clear visibility. May you overtake the cyclist?',
    o: [
      'Never — C27 bans passing anything on wheels',
      'Yes — C27 prohibits overtaking four-or-more-wheeled motor vehicles, but allows passing two-wheeled bicycles and two-wheeled mopeds without sidecars when safe',
      'Only if the cyclist rides off the asphalt onto grass',
      'Only pure EVs may overtake after this sign',
    ],
    e: 'C27 prohibits overtaking motor vehicles, while explicitly exempting two-wheeled bicycles and two-wheeled mopeds (provided visibility is clear and wide lateral clearance, e.g., ≥1.5 m, is maintained).',
  },
  q85: {
    p: 'After passing a "50" speed limit sign (C31) and then driving through an ordinary crossroad with NO new speed sign posted after the junction, what is the speed limit?',
    o: [
      'Automatically resets to the 70 km/h base limit',
      'Remains 50 km/h — speed limits stay valid past ordinary junctions until a different speed sign or zone-end sign appears',
      'Drops automatically to 30 km/h',
      'Depends on whether the street is one-way',
    ],
    e: 'Unlike many prohibition signs (which end at the next junction), speed limit signs (C31) continue to apply after intersections until changed by a new sign (note: traffic turning in from a side road without a repeated sign may face different local defaults).',
  },
  q86: {
    p: 'Before a junction you see the round blue sign with a white straight-ahead arrow (D1), yet your GPS tells you to turn right here. What must you do?',
    o: [
      'Turn right following the GPS since blue signs are merely advisory',
      'Go straight through — round blue signs are mandatory (Påbudsmärke) and legally prohibit turning right or left',
      'Turn right only when the traffic light is red',
      'Turn right freely because the sign simply marks a one-way street',
    ],
    e: 'D1 (round blue) is a mandatory instruction requiring you to drive only in the arrow’s direction. Always obey road signs over sat-nav and reroute safely further ahead.',
  },
  q87: {
    p: 'Which vehicle or driver is legally permitted on a motorway marked with the green Motorväg sign?',
    o: [
      'A Class I EU moped rated up to 45 km/h',
      'An automatic passenger car designed and legally permitted to travel at ≥ 40 km/h (including a learner driving with an approved supervisor)',
      'A 30 km/h youth-modified A-traktor',
      'A road racing cyclist riding on the motorway hard shoulder',
    ],
    e: 'Motorways are open only to motor vehicles constructed and permitted to travel at ≥ 40 km/h (cars, motorcycles, buses, trucks; Mopeds Class I/II, A-traktors, tractors, cyclists, and pedestrians are banned).',
  },
  q88: {
    p: 'On the right side of a city street stands a blue round sign with red border and one red diagonal slash (C35), with no extra plates. Before the next junction, may you stop at the kerb?',
    o: [
      'Park up to 24 hours if there is no meter',
      'Parking (Parkera) is banned, but brief stopping (Stanna) to pick up/drop off passengers or actively load/unload goods is allowed',
      'Even stopping for 5 seconds to drop off a passenger is illegal',
      'Parking is allowed on Sundays only',
    ],
    e: 'C35 prohibits parking (Parkera) until the next junction, while still permitting brief stops (Stanna) for passenger boarding/alighting or immediate loading/unloading without leaving the vehicle parked.',
  },
  q89: {
    p: 'Seeing the red-crossed blue sign (C39) by the kerb, a friend asks you to stop for 15 seconds to grab a parcel. Is this permitted?',
    o: [
      'Yes, if hazard lights are on and you stay in the driver’s seat',
      'No — C39 prohibits BOTH parking (Parkera) and stopping (Stanna), so even 15-second passenger drop-offs or parcel pickups are forbidden',
      'Allowed for 1 minute after 20:00',
      'Allowed as long as you do not delay a bus',
    ],
    e: 'C39 (No Stopping and No Parking) is the strictest prohibition: you may stop only if forced by traffic queues, signals, or immediate danger.',
  },
  q90: {
    p: '[Scenario] On a 90 km/h road, roadworks warning (A20) and a temporary 50 km/h limit are posted, though on Sunday evening machines sit idle with no workers present. May you drive through at 80 km/h?',
    o: [
      'Yes, temporary speed limits do not apply when no workers are present',
      'No — roadworks speed limits remain legally binding 24/7 until removed, and hazards like loose gravel, lane shifts, or road edges may still exist; strictly obey 50 km/h',
      'Drop only to 70 km/h in the evening',
      'Valid Monday–Friday 07:00–17:00 only',
    ],
    e: 'Unless restricted by a time plate, roadworks speed limits apply continuously day and night even when nobody is working — uneven asphalt edges, loose chippings, and narrow lanes remain hazardous.',
  },
  q91: {
    p: '[Scenario] Exiting a residential sloped garage across a pavement to join the street, an e-scooter (or cyclist) approaches rapidly along the pavement/cycle path 15 m to your left. Who has priority?',
    o: [
      'Your car is larger and to their right, so they must stop',
      'Utfartsregeln applies — you must yield to all pedestrians, cyclists/scooters, and vehicles on the pavement, cycle track, and road',
      'No need to yield if you stay clear of zebra markings',
      'Edge your car nose onto the cycle path first while waiting for a road gap',
    ],
    e: 'Leaving a garage, courtyard, or crossing a footway/cycleway always triggers Utfartsregeln: yield completely to traffic in all directions and never block the cycle path while waiting to join the carriageway.',
  },
  q92: {
    p: '[Scenario] Driving in the inner (left) lane of a two-lane urban roundabout, you plan to take the next exit right, yet another car is alongside you in the outer (right) lane continuing around. What should you do?',
    o: [
      'Signal right and cut across — the outer lane car must brake for you',
      'Never cut across another vehicle; changing lanes to exit carries a strict duty to yield — let it pass safely or simply stay in the inner lane for one extra loop to change lanes safely before exiting',
      'Turn on hazard lights, honk, and force your exit',
      'Stop abruptly in the inner lane until the outer lane clears',
    ],
    e: 'Exiting from an inner roundabout lane is a lane change (Körfältsbyte) and requires yielding to vehicles in the outer lane. Driving another loop around the roundabout when boxed in is safe and fully endorsed in driving tests.',
  },
  q93: {
    p: 'Before changing lanes (Körfältsbyte) on a multi-lane road, what is the proper observation and signalling sequence (Speglar–Blinkers–Döda vinkeln)?',
    o: [
      'Steer halfway into the next lane first, then check mirrors and signal',
      'Check interior/side mirrors → signal early → turn your head to verify the blind spot (Döda vinkeln) → change lanes smoothly → cancel signal',
      'Check only the centre interior mirror before moving over',
      'Signalling for 2 seconds gives automatic priority so no blind-spot check is needed',
    ],
    e: 'Indicators show intention — they never grant right of way. Follow: Mirrors → Signal → Shoulder blind-spot check → Smooth lane change → Cancel indicator.',
  },
  q94: {
    p: '[Scenario] At an intersection, a police officer holds up a hand signal ordering you to stop while the traffic light shows GREEN and a STOP sign stands on the corner. Whose instruction takes precedence?',
    o: [
      'The green traffic light',
      'The STOP sign (pause 1 s then go)',
      'The police officer’s hand signal — police instructions override traffic lights, road signs, and general rules',
      'Högerregeln resolves conflicts between the three',
    ],
    e: 'Sweden’s traffic hierarchy: 1) Police officer signals > 2) Traffic signals > 3) Road signs & markings > 4) General traffic rules.',
  },
  q95: {
    p: 'What is the key priority distinction between a Cycle Crossing (Cykelpassage) and a Priority Cycle Crossing (Cykelöverfart)?',
    o: [
      'Both are identical — cyclists always have unconditional priority',
      'At a Cykelöverfart (blue square sign B8 + speed-calming ≤30 km/h design) motorists MUST give way to cyclists; at an ordinary Cykelpassage, cyclists approaching from a cycle path must adjust speed/watch out, though turning or roundabout-exiting motorists must still yield',
      'Cars below 50 km/h need not yield at a Cykelöverfart',
      'Cars only yield when cyclists dismount and walk',
    ],
    e: 'At a Cykelöverfart (B8 sign, square markings, and ≤30 km/h road design), drivers have a direct statutory duty to give way to crossing cyclists. At an ordinary Cykelpassage, straight-ahead drivers do not automatically yield unless turning/exiting a roundabout, though mutual care to prevent collisions always applies.',
  },
  q96: {
    p: '[Scenario] Searching for street parking, you spot a 6-metre gap right across a private residential driveway entrance (Utfart) with no yellow lines or parking signs. May you park there unmanned while grabbing coffee?',
    o: [
      'Yes, up to 15 minutes if no sign forbids it',
      'No — parking (Parkera) in front of any entrance/exit (Utfart) is banned by law even with zero signs (only brief stopping that does not obstruct access is permitted)',
      'Allowed if you leave 1 m for pedestrians',
      'Allowed on weekends outside working hours',
    ],
    e: 'Certain bans apply everywhere without signs: within 10 m of junctions, within 10 m before pedestrian crossings, blocking any driveway/entrance (Utfart), obscuring road signs, in tunnels, or double parking.',
  },
  q97: {
    p: 'When stopping or parking along an ordinary two-way rural/urban road without specific opposite signs, on which side of the road must you generally park?',
    o: [
      'On the left side facing oncoming traffic',
      'On the right side in the direction of traffic (except on one-way streets)',
      'On either side if hazard lights are flashing',
      'Straddling the centre dashed line',
    ],
    e: 'On two-way roads, vehicles must stop and park on the right-hand side facing the direction of travel. One-way streets (Enkelriktad gata) are the main exception allowing left-side parking.',
  },
  q98: {
    p: '[Scenario] On a two-way city street with active oncoming traffic, you spot a kerbside gap on the left side and turn straight across into it nose-facing oncoming cars. Is this legal?',
    o: [
      'Legal as long as your wheels sit neatly inside the marked bay',
      'Illegal — on a two-way street you may not park facing against traffic on the left side; you must turn around and park with the flow on the right',
      'Legal if reflective tape is attached to the rear bumper',
      'Legal if automatic parking assist parks the car',
    ],
    e: 'Parking against the flow on the left of a two-way road violates Chapter 3 § 52 and creates severe blind-spot danger when pulling out past oncoming lanes.',
  },
  q99: {
    p: 'On a wide one-way street (Enkelriktad gata) with no parking ban on the left, may you park on the left side, and which way must the car face?',
    o: [
      'Left-side parking is always banned even on one-way streets',
      'Yes, left-side parking is permitted on a one-way street, and the car must face forward in the one-way direction of traffic',
      'Yes, and you may reverse in facing against traffic',
      'Must angle-park at 45 degrees',
    ],
    e: 'One-way streets permit parking on either the right or left side, provided the vehicle faces the permitted direction of travel.',
  },
  q100: {
    p: '[Scenario] Along a two-way road, the centre markings consist of a dashed line on YOUR side and a solid line on the oncoming side. Ahead is a slow car on a clear straight. May you cross the centre line to overtake?',
    o: [
      'No — whenever any solid line is present, overtaking is barred for both sides',
      'Yes — when the dashed line is closer to your side, you may cross safely to overtake and return (while oncoming drivers facing the solid line may not cross)',
      'Only after midnight 00:00',
      'Only if you remain in the left lane without returning right',
    ],
    e: 'With combined centre markings (M1/M3), the line closest to your side governs you: dashed on your side allows crossing when safe; solid on your side forbids crossing.',
  },
  q101: {
    p: 'Driving an automatic car on an urban priority road (Huvudled), you approach an unsignalised junction where a side street joins from the right. Do you have a duty to yield to traffic from that right-hand side street?',
    o: [
      'Yes, Högerregeln always requires yielding to traffic from the right',
      'No — you are on a priority road so side-road traffic must yield, though you must still keep a reasonable speed and stay alert in case someone pulls out',
      'Only if turning right; going straight does not require yielding',
      'If a bus approaches from that right-hand side street, you must stop unconditionally',
    ],
    e: 'Priority roads (Huvudled) override the right-hand rule: side-road vehicles facing Give Way/STOP signs must yield. (Note: you yield to buses signalling left to pull out of a BUS STOP on ≤50 km/h roads, not from ordinary side streets.)',
  },
  q102: {
    p: '[Scenario] Driving straight along an urban 50 km/h road, a bus in a right-hand bus bay closes its doors and switches on its LEFT indicator to pull out into your lane. What must you do?',
    o: [
      'Maintain speed and accelerate past ahead of the bus since you are going straight',
      'On roads signed 50 km/h or lower, approaching drivers have a legal duty to slow down and yield so a bus signalling from a bus stop can pull out safely',
      'Yield only if the bus carries a Huvudled plate',
      'Sound your horn so the bus waits until all cars pass',
    ],
    e: 'On roads with a speed limit of 50 km/h or less, drivers must slow down and yield (stopping if needed) to allow a bus signalling from a bus stop to pull out into traffic. On ≥60 km/h roads, the bus driver must wait for a safe gap.',
  },
  q103: {
    p: 'When two lanes merge into one in slow congested traffic (such as a narrowing 2+1 road or roadworks lane drop), what merging principle is required?',
    o: [
      'Left lane has absolute priority; right lane must stop indefinitely',
      'The zipper method (Blixtlåsprincipen / alternating cooperation): drivers take turns merging one-by-one smoothly',
      'Whoever has the stronger bumper or pushes faster goes first',
      'The right lane must reverse out of the merge zone',
    ],
    e: 'When two lanes fuse into one carriageway, drivers must cooperate smoothly using alternating zip-merging (Samspel / Blixtlåsprincipen) without cutting off or deliberately blocking adjacent cars.',
  },
  q104: {
    p: '[Scenario] Driving an automatic car in bright daytime sunlight, your light switch is on DRL as you enter a dimly lit single-lane tunnel over 100 m long. What must you check before entering?',
    o: [
      'Keep all lights off inside tunnels to prevent reflection glare',
      'Ensure low beams (Halvljus) and red taillights are switched ON, take off dark sunglasses so your eyes adapt quickly, and dip high beams to avoid dazzling others',
      'Switch on hazard lights and rear fog light inside the tunnel',
      'Front fog lights alone suffice with no taillights needed',
    ],
    e: 'Tunnels count as dark/poorly lit spaces where full low beams (Halvljus, lighting both front and rear) are required. Removing sunglasses before entering helps eyes adapt from bright daylight.',
  },
  q105: {
    p: 'When is it appropriate and legal to switch on the rear fog light (Dimbakljus)?',
    o: [
      'Whenever it rains or whenever driving on a motorway at night for extra visibility',
      'Only when dense fog, heavy snow, or torrential rain severely cuts visibility and creates high rear-end risk — and switch it OFF as soon as a driver behind spots you or visibility improves',
      '24 hours a day alongside low beams',
      'In city traffic jams to keep tailgaters back',
    ],
    e: 'Rear fog lights are intensely bright and dazzle following drivers or mask brake lights in normal rain/darkness. Use them strictly in severe visibility drops and turn them off once traffic behind has seen you.',
  },
  q106: {
    p: 'If one of your low-beam headlights fails completely during a night drive, what is the legally and safety-compliant course of action?',
    o: [
      'Continue a long trip normally since one headlight still works',
      'Driving at night on one headlight makes oncoming drivers mistake you for a two-wheeled motorcycle — do not continue long night journeys; pull over safely to repair, arrange recovery, or wait for daylight',
      'Switch on high beams permanently to replace the dead low beam',
      'Turn on the interior cabin light to continue driving in darkness',
    ],
    e: 'A single working headlight (especially on the left) in darkness hides your vehicle width and mimics a motorcycle, risking head-on collisions. Rectify bulb faults promptly or avoid continuing unlit long-distance driving.',
  },
  q107: {
    p: '[Scenario] In town, you approach an intersection without traffic lights or signs where a tram (Spårvagn) is approaching on central tracks from your LEFT. Must you yield to the tram?',
    o: [
      'No — under Högerregeln, the tram on your left must yield to your car',
      'Yes, you must yield to the tram — unless signals or signs direct otherwise, motor vehicles must give way to trams (which cannot swerve and need long braking distances)',
      'Only if the tram rings its bell',
      'Accelerate across the tracks before the tram reaches the junction',
    ],
    e: 'In Swedish tram cities (Gothenburg, Stockholm, Norrköping, Lund), trams do NOT yield under Högerregeln — cars must always give way to trams unless traffic lights or police instruct otherwise.',
  },
  q108: {
    p: 'When two oncoming cars arrive at an ordinary intersection and BOTH intend to turn to their respective LEFT, how do they normally pass one another?',
    o: [
      'Drive around behind each other’s rear bumper before turning left',
      'Usually turn left directly IN FRONT of each other (nose-to-nose) when visibility is clear and safe, while following painted guide lines at large or offset junctions',
      'One car drives straight across and makes a U-turn back',
      'Stop in the centre and roll down windows to decide',
    ],
    e: 'Passing in front of each other avoids crossing paths awkwardly, provided you check carefully for hidden straight-ahead traffic (especially motorcycles or cars masked behind the oncoming left-turning vehicle).',
  },
  q109: {
    p: '[Scenario] Waiting to turn left off a multi-lane road, a tall oncoming box van is waiting in the opposite inner lane to turn left too, blocking your view of the oncoming outer straight-ahead lane. What should you do?',
    o: [
      'Since the oncoming van stopped to turn left, the road must be clear — turn swiftly',
      'Hold inside your waiting area and never turn blind; peer carefully past or wait until the van turns and you clearly see the outer oncoming lanes are empty',
      'Honk steadily so any hidden oncoming car yields to you',
      'Turn halfway and stop across the middle of the oncoming lane to peek',
    ],
    e: 'One of the deadliest urban collision patterns: a tall oncoming turning vehicle easily hides a fast car or motorcycle travelling straight in the adjacent lane. Never commit to a blind turn across oncoming lanes.',
  },
  q110: {
    p: 'When is it permitted to sound the car horn (Ljudsignal) or flash headlights (Ljussignal)?',
    o: [
      'To hurry a car that hesitates 1 second after a green light',
      'Strictly to warn and prevent imminent danger (Fara) — e.g., blind bends or someone reversing unaware of you — never to vent anger or hurry pedestrians',
      'At every pedestrian crossing to alert walkers',
      'At night outside a friend’s apartment to call them downstairs',
    ],
    e: 'Audible and light warning signals may be used only to avert danger. Avoid unnecessary honking in residential areas at night and never startle elderly pedestrians, children, blind people, or animals.',
  },
  q111: {
    p: 'Parking in a municipal time-limited bay requiring a parking disc (P-skiva), how must you set the disc?',
    o: [
      'Set it to your planned departure time',
      'Set it to the nearest FOLLOWING half-hour or full-hour mark after you parked (e.g., arriving at 10:10 → set 10:30), displayed clearly inside the windscreen',
      'Set it to the exact arrival minute',
      'No P-skiva is needed if your automatic car has an electronic parking brake',
    ],
    e: 'Set the P-skiva pointer to the next upcoming half-hour or hour (närmast följande hel- eller halvtimme), e.g., 14:05 → 14:30. Returning later simply to wind the disc forward without moving the car is prohibited.',
  },
  q112: {
    p: '[Scenario] Approaching a congested traffic-light intersection, your direction is GREEN, yet cars ahead have completely filled the exit lane so entering means stopping in the middle of the box and zebra crossing. What should you do?',
    o: [
      'Drive into the middle of the junction anyway because you have a green light',
      'Wait outside the stop line / pedestrian crossing — even on a green light, you must not enter an intersection unless you can clear it without blocking cross-traffic or pedestrians',
      'Stop directly on top of the pedestrian crossing to claim your spot',
      'Bypass the queue via the right-hand bus lane',
    ],
    e: 'Even with a green signal, Chapter 3 § 27 prohibits entering an intersection, pedestrian crossing, or level crossing if traffic ahead prevents you from clearing it.',
  },
  q113: {
    p: 'In which situation may you activate your hazard warning lights (Varningsblinkers)?',
    o: [
      'As an immunity pass when double-parked under C39 to pick up takeaway food',
      'When forced to stop due to breakdown or emergency in a spot creating danger to others, or when encountering sudden severe motorway congestion to warn traffic behind',
      'Continuously while driving at 90 km/h in heavy rain',
      'To indicate driving straight through a roundabout',
    ],
    e: 'Hazard lights warn of an immobile hazard or sudden motorway queue stop. Never use them as an excuse to park illegally, and never drive normally with hazards flashing in rain.',
  },
  q114: {
    p: 'When a warning sign (such as Sharp Bend or Wild Animals) carries the supplementary plate shown ("↑ 150 m ↓"), what does it tell you?',
    o: [
      'The hazard begins 150 metres ahead from the sign',
      'The hazard or rule applies continuously along the next 150-metre stretch starting from the sign (Sträcka)',
      'Maximum allowed vehicle width is 1.50 m',
      'Restricted to vehicles up to 15 m long',
    ],
    e: 'Up-and-down arrows alongside a distance ("↑ 150 m ↓") indicate the continuous stretch length (T2 Sträcka); a plain distance without arrows ("150 m") indicates distance ahead until it begins (T1 Avstånd).',
  },
  q115: {
    p: '[Scenario] Approaching an unsignalised crossroad going straight with no signs facing you, you notice the back of an octagonal STOP sign on the LEFT side street, while the RIGHT side street has NO signs at all. What applies?',
    o: [
      'Since the right-hand street has no signs, Högerregeln still applies to you — prepare to yield to vehicles from the right',
      'Because the left road has STOP, you must be on a priority road with priority over the right too',
      'When the left has STOP, the right must be a one-way street',
      'Proceed at full speed without checking either side',
    ],
    e: 'Classic junction trap! Seeing a Give Way or STOP sign on the left cross-street does NOT guarantee you are on a Huvudled. Unless you saw a Huvudled diamond facing you, Högerregeln still governs vehicles from the right!',
  },
  q116: {
    p: 'What is the main difference between a Swedish motorway (Motorväg) and an expressway / semi-motorway (Motortrafikled)?',
    o: [
      'They are identical — merely regional names',
      'Both ban slow vehicles, pedestrians, cyclists, reversing, and U-turns; however, a Motorväg always has physically separated carriageways (≥2 lanes each way), whereas a Motortrafikled may lack a central divider or have alternating 2+1 single/double lanes',
      'Expressways allow cycling on the shoulder while motorways do not',
      'Automatic cars cannot exceed 80 km/h on an expressway',
    ],
    e: 'Access prohibitions on a Motortrafikled mirror Motorväg rules (no pedestrians, bicycles, mopeds, tractors, reversing, or U-turns), differing mainly in physical road layout and median separation.',
  },
  q117: {
    p: '[Scenario] Driving in town, you approach a non-signalised pedestrian crossing where two pedestrians stand on the kerb facing the road, clearly waiting to cross. You are 40 m away. What should you do?',
    o: [
      'Since their feet are not yet on the white stripes, maintain 50 km/h and drive past',
      'Slow down clearly in good time and come to a smooth stop before the crossing so they know it is safe to step out (avoiding abrupt last-second braking)',
      'Flash your high beams quickly to tell them to wait',
      'Give a short horn toot and pass first',
    ],
    e: 'Under Chapter 3 § 61, drivers approaching an unguarded pedestrian crossing must adjust speed in good time to yield to pedestrians who have stepped onto OR are clearly about to step onto (på väg ut på) the crossing.',
  },
  q118: {
    p: 'How do entry rules for ordinary passenger cars differ between a Pedestrian Street (Gågata) and a Living Street / Pedestrian-Priority Zone (Gångfartsområde)?',
    o: [
      'Through-driving on a Gågata is banned for ordinary cars (narrow exemptions like deliveries/residents at walking speed only); a Gångfartsområde permits cars to enter at walking speed while yielding to all pedestrians',
      'Both allow cars to drive through at 30 km/h',
      'Both completely ban all four-wheeled cars',
      'Pure electric automatic cars may drive 30 km/h on a Gågata',
    ],
    e: 'Gågata is far stricter (no general through-traffic; only narrow statutory exemptions at walking pace), whereas Gångfartsområde allows vehicles to drive in at walking pace provided pedestrians always have priority and parking is restricted to marked bays.',
  },
  q119: {
    p: 'Which parking offence is considered severe and frequently leads to immediate towing (Bärgning) at the owner’s expense?',
    o: [
      'Parking inside a paid municipal blue-line space',
      'Parking in a disabled bay without a valid PRH permit, blocking a fire/emergency access lane, blocking a driveway, or parking within 10 m before a pedestrian crossing',
      'Parking on your own private detached house driveway',
      'Parking on a wide rural verge 50 m past a junction',
    ],
    e: 'Unauthorised use of disabled spaces, obstructing rescue/emergency lanes, blocking entrances, and hazardous obstruction permit immediate towing alongside steep fines.',
  },
  q120: {
    p: '[Scenario] Driving in the right lane of a two-lane one-way road approaching a pedestrian crossing next to a traffic island (Refug), a van in the adjacent left lane stops at the crossing. What must you do?',
    o: [
      'The left lane stopping does not affect your right lane — continue at normal speed',
      'Never overtake or sweep past a vehicle that has slowed or stopped at a pedestrian crossing — slow down and stop too, as pedestrians hidden by the van may be crossing',
      'Honk to check it is clear and speed across',
      'Mount the right pavement to go around the island',
    ],
    e: 'Overtaking or passing a vehicle stopping/slowing for a pedestrian crossing or cycle crossing is strictly illegal regardless of traffic islands or multiple lanes.',
  },
  q121: {
    p: 'At 90 km/h with a 1-second reaction time, a driver’s reaction distance is roughly 27 m. If glancing at a phone doubles reaction time to 2 seconds, what does the reaction distance become?',
    o: [
      'Still 27 m',
      'About 36 m',
      'About 54 m (doubled — travelling over half a football pitch completely blind in 2 seconds)',
      'About 108 m',
    ],
    e: 'Reaction distance = speed × reaction time. At constant speed, doubling reaction time from 1 s to 2 s doubles reaction distance (27 × 2 = 54 m) before the foot even touches the brake pedal.',
  },
  q122: {
    p: 'If you raise speed from 30 km/h to 90 km/h (tripling your speed), how many times longer does the braking distance (Bromssträcka) become on the same surface?',
    o: [
      '3 times',
      '6 times',
      '9 times (3²)',
      '12 times',
    ],
    e: 'Braking distance scales with the square of speed: tripling speed increases braking distance by $3^2 = 9$ times, explaining why higher speeds dramatically escalate stopping distances and impact energy.',
  },
  q123: {
    p: 'On dry asphalt, a car at 50 km/h stops in ~25 m total. Under identical conditions at 70 km/h, roughly how fast is the car STILL moving when it reaches that same 25-metre point?',
    o: [
      'About 10 km/h — barely a tap',
      'Still around 50 km/h — hitting almost as hard as a completely unbraked 50 km/h collision',
      'Already completely stopped',
      'About 20 km/h',
    ],
    e: 'At 70 km/h, reaction distance alone eats ~21 m; at the 25-metre mark the brakes have barely begun biting, leaving ~50–55 km/h of residual speed — usually fatal to a pedestrian.',
  },
  q124: {
    p: '[Scenario] On a frosty -2 °C winter morning, you cross a river bridge whose tarmac looks dark and glossy while roads earlier looked dry and grey. What hazard should you anticipate?',
    o: [
      'River breeze dried the bridge deck for better grip',
      'Likely black ice (Svart halka) — bridges cool fast underneath and near moist air, forming invisible thin ice; ease off gently without hard braking or sudden steering',
      'Freshly laid tarmac — drive normally',
      'Black ice only forms below -15 °C',
    ],
    e: 'Bridges, overpasses, shaded forest stretches, and waterside roads freeze first near 0 °C, creating near-invisible black ice. Ease off early and keep inputs silky smooth.',
  },
  q125: {
    p: '[Scenario] Half-metre snowbanks block sight to the right at an uncontrolled urban junction signed 50 km/h where Högerregeln applies. How fast may you safely approach?',
    o: [
      'Up to 50 km/h since that is the posted limit',
      'Drop to a crawl (near standstill to peek safely) — the basic speed rule requires stopping within clear sight and yielding to any vehicle emerging from behind the snowbank on the right',
      '40 km/h with a horn beep',
      'Move into the left oncoming lane to see right earlier',
    ],
    e: 'Combining blind corners, Högerregeln, and winter grip requires adjusting speed far below the posted sign — often creeping slowly (Krypkörning at 10–15 km/h or pausing) until sight opens.',
  },
  q126: {
    p: '[Scenario] At night, an oncoming driver fails to dip blinding high beams, momentarily dazzling your eyes (Bländning). What should you do immediately?',
    o: [
      'Leave high beams on and stare back at their lamps',
      'Do NOT look into the headlights — shift your gaze toward the right-hand road edge line to hold your course, lift off and slow down promptly, and watch out for pedestrians on the verge',
      'Close your eyes for 3 seconds until it passes',
      'Steer left away from the lights',
    ],
    e: 'Looking straight into oncoming high beams causes prolonged afterimages. Focus toward the right edge line and immediately reduce speed so you can stop if an unseen pedestrian appears.',
  },
  q127: {
    p: 'When stopped briefly on the dark unlit roadside at night (e.g., checking a tyre close to the carriageway), which lights should you leave on?',
    o: [
      'Leave bright low beams or high beams shining forward',
      'Switch to parking/position lights (Parkeringsljus) plus hazard lights if appropriate — bright headlights blind oncoming drivers and create a dark shadow hiding anyone standing beside your car',
      'Turn off every exterior light completely',
      'Switch on the bright rear fog light instead of brake lights',
    ],
    e: 'Parked cars with dipped/full headlights on dazzle oncoming motorists into missing people around the stopped vehicle. Use Parkeringsljus to mark your vehicle outline safely.',
  },
  q128: {
    p: '[Scenario] At dusk at 80 km/h on a forest road, a huge elk (Älg) stands 30 m dead ahead, with heavy trees lining the roadside. When a collision seems nearly unavoidable, what is the safest survival principle?',
    o: [
      'Release the brakes and swerve blind into the roadside trees or deep ditch',
      'Brake hard straight ahead (ABS preserves steering) to shed speed rapidly; avoid hitting sturdy trees or oncoming cars, and if swerving room exists, aim behind the elk’s hindquarters since startled elk almost always bolt forward',
      'Accelerate hard to pass underneath the elk',
      'Pull the handbrake to roll the car sideways',
    ],
    e: 'Safety research confirms: brake maximally first (impact energy falls with speed squared). Never trade hitting an animal for a fatal head-on crash or solid tree impact; if able to steer past, pass behind the animal.',
  },
  q129: {
    p: 'Which wildlife species in Sweden carries a STRICT legal duty to call 112 and report a collision (Anmälningspliktigt vilt) even if the animal runs into the forest and your car has zero damage?',
    o: [
      'Hares and squirrels',
      'Elk (moose/Älg), roe deer (Rådjur), wild boar (Vildsvin), red/fallow deer, wolf, bear, lynx, wolverine, eagle, otter, and mouflon',
      'Seagulls and crows',
      'Hedgehogs and foxes',
    ],
    e: 'Section 40 of the Hunting Ordinance mandates calling 112 after hitting listed species (bear, wolf, wolverine, lynx, elk, red deer, fallow deer, roe deer, otter, wild boar, mouflon, eagle) so trained trackers can relieve suffering.',
  },
  q130: {
    p: '[Scenario] Driving a modern automatic car with Automatic Emergency Braking (AEB) and Adaptive Cruise Control (ACC) in a motorway blizzard, can you rely on ACC to detect slowing/sliding traffic ahead?',
    o: [
      'Yes, radar and cameras see better than human eyes in blizzards',
      'No — snow and slush quickly clog radar/camera sensors causing failures, and cruise control removes vital pedal feel for slippery patches; switch off cruise control and drive manually at reduced speed',
      'ACC halves icy braking distances automatically',
      'Law forbids disabling ACC in automatic cars',
    ],
    e: 'Never use cruise control or ACC in snow, slush, or icy conditions: packed snow blinds sensors unexpectedly and constant throttle masks wheelspin/grip cues.',
  },
  q131: {
    p: 'On an unlit rural road at night under low beams (Halvljus), roughly how far away are a pedestrian in dark clothes vs a pedestrian wearing a reflector (Reflex) visible?',
    o: [
      'Dark clothes ~20–30 m; wearing a reflector ~125 m (up to ~450 m on high beam)',
      'Dark clothes ~100 m; reflector ~150 m',
      'Both around 50 m — reflectors add little difference',
      'Dark clothes ~10 m; reflectors only work in daylight',
    ],
    e: 'Visibility comparison: Dark clothing ~20–30 m → light clothing ~60 m → good reflector ~125 m (low beam) / ~450 m (high beam). This explains why switching back to high beam promptly and slowing down save lives.',
  },
  q132: {
    p: '[Scenario] After autumn rain, you drive at 60 km/h into a forest road bend carpeted with wet fallen leaves. How do wet leaves affect grip?',
    o: [
      'Wet leaves absorb excess water and boost tyre grip',
      'Wet leaves can be as slippery as snow or ice ("autumn skid" / Hösthalka), sharply lengthening braking distances — slow well before bends',
      'With ABS engaged, braking on wet leaves equals dry tarmac',
      'Only manual RWD cars lose grip on wet leaves',
    ],
    e: 'Wet autumn leaves crushed under tyres release slimy sap and trap water, creating sudden low-friction "Hösthalka" without any frost or ice cues.',
  },
  q133: {
    p: 'The instant your rear wheels lose grip and begin skidding sideways (Sladd), what fundamental control input helps restore stability?',
    o: [
      'Floor the accelerator to spin the wheels faster',
      'Come off both throttle and brake so the tyres roll freely and regain grip, while smoothly steering into the direction the rear is sliding (counter-steering gently)',
      'Pull the parking brake hard to lock the rear wheels',
      'Shut eyes and hold full throttle',
    ],
    e: 'Skid recovery basics (supported by ESC): stop braking/accelerating so tyres roll instead of sliding, and steer smoothly in the direction of the skid without over-correcting into a secondary whip-skid (Retursladd).',
  },
  q134: {
    p: '[Scenario] Parked kerbside alongside a cycle lane and traffic flow, how does the "Dutch Reach" method help prevent hitting an approaching cyclist when opening the driver’s door?',
    o: [
      'Push the door wide open with your left hand, then glance back',
      'Check your left mirror, then open the door handle with your FAR (right) hand — naturally twisting your shoulders and head to scan the blind spot before easing the door open slightly',
      'Crack the door 30 cm immediately so traffic steers around it',
      'Selecting P and turning off the ignition guarantees safety',
    ],
    e: 'Chapter 3 § 46 requires ensuring opening a door causes no danger or obstruction. Using the right hand (Dutch Reach) forces a torso turn and direct visual check of the blind spot.',
  },
  q135: {
    p: 'Up to what age do Swedish traffic safety authorities and experts strongly recommend keeping children seated in a REAR-FACING child car seat (Bakåtvänd bilbarnstol)?',
    o: [
      'Switch forward-facing at 6 months old',
      'At least up to 4–5 years old (as long as the child fits the seat’s height/weight limits), because young children’s heavy heads and fragile necks are far better protected rear-facing',
      'Switch to a forward booster as soon as they walk at age 1',
      'Rear seat placement alone removes the need for rear-facing',
    ],
    e: 'In frontal crashes (the most severe), a rear-facing seat spreads impact forces across the child’s entire back and shell instead of snapping the fragile cervical spine forward. Sweden recommends rear-facing until at least age 4–5.',
  },
  q136: {
    p: '[Scenario] An unsecured 8 kg hard backpack sits loosely on the back seat when your car hits a barrier head-on at 50 km/h. Roughly what impact weight does that loose bag hit front occupants with?',
    o: [
      'Still 8 kg, stopped by the rear seatback',
      'Roughly 30–40× its own mass due to deceleration — striking forward with the force of over 300 kg!',
      'At most 16 kg',
      'At 50 km/h it will stay completely put',
    ],
    e: 'Unsecured heavy objects (laptop bags, toolboxes, unrestrained pets, flasks) become lethal missiles multiplying ~30–40× in weight in a 50 km/h crash. Stow cargo low against the rear seatback in the boot or strap it down.',
  },
  q137: {
    p: '[Scenario] Starting to overtake a truck at 80 km/h on a two-lane road, you draw alongside the trailer when an oncoming car suddenly crests a distant bend and you cannot complete the pass safely. What is the only life-saving choice?',
    o: [
      'Keep flooring the throttle and force the truck to slam its brakes',
      'Abort the overtake immediately! Ease off, brake smoothly (without skidding) back behind the truck into your former gap; never swerve onto the oncoming left shoulder',
      'Steer left off the road into the forest',
      'Flash high beams to force the oncoming car to stop',
    ],
    e: 'Aborting an overtake immediately (Avbryt omkörning) and tucking back behind the overtaken vehicle saves lives; pressing on into a head-on crash is almost always fatal.',
  },
  q138: {
    p: 'Statistically, which type of road suffers the highest proportion of fatal and severe injuries from head-on collisions and single-vehicle run-offs?',
    o: [
      '30 km/h town-centre streets',
      'Undivided two-way rural highways (Landsväg, 70–90 km/h) without a central median barrier — high speed combined with fatigue, lane drift, or risky overtaking',
      'Physically divided multi-lane motorways (Motorväg)',
      'Shopping-mall underground car parks',
    ],
    e: 'Under Vision Zero (Nollvisionen), undivided rural highways pose far higher fatality risk than motorways due to head-on crashes and roadside tree strikes — which is why Sweden builds 2+1 cable-barrier roads.',
  },
  q139: {
    p: '[Scenario] In thick fog (<40 m visibility) on a two-way rural road, dim red taillights appear ahead. Why is it dangerous to tuck closely behind those taillights assuming the driver ahead is guiding you?',
    o: [
      'The car ahead may suddenly accelerate away',
      'Fog severely distorts distance and closing speed ("fog illusion"); if the lead car brakes hard or sits broken down at the kerb, following closely guarantees a crash — drive only at a speed letting you stop within YOUR clear 40 m view',
      'Their taillights spoil your night vision',
      'Law requires overtaking slower cars in fog',
    ],
    e: 'Clinging to another car’s taillights in dense fog gives false security and triggers multi-car pileups when the lead driver makes a mistake. Match speed strictly to your own visible stopping distance.',
  },
  q140: {
    p: 'What is the core philosophy of Sweden’s road safety strategy "Vision Zero" (Nollvisionen)?',
    o: [
      'Capping all cars nationwide permanently at 30 km/h',
      'The long-term goal of zero fatalities and zero serious injuries: accepting that humans inevitably make mistakes, so road design (median barriers, roundabouts), vehicle safety, and speed limits must ensure mistakes are not fatal',
      'Abolishing all driving tests before 2030',
      'Requiring every driver to buy zero-deductible insurance',
    ],
    e: 'Adopted by the Swedish Parliament in 1997, Nollvisionen shifts responsibility across system designers and road users so that a single human error does not cost a life.',
  },
  q141: {
    p: '[Scenario] On a rainy urban street, a deep puddle fills the kerb next to a pavement where office workers wait at a bus stop. What happens if you blast through the puddle at 50 km/h?',
    o: [
      'Normal weather consequence with no fault on the driver',
      'It breaches the duty of care toward pedestrians AND unilateral water drag can violently yank your steering wheel sideways — slow down smoothly and avoid splashing pedestrians',
      'Going faster makes a smaller splash',
      'Just honk beforehand so pedestrians step back',
    ],
    e: 'Splashing pedestrians deliberately or negligently breaches Chapter 2 § 1 care obligations, and hitting deep standing water on one side creates strong asymmetric drag capable of pulling you off course.',
  },
  q142: {
    p: 'During emergency braking in an automatic car equipped with ABS, how do the brake pedal and steering wheel work together?',
    o: [
      'ABS allows you to keep full brake pressure while still steering the front wheels around an obstacle',
      'Triggering ABS locks the steering wheel straight',
      'ABS primarily cuts icy braking distances by 60%',
      'Non-ABS cars steer better on ice',
    ],
    e: 'Without ABS, locked front wheels slide straight like sled runners regardless of steering angle. ABS pulses individual brakes rapidly so wheels keep rolling just enough to let you steer out of danger.',
  },
  q143: {
    p: '[Scenario] Driving at motorway speed in summer, a loud bang bursts from your left front tyre and the steering pulls sharply left with heavy vibration — a sudden blowout (Punktering)! What is the safest response?',
    o: [
      'Slam the brakes hard immediately and yank the steering right',
      'Do NOT slam the brakes! Grip the steering wheel firmly straight, ease gently off the accelerator to let speed fall smoothly, switch on hazards, and brake softly only once stable to pull onto the right shoulder',
      'Shift your automatic selector quickly from D to P',
      'Open the door ready to jump out',
    ],
    e: 'Slamming the brakes during a high-speed blowout upsets balance and can flip or spin the car. Hold the wheel straight firmly, coast down off-throttle, and brake lightly only after regaining stability.',
  },
  q144: {
    p: 'When you see a pedestrian with a guide dog (Ledarhund) or holding a white cane marked with RED RINGS/STRIPES, what does it indicate?',
    o: [
      'An ordinary evening walker',
      'Deafblindness (Dövblind) — the person can NEITHER see your headlights NOR hear your horn or quiet electric vehicle; stop calmly with extreme care and yield completely',
      'A road maintenance inspector',
      'A pedestrian only permitted to cross at night',
    ],
    e: 'White cane with red markings denotes deafblindness. Especially when driving a near-silent EV (common with Villkor 78), never honk or assume they hear your car approaching.',
  },
  q145: {
    p: '[Scenario] Reversing (Backning) your quiet electric automatic car in a narrow residential street, bright sunlight glares across your reversing camera screen. What is your legal safety duty?',
    o: [
      'If parking sensors stay silent, you may reverse safely',
      'Cameras and sensors are only aids with blind spots (such as crouching toddlers or low bollards) — you must twist to look directly behind and around front corners, stepping out or using a guide if visibility is blocked',
      'Pedestrians bear sole liability if hit in a residential zone',
      'Checking only the two exterior side mirrors suffices for brisk reversing',
    ],
    e: 'Reversing carries heightened legal responsibility (Chapter 3 § 46) to ensure no person or property is endangered; sensors can miss small children or low obstacles.',
  },
  q146: {
    p: 'Why should you avoid habitually hugging the centre line on rural bends and junctions, keeping a sensible right-side lane position (Placering på vägen) instead?',
    o: [
      'Touching the centre line with a tyre is always illegal',
      'Keeping sensibly toward the right (with margin from the verge) creates maximum lateral buffer against oncoming drivers cutting corners',
      'Hugging the right makes automatic transmissions shift faster',
      'So tyres continually sweep gravel off the shoulder',
    ],
    e: 'Good lane positioning (Placering) keeps you slightly right of centre on straight/left-curving roads to guard against oncoming corner-cutters, while leaving comfortable margin on right bends.',
  },
  q147: {
    p: '[Scenario] Your car breaks down and loses power on a motorway, rolling to a stop on the right hard shoulder with two passengers aboard. Where is the safest place to wait for recovery?',
    o: [
      'Stay belted inside the rear seats scrolling phones until the tow truck arrives',
      'Switch on hazard lights, put on high-vis vests, evacuate ALL occupants out the RIGHT (away-from-traffic) doors behind the guardrail onto the grass bank, place a warning triangle 50–100+ m back, and call 112 / recovery',
      'Kneel directly in front of the bumper checking the engine',
      'Stand beside the motorway traffic lane waving at passing cars',
    ],
    e: 'Vehicles stopped on motorway shoulders are frequently struck by distracted or drowsy trucks. Evacuate everyone immediately via the safe side over the barrier — never sit inside or stand directly behind the car.',
  },
  q148: {
    p: 'Which detail is critical for wearing a three-point seatbelt (Bilbälte) safely in both summer and bulky winter clothing?',
    o: [
      'Pull it loosely over a thick puffy winter jacket',
      'Place the diagonal strap flat across the centre of the collarbone (off the neck/shoulder edge) and the lap strap low and tight across the pelvis/hips — unzip or pull back thick coats so slack cannot cause internal injury or submarining',
      'Pregnant occupants should pull the lap belt across the middle of the belly or leave it off',
      'Rear passengers need no seatbelt if airbags are fitted',
    ],
    e: 'Slack from puffy coats or a lap belt riding up onto the soft abdomen causes severe organ injury or "submarining" under the belt in crashes. Keep the lap belt snug across the pelvic bones.',
  },
  q149: {
    p: 'With a 1-second reaction time on dry asphalt, total stopping distance at 50 km/h is ~25 m. At double that speed (100 km/h), roughly how long are reaction distance and braking distance?',
    o: [
      'Reaction ~30 m, braking ~40 m (total ~70 m exact)',
      'Reaction ~30 m and braking ~40–50 m (4× the braking distance at 50 km/h), giving a total stopping distance of 70–80+ m',
      'Reaction ~15 m, braking ~20 m',
      'Total stopping distance simply doubles to 50 m',
    ],
    e: 'At 50 km/h: ~15 m reaction + ~10–12 m braking ≈ 25–27 m. Doubling speed to 100 km/h doubles reaction (~30 m) and quadruples braking (~40–50 m) → 70–80+ m total!',
  },
  q150: {
    p: '[Scenario] Driving east directly into a low morning sun, dust and grease film on your windscreen scatter the glare into a blinding white veil hiding cyclists ahead. What should you do first?',
    o: [
      'Speed up to clear the eastbound stretch sooner',
      'Slow down immediately, flip down the sun visor, put on sunglasses, and spray windscreen washer fluid (Spolarvätska) to clear the glare-scattering film',
      'Turn on high beams to overpower the sun',
      'Look down at the sat-nav screen to steer',
    ],
    e: 'Low Scandinavian sun angles combined with dirty windscreens cause sudden glare blindness. Keep glass clean inside and out, maintain wiper blades, and top up frost-resistant washer fluid.',
  },
  q151: {
    p: 'When encountering horse riders (Ryttare) or horse-drawn traffic along a rural road without a separate verge, why must you slow sharply and pass gently with wide clearance?',
    o: [
      'Horses hold the same legal emergency privilege as ambulances',
      'Horses are easily startled flight animals — high speed, honking, or flashing lights can panic a horse into throwing its rider or bolting into traffic',
      'Horses deliberately kick car tyres',
      'Accelerate past swiftly so the noise lasts a shorter time',
    ],
    e: 'Never honk, rev, or sweep past horses closely at high speed. Slow right down, give generous sideways space, and pass quietly.',
  },
  q152: {
    p: '[Scenario] Travelling at 80 km/h on a rural priority road, a car stopped at a side road on your right prepares to turn left into your path; you notice its driver only looked right (away from you) as the front wheels begin creeping forward. What is best?',
    o: [
      'Maintain 80 km/h — you have priority and any crash is their fault',
      'Recognise the danger cue ("no eye contact + creeping wheels")! Lift off immediately, cover the brake, and be ready to swerve/stop or give a short warning horn to prevent a crash',
      'Pull straight across into the oncoming lane to dodge',
      'Turn off headlights to avoid distracting them',
    ],
    e: 'Defensive driving (Defensiv körning): having legal right of way never justifies ignoring an obvious mistake. Watch drivers’ head turns/eye contact (Ögonkontakt) and front wheels to anticipate pull-outs.',
  },
  q153: {
    p: 'How should you distribute your visual scanning (Avsökning) while driving?',
    o: [
      'Fixate rigidly 5 metres ahead on the lead car’s brake lights',
      'Combine far-ahead scanning (150–300 m) with regular checks of speedometer, mirrors, and roadside verges, avoiding tunnel-like target fixation (Blickfixering)',
      'Stare continuously at the right white edge line',
      'Focus primarily on the centre infotainment map',
    ],
    e: 'Looking far ahead (Långt fram) gives smooth anticipation and early braking time, while mobile eyes prevent fixating on a single hazard ("look where you want to go").',
  },
  q154: {
    p: '[Scenario] Pulling out of a snowy motorway service area in heavy winter snow to rejoin the 110 km/h mainline, you feel snow packed in the wheel arches and a slightly delayed brake pedal response. What must you check first?',
    o: [
      'Keep accelerating — cold brakes warm themselves up on the motorway',
      'Stop safely right away to check that floor mats are not jamming pedals and clear wheel-arch ice; wet/snowy brake discs can ice over so initial braking feels weak — test brakes gently at low speed until firm before entering 110 km/h',
      'Press the throttle several times to melt the ice',
      'Rely on B-mode regen alone and ignore the foot brake',
    ],
    e: 'Deep snow or winter car washes coat brake discs with ice/water film, slashing initial braking grip, while ice clumps in arches can jam steering. Always test brakes lightly at low speed before joining fast traffic.',
  },
  q155: {
    p: 'Why is failing to switch high beams back on promptly after passing an oncoming car at 90 km/h at night a hidden fatal hazard?',
    o: [
      'It voids the manufacturer warranty',
      'Low beams illuminate only ~40–60 m, far shorter than the ~65–75 m total stopping distance at 90 km/h — leaving you overdriving your headlights and unable to stop for dark pedestrians behind the passing car',
      'Low beams consume more electricity than high beams',
      'Low beams switch off automatically after 23:00',
    ],
    e: 'Restoring high beams at the exact passing moment illuminates the dark zone behind the oncoming vehicle across 150–300 m so you spot pedestrians, cyclists, or broken-down vehicles in time.',
  },
  q156: {
    p: '[Scenario] In town, an electric scooter (Elsparkcykel) carrying TWO young riders wobbles unsteadily ahead toward a junction as if about to swerve across. How should you react?',
    o: [
      'Double-riding an e-scooter is illegal, so hold 50 km/h to teach them a lesson',
      'Slow early, cover the brake, and give wide clearance ready to stop — carrying passengers on e-scooters is illegal and makes them highly unstable, so defensive safety comes first',
      'Give a long horn blast to force them onto the grass verge',
      'Squeeze quickly past on the right beside the kerb',
    ],
    e: 'E-scooters count as bicycles under Swedish law and carrying passengers is prohibited, yet wobbling double-riders are common. Never insist on right of way against unstable vulnerable road users.',
  },
  q157: {
    p: 'Arriving at a crash scene with an injured, unconscious person who is still breathing, what is the proper first-aid priority sequence (L-ABC)?',
    o: [
      'Immediately drag every injured person out of the car onto the grass',
      'First secure scene safety against secondary danger (Livsfarligt läge) and call 112; unless fire/explosion threatens, avoid moving suspected neck/spine casualties, ensure an open airway (Andning), stop bleeding (Blödning), and keep warm against shock',
      'Give an unconscious victim hot water and painkillers',
      'Take photos for social media before calling 112',
    ],
    e: 'Swedish first-aid protocol L-ABC: L = Livsfarligt läge (prevent secondary crashes; move casualty only from fire/immediate mortal peril), A = Andning (open airway), B = Blödning (stem bleeding), C = Chock (keep warm and reassure), call 112 promptly.',
  },
  q158: {
    p: '[Scenario] Passing a large lorry in the motorway overtaking lane, you emerge from its wind shadow into a fierce crosswind gust (Sidvind) pushing your car sideways. What should you do?',
    o: [
      'Slam the brakes to the floor',
      'Ease speed slightly, hold the steering wheel firmly, and steer smoothly into the wind to maintain your line (watching for rebound when re-entering trees or bridge shelters)',
      'Steer sharply downwind',
      'Shift your automatic car into N to cut wind resistance',
    ],
    e: 'Sudden crosswinds strike upon clearing lorries, leaving forest cuts, or crossing bridges (e.g., Öresundsbron). Keep speed reasonable and apply calm steady counter-steering.',
  },
  q159: {
    p: 'Being stuck behind a slow vehicle on winding two-lane roads for kilometres makes you impatient and start tailgating. What is this state called and why is it hazardous?',
    o: [
      'Efficient slipstreaming that encourages the car ahead to speed up',
      'Stress & irritation driving — it erodes following margin, induces tunnel vision, and tempts reckless blind overtaking; drop back to a 3+ second gap, breathe deeply, or take a short pause',
      'It cools automatic gearboxes effectively',
      'It is completely normal and improves focus',
    ],
    e: 'Frustration and rushing lead directly to rear-end crashes and fatal overtaking mistakes. Dropping back widens your forward view and restores calm judgement.',
  },
  q160: {
    p: 'At a signalised urban junction where YOUR car faces a GREEN light, must you still stay alert for pedestrians crossing?',
    o: [
      'No — green for cars guarantees no pedestrians can legally be on the crossing',
      'Yes — distracted pedestrians wearing headphones may cross on red, AND when turning right or left on green, adjacent pedestrian crossings often show GREEN simultaneously so turning cars MUST yield!',
      'Turning cars on green have priority over green-light pedestrians',
      'You only need to check oncoming car lanes',
    ],
    e: 'Simultaneous green phases for turning traffic and parallel pedestrian/cycle crossings are standard in Sweden — turning motorists must ALWAYS yield to crossing pedestrians and cyclists.',
  },
  q161: {
    p: 'Which statement about the scope of a Swedish automatic Category B licence (Villkor 78) is FALSE?',
    o: [
      'Valid for driving pure battery electric cars (Elbil) with no clutch pedal',
      'Valid for driving automatic plug-in hybrid cars (Laddhybrid)',
      'Valid for driving cars with semi-automatic/paddle shifters that have NO clutch pedal',
      'Valid for driving a 6-speed manual car equipped with a conventional left-foot clutch pedal',
    ],
    e: 'The legal dividing line is strictly whether the vehicle has a manually operated clutch pedal (Kopplingspedal). Any vehicle with a clutch pedal is off-limits on Villkor 78; paddle-shift automatics without a clutch pedal are permitted.',
  },
  q162: {
    p: '[Scenario] Stopped at a steep icy uphill traffic light in an automatic car, how should you pull away smoothly when the light turns green without slipping backward or spinning the wheels?',
    o: [
      'Shift to R first then snap back into D to surge upward',
      'Use Hill Start Assist / Auto Hold (or smooth electronic parking brake release) and apply gentle progressive throttle to avoid spinning the drive wheels and skidding sideways',
      'Wait in N to roll back a bit before engaging D',
      'Hold brake with left foot and floor throttle with right foot for a launch start',
    ],
    e: 'Heavy throttle on an icy uphill spins drive tyres, destroying lateral grip and causing the nose or tail to slide sideways. Use Hill Hold / Auto Hold and feather the pedal smoothly.',
  },
  q163: {
    p: 'What does "N" stand for on an automatic shifter, and why must you NEVER coast downhill in "N" to save fuel?',
    o: [
      'Night mode — actually coasting in N saves the most fuel safely',
      'Neutral — coasting in N removes engine braking/regen, risks starving some automatic gearboxes of lubrication, AND actually burns MORE fuel idling than staying in D where fuel injection cuts to zero on overrun!',
      'Snow anti-slip mode',
      'Locks all four wheels',
    ],
    e: 'Coasting in N is an outdated carburettor myth: modern engines inject ZERO fuel while decelerating in D, whereas N forces fuel injection to maintain idle speed while forfeiting engine braking and harming gearbox cooling.',
  },
  q164: {
    p: 'What is the proper shutdown and parking sequence for an automatic car before stepping out (especially on an incline)?',
    o: [
      'Select P first, immediately lift off the foot brake, then apply the parking brake',
      'Hold the foot brake firmly until stopped → engage the parking brake (handbrake) → shift to P → switch off ignition (and angle front wheels toward the kerb on slopes)',
      'Select N only and turn off the ignition',
      'Switch off engine first, press brake, then select R',
    ],
    e: 'If you select P and release the foot brake on a hill before pulling the handbrake, the entire car’s weight rests against the small transmission parking pawl (Parkeringshake), causing harsh clunks and wear when shifting out later.',
  },
  q165: {
    p: '[Scenario] Creeping millimetre-by-millimetre (Krypkörning) into a tight parking bay in an automatic car with Auto Hold, the brakes grab jerkily each time it locks and unlocks. What helps?',
    o: [
      'Stab the throttle harder to overcome Auto Hold',
      'Temporarily switch OFF Auto Hold so you get smooth, continuous idle creep modulated solely by gentle right-foot brake pressure',
      'Hold the handbrake slightly raised while pressing throttle',
      'Press throttle and brake simultaneously with both feet',
    ],
    e: 'Disabling Auto Hold during tight precision manoeuvres restores predictable idle creep so you can regulate speed effortlessly with one foot on the brake alone.',
  },
  q166: {
    p: 'If your eyesight test for a Swedish Category B learner permit requires wearing glasses or contact lenses, what appears on the back of your driving licence?',
    o: [
      'Nothing — wearing glasses afterwards is optional',
      'Condition code "01" (e.g., 01.06 glasses or contact lenses) is printed in column 12; driving without them is illegal',
      'Limits daily driving to 2 hours',
      'Extends the probation period by 2 years',
    ],
    e: 'Just like Code 78 for automatic transmission, Code 01 (visual correction) is printed in column 12 (Villkor) on the reverse of the card and is legally binding in traffic and on tests.',
  },
  q167: {
    p: 'During which calendar period are studded winter tyres (Dubbdäck) generally allowed in Sweden, and where may they nonetheless be banned?',
    o: [
      '1 October – 15 April; banned on designated environmentally sensitive urban streets (e.g., Hornsgatan in Stockholm, and parts of Uppsala/Gothenburg) marked with Dubbdäcksförbud',
      '365 days a year on every street nationwide',
      '1 January – 28 February only',
      '1 December – 31 March, and banned on motorways',
    ],
    e: 'Studded tyres are legal from 1 Oct to 15 Apr (and outside those dates if winter road conditions exist or are expected). Because steel studs grind asphalt into hazardous PM10 dust, certain inner-city streets post Dubbdäcksförbud.',
  },
  q168: {
    p: 'Is it legal and safe to keep driving all summer (28 °C in July) on studless Nordic friction winter tyres (Friktionsdäck)?',
    o: [
      'Not banned by law, yet VERY hazardous — soft winter rubber softens excessively in summer heat, sharply lengthening dry/wet braking distances and ruining emergency handling',
      'Strictly prohibited by law in June–August',
      'Nordic friction tyres grip better and use less fuel in 30 °C heat than summer tyres',
      'Zero safety disadvantage as long as tread exceeds 3 mm',
    ],
    e: 'Only studded tyres have a seasonal ban; driving on studless Nordic winter tyres in summer is legal yet dangerous because soft cold-weather compounds lose stability and lengthen stopping distances dramatically on warm/wet roads.',
  },
  q169: {
    p: 'How do Kerb Weight (Tjänstevikt), Max Payload (Maxlast), and Gross Vehicle Weight (Totalvikt) on a Swedish registration certificate relate?',
    o: [
      'Totalvikt = Tjänstevikt (vehicle ready to drive with fluids + ~75 kg driver) + Maxlast (maximum authorised passenger and cargo weight)',
      'Tjänstevikt is always greater than Totalvikt',
      'Maxlast covers boot luggage only, excluding passengers',
      'Pure electric cars have no Totalvikt rating',
    ],
    e: 'Crucial distinction: Category B limits (3,500 kg) and trailer calculations look at registered maximum Totalvikt on the certificate — NOT the actual weighed mass (Bruttovikt) on that particular trip!',
  },
  q170: {
    p: '[Scenario] Your automatic car has a Totalvikt of 2,100 kg and you tow your friend’s empty double-axle trailer whose registered Totalvikt is 1,600 kg (actual combined weighed weight today is under 2,800 kg). Is this legal on a standard Category B licence?',
    o: [
      'Legal because the empty actual combined weight is under 3,500 kg',
      'Illegal (Olovlig körning)! For trailers >750 kg, standard Category B sums registered Totalvikt: 2,100 + 1,600 = 3,700 kg > 3,500 kg — B96 or BE entitlement is required even when the trailer is empty',
      'Legal if you stay below 60 km/h',
      'Pure EVs automatically get a 4,250 kg allowance',
    ],
    e: 'Licence entitlement for towing is always governed by combined registered Totalvikt (2,100 + 1,600 = 3,700 kg), regardless of whether the trailer is empty (Bruttovikt).',
  },
  q171: {
    p: 'During safety checks, a RED oil-pressure warning lamp or RED brake-system warning lamp stays lit after starting the car. What does a red warning lamp signify?',
    o: [
      'Both red and yellow lights simply remind you of the next routine service in 1,000 km',
      'RED means immediate danger / severe safety or mechanical fault (e.g., brake hydraulic loss or zero oil pressure) — stop safely and shut down immediately; do not drive on',
      'Wash the wheel sensors at a car wash to reset it',
      'Safe to ignore as long as D engages',
    ],
    e: 'Dashboard colour coding: Red = stop immediately / critical hazard; Amber/Yellow = check/service promptly (e.g., low tyre pressure, emissions fault, ABS warning); Green/Blue = active system indicator.',
  },
  q172: {
    p: 'Why must you NEVER switch off the ignition/power while a vehicle is rolling or being towed?',
    o: [
      'You can simply snap the steering lock while coasting',
      'Shutting off power disables power steering and brake vacuum boost AND risks engaging the mechanical steering lock (Rattlås), making steering impossible',
      'Electric power steering stays at full force with the power completely off',
      'Turning with one hand prevents the lock from clicking',
    ],
    e: 'Before moving or towing a car, keep ignition switched on sufficiently to prevent steering-lock engagement and be prepared for heavy unassisted steering and brakes if the engine is off.',
  },
  q173: {
    p: 'Under Sweden’s current periodic vehicle inspection (Kontrollbesiktning) schedule, when must a brand-new passenger car undergo its first inspection, and how often after age 5?',
    o: [
      'First inspection at 1 year old, then annually',
      'First within 36 months (3 years), second within 24 months after the first (year 5), and thereafter at least every 14 months ("3-2-14" rule)',
      'Pure EVs are exempt from inspections for life',
      'Exempt for 10 years if road tax is paid',
    ],
    e: 'Sweden’s rolling 3-2-14 month rule sets inspections at ≤36 months, then ≤24 months, then ≤14 months. Missing the deadline imposes an automatic driving ban (Körförbud).',
  },
  q174: {
    p: 'Which type of vehicle insurance is strictly compulsory by law for every registered vehicle in traffic, and what happens if coverage lapses?',
    o: [
      'Comprehensive insurance (Helförsäkring) is legally mandatory',
      'Motor Third-Party Liability insurance (Trafikförsäkring) is the sole mandatory policy (covering injuries and damage caused to others); going uninsured even briefly incurs hefty daily fines from TFF',
      'Mandatory only during winter months',
      'Pure EVs are insured free of charge by the government',
    ],
    e: 'Every active (Påställd) motor vehicle must carry Trafikförsäkring. Missing a single day triggers punitive daily fees from Trafikförsäkringsföreningen (TFF).',
  },
  q175: {
    p: 'Is it legal to pack luggage up to the roof inside the boot, blocking the interior rear-view mirror, and what safety principle applies?',
    o: [
      'Strictly illegal to ever block the rear window',
      'Legal provided both left and right exterior mirrors are intact, clean, and properly adjusted (as in panel vans), though keeping the rear window clear and cargo secured below seatbacks is safer',
      'You must unbolt the interior mirror first',
      'Parking sensors eliminate the need for any mirrors',
    ],
    e: 'When both wing mirrors give unobstructed rearward vision, blocking the interior mirror is lawful. Still, packing heavy luggage below seat-back height preserves all-round view and prevents cargo flying forward.',
  },
  q176: {
    p: 'After hitching a trailer (Släpvagn) to your automatic car’s towbar, which essential safety checks must you perform before setting off?',
    o: [
      'Simply ensure the coupling drops onto the towball; lights are optional',
      'Confirm the coupling lock is fully engaged, attach the breakaway safety cable (Katastrofvajer) to its dedicated towing-eye ring (not loosely looped around the towball neck), connect the plug and test all indicators/brake/tail lights, and release the trailer handbrake',
      'Let 50% of air out of the trailer tyres to prevent bounce',
      'Unplug the car’s brake lights so only trailer lights shine',
    ],
    e: 'Checking coupling latch engagement, dedicated attachment of the breakaway brake cable, all lighting functions, and full handbrake release are core Säkerhetskontroll items when towing.',
  },
  q177: {
    p: 'Preparing a car carrying 4 adults and a full boot of heavy luggage for a 500 km motorway trip, how should you adjust tyre pressures?',
    o: [
      'Deflate tyres by 20% to enlarge the contact patch',
      'Check COLD tyres and inflate to the "Full load" (Full last) pressures printed on the door-pillar or fuel-flap sticker — underinflation raises blowout risk, fuel consumption, and aquaplaning',
      'Always inflate to 5.0 Bar maximum',
      'Keep left and right tyres differing by 1.0 Bar',
    ],
    e: 'Always measure and adjust pressure when tyres are cold (never bleed warm tyres). Using the higher full-load pressure rating cuts sidewall flex/heat buildup and boosts aquaplaning resistance.',
  },
  q178: {
    p: 'Inside a "Miljözon Klass 3" (Environmental Zone Class 3 — strictest level), which vehicles are generally permitted to drive?',
    o: [
      'Ordinary Euro 6 petrol and diesel passenger cars',
      'Pure electric vehicles (EVs), hydrogen fuel-cell vehicles, and qualifying zero/ultra-low emission gas vehicles (with specific statutory plug-in/heavy exemptions)',
      'Any petrol automatic car equipped with start-stop',
      'Classic cars built before 1990',
    ],
    e: 'Miljözon Klass 3 targets city-centre zero-tailpipe zones where standard Euro 6 petrol and diesel cars are generally excluded.',
  },
  q179: {
    p: '[Scenario] Waiting 8 minutes at a -5 °C residential kerb to pick up a passenger, is it lawful to leave a combustion/hybrid car engine idling for cabin heat?',
    o: [
      'Yes, unlimited idling is permitted whenever temperatures drop below freezing',
      'Most Swedish municipalities ban stationary idling (Tomgångskörning) beyond 1 minute for combustion/hybrid engines — shut off the engine (pure EVs emit zero exhaust)',
      'Not counted as idling while sitting with hands on the steering wheel',
      'Shifting into N exempts the vehicle from idling bans',
    ],
    e: 'Local municipal ordinances across Sweden commonly cap idling at max 1 minute (exceptions apply only when held in traffic queues/signals).',
  },
  q180: {
    p: 'How do nitrogen oxides (NOx) and particulate matter (Partiklar) from road traffic harm health and the environment?',
    o: [
      'They merely mist up windscreens with no health effect',
      'NOx contributes to acidification, eutrophication, ground-level ozone, and airway irritation; fine particulates (diesel soot and studded-tyre road dust PM2.5/PM10) penetrate deep into lungs causing cardiovascular and respiratory disease',
      'They fertilise and strengthen roadside trees',
      'Only old two-stroke mopeds emit NOx',
    ],
    e: 'Key emissions breakdown: CO₂ drives climate warming; CO impairs oxygen transport in blood; HC + NOx form smog/ozone and acid rain; particulates harm heart and lung tissue.',
  },
  q181: {
    p: 'Lowering motorway cruising speed from 110 km/h to 90 km/h has roughly what effect on fuel/energy consumption and CO₂ emissions?',
    o: [
      'Virtually zero difference since the transmission stays in top gear',
      'Because aerodynamic drag increases sharply with speed, slowing from 110 to 90 km/h cuts consumption and emissions by roughly 15–25% while adding only ~12 minutes per 100 km',
      '90 km/h burns more energy because the trip takes longer',
      'Applies to heavy trucks only, not streamlined passenger cars',
    ],
    e: 'Power required to overcome air resistance rises with the CUBE of speed. Dropping from 110 to 90 km/h yields major petrol/EV range savings plus much higher crash survival.',
  },
  q182: {
    p: 'On a full life-cycle (Well-to-Wheel) basis in Sweden, which drivetrain/fuel choice delivers the lowest fossil greenhouse gas emissions?',
    o: [
      'Standard 95-octane petrol',
      'Standard fossil diesel',
      'Pure EVs charged with renewable electricity (hydro, wind, solar) or vehicles running on renewable biogas / HVO100',
      'Leaded petrol in an automatic car',
    ],
    e: 'Sweden’s electricity grid is overwhelmingly hydro, nuclear, and wind, making EVs and locally produced renewable biogas / HVO100 standout climate performers.',
  },
  q183: {
    p: 'Why do Swedish environmental rules strongly discourage washing cars with strong detergents on home asphalt driveways or beside street storm drains?',
    o: [
      'Tap water damages automatic car sensors',
      'Runoff laden with oil residues, heavy brake-dust metals, and detergents flows untreated down storm drains (Dagvattenbrunn) straight into lakes, streams, and drinking water — use a dedicated car wash (Tvätthall) with oil separators',
      'Car-wash runoff freezes asphalt instantly in summer',
      'Banned only in winter, permitted in summer',
    ],
    e: 'Storm drains (Dagvatten) in Sweden generally empty straight into natural waterways rather than sewage treatment plants, making proper wash bays essential.',
  },
  q184: {
    p: '[Scenario] At an office dinner you drink one 400 ml strong beer (5.2%) plus a small digestif liqueur. Two hours later you feel completely clear-headed and alert. May you drive your automatic car home?',
    o: [
      'Yes, feeling sober and walking a straight line is enough',
      'Never risk it — even one strong beer and a shot within two hours can push BAC near or above Sweden’s strict 0.2‰ limit, and people reliably overestimate sobriety; take public transport, taxi, or walk',
      'Drinking two black coffees guarantees <0.2‰',
      'Legal if sticking to streets ≤50 km/h',
    ],
    e: 'Sweden’s 0.2‰ limit is reached far more easily than most expect (for lighter individuals, a single 500 ml strong beer can exceed 0.2‰). Zero alcohol when driving is the only safe rule.',
  },
  q185: {
    p: 'Even at tiny blood-alcohol levels below 0.2‰, which driving faculty does alcohol impair FIRST?',
    o: [
      'Zero impairment occurs until 1.0‰',
      'Judgement, risk awareness, and self-criticism (creating false overconfidence), followed closely by peripheral visual scanning, fine coordination, and glare recovery',
      'It only makes speech louder while sharpening driving focus',
      'Only manual clutch timing is affected, not automatic driving',
    ],
    e: 'The cerebral cortex is affected first: even small amounts of alcohol dull caution and inflate confidence ("I drive great after one drink") before clumsiness becomes obvious.',
  },
  q186: {
    p: 'Driving after staying continuously awake for 18–24 hours produces error rates and slowed reaction times roughly equivalent to what blood alcohol concentration?',
    o: [
      'Hardly any measurable impairment',
      'Roughly equivalent to 0.5‰–1.0‰ blood alcohol — severe drink-driving territory!',
      'Equivalent to just 0.05‰',
      'Fatigue only slows reading signs, not reaction times',
    ],
    e: 'Studies confirm 20–24 hours without sleep impairs driving performance on par with ~0.8–1.0‰ BAC. Never drive long distances straight after overnight shifts or red-eye flights.',
  },
  q187: {
    p: '[Scenario] Using a mounted phone via Bluetooth hands-free for a demanding business negotiation involving pricing calculations while driving — is this both legal and safe?',
    o: [
      'Completely legal and carries zero distraction risk',
      'While it satisfies the handheld-device ban, mentally demanding calls cause severe "cognitive distraction" and inattentional blindness (looking straight at lights/pedestrians without registering them) — pull over safely for complex calls',
      'All Bluetooth hands-free calls are illegal in Sweden',
      'Only calls in English distract; native-language calls are safe',
    ],
    e: 'Hands on the wheel are not enough if the mind leaves the road. Hands-free calls impair situational awareness and peripheral detection almost as severely as handheld calls.',
  },
  q188: {
    p: 'When does "tunnel vision" (Tunnelseende) occur in traffic, and why is it dangerous?',
    o: [
      'Only inside highway tunnels',
      'At high speeds, under severe stress, fatigue, or intoxication, your useful peripheral field narrows sharply into a tight corridor, hiding children, animals, or cross-traffic entering from the sides',
      'It helps you spot distant hazards more clearly',
      'It disappears if you turn up instrument-cluster brightness',
    ],
    e: 'As speed climbs, visual focus pushes farther ahead while peripheral awareness shrinks dramatically from ~180° down to a narrow tunnel — worsened further by stress or tiredness.',
  },
  q189: {
    p: 'Compared with experienced drivers, why do newly licensed drivers (Oerfarna förare) experience elevated crash rates during their first few years?',
    o: [
      'Beginners drive too slowly and always get rear-ended',
      'Overestimating their vehicle-control skill (Överskattning), spotting combined hazards too late (bend + ice + blind spot), and speed/peer risk-taking',
      'Checking mirrors far too frequently',
      'Refusing to drive on motorways',
    ],
    e: 'Crash risk often spikes 6–24 months after passing when mechanical steering/pedals feel effortless ("false mastery"), yet hazard-anticipation experience is still maturing.',
  },
  q190: {
    p: '[Scenario] Running 20 minutes late to catch a flight, you sit behind a steady 75 km/h car on a winding 80 km/h two-lane highway. What is the rational decision?',
    o: [
      'Tailgate closely and overtake through tight gaps on bends to recover those 20 minutes',
      'Do the maths calmly: risky overtaking to raise average speed from 80 to 90 km/h over 50 km saves barely ~4 minutes — nowhere near 20 minutes, yet risks a fatal head-on crash; breathe, keep safe distance, and rebook if needed',
      'Turn on hazard lights and horn to overtake the whole queue',
      'Engage Sport mode and overtake across solid lines in bends',
    ],
    e: 'The "time-saving illusion" (Tidsvinst): drivers massively overestimate how much time speeding saves. Risking your life for 3–4 minutes is never rational.',
  },
  q191: {
    p: 'What is "selective perception" (Selektiv perception) while scanning an intersection?',
    o: [
      'Looking only for what you expect to see — e.g., scanning left/right solely for large cars and mentally filtering out an approaching narrow cyclist or motorcyclist ("looked but failed to see")',
      'Choosing to obey only blue traffic signs',
      'An electronic driver-assistance camera mode',
      'Checking only the left mirror at night',
    ],
    e: 'A classic cause of junction collisions: expecting cars makes the brain overlook narrower motorcycles and bicycles right in your field of view. Deliberately scan for "cycles, mopeds, motorcycles, pedestrians".',
  },
  q192: {
    p: 'After getting a licence, if you develop a medical condition that seriously impairs safe driving (e.g., uncontrolled epilepsy, severe sudden vision loss, or untreated severe sleep apnoea), what is your duty?',
    o: [
      'Keep driving until your 10-year licence renewal unless police stop you',
      'Stop driving immediately and seek medical evaluation; physicians also carry a statutory duty to assess fitness and notify Transportstyrelsen when required',
      'Legal to keep driving as long as a friend rides in the passenger seat',
      'Switch to an automatic EV to bypass medical fitness rules',
    ],
    e: 'Under Chapter 10 § 5 of the Driving Licence Act, both doctors (mandatory reporting for disqualifying conditions) and licence holders themselves hold strict legal/moral duties to prevent medically unsafe driving.',
  },
  q193: {
    p: 'What happens if a driver combines a tiny amount of alcohol (e.g., 0.15‰), severe fatigue, and a sedating cold medicine?',
    o: [
      'The three mild factors cancel each other out to zero effect',
      'They trigger a synergistic multiplier effect (Samverkanseffekt / 1+1>2), plunging the driver into acute drowsiness and loss of control far worse than any single factor alone',
      'As long as BAC stays below 0.2‰, reaction speed stays completely normal',
      'Applies only to heavy lorry drivers',
    ],
    e: 'Alcohol + fatigue + sedative medication amplify each other nonlinearly, easily causing sudden blackouts or severe lane drift even when alcohol alone sits below the 0.2‰ threshold.',
  },
  q194: {
    p: '[Scenario] Driving a pure electric automatic car in "one-pedal drive" mode on sheer ice, why can abruptly lifting completely off the accelerator cause unexpected skidding?',
    o: [
      'It immediately overcharges and ruptures the battery',
      'Strong lift-off regenerative braking often acts primarily on the driven axle (especially hazardous on RWD EVs) without 4-wheel ABS balancing — reduce regen (or enable Snow mode) on slick winter roads and brake smoothly with the pedal',
      'Lifting off instantly shifts the EV into Reverse',
      'One-pedal regen creates more grip on ice than dry tarmac',
    ],
    e: 'Modern EVs (frequent with Villkor 78) deliver strong regenerative braking on lift-off, which acts mainly through driven wheels. Softening regen on ice ensures smoother, four-wheel ABS-regulated deceleration.',
  },
  q195: {
    p: 'What common mistake earns electric and plug-in hybrid drivers heavy parking fines at Swedish public charging bays?',
    o: [
      'EVs may park free all day in any green/EV bay without plugging in',
      'Bays signed "Endast elfordon under laddning" (EVs only WHILE charging) require an active charging session within posted time limits — parking unplugged or overstaying after charging finishes gets fined',
      'EVs are exempt from parking fees everywhere across Sweden',
      'Drivers must remain seated inside with ignition on while charging',
    ],
    e: 'Charging bays (Laddplats) enforce active charging rules plus any time/fee plates — parking an EV there without charging or lingering once full violates local parking regulations.',
  },
  q196: {
    p: '[Scenario] Fourth in line behind a 30 km/h slow-moving tractor (displaying an orange LGF triangle) and three cars ahead, a 400 m straight opens up. What is the safest overtaking strategy?',
    o: [
      'Floor the throttle from fourth place and overtake all three cars plus the tractor in one sweep',
      'Be patient and NEVER sweep past a multi-car queue at once — a car ahead of you may suddenly pull out into your path without spotting you closing fast from behind; wait for ahead cars or overtake safely one by one',
      'Pass all four vehicles along the right shoulder',
      'Honk continuously until the three cars pull over to let you first',
    ],
    e: 'Queue overtaking (Omkörning av kö) causes devastating side-swipe and head-on crashes when car #2 or #3 pulls out to pass just as car #4 flies up their blind spot.',
  },
  q197: {
    p: 'Seeing an orange-centred, red-bordered truncated triangle (LGF-skylt) mounted on the rear of a tractor or youth-modified A-traktor alerts you to what critical hazard?',
    o: [
      'The vehicle is carrying hazardous chemicals',
      'It is a Slow-Moving Vehicle (Långsamtgående fordon) normally capped around 30–45 km/h — at 90–100 km/h you close the gap far faster than expected!',
      'It holds special priority over priority roads',
      'It is barred from using rear lights at night',
    ],
    e: 'LGF-skylt vehicles travel very slowly (30–45 km/h). Approaching one at 90–100 km/h creates massive speed differential; recognise the reflective orange triangle early and slow promptly.',
  },
  q198: {
    p: '[Scenario] During heavy snowfall, white lane markings and stop lines painted on the asphalt are completely hidden beneath snow. How do traffic signs and rules still apply?',
    o: [
      'Snow hiding the stop line cancels the STOP requirement',
      'Signs (inverted Give Way triangle, octagonal STOP, mandatory blue circles) remain fully valid by shape! At a snow-covered STOP junction, stop completely where you have a clear view before entering the crossroad and keep proper lane position',
      'When lines are hidden you may drive freely down the road centre',
      'Snow suspends all rules except Högerregeln',
    ],
    e: 'Distinctive sign silhouettes remain enforceable in snow; when a painted Stopplinje is covered or missing, stop completely right before entering the intersection at the edge of clear sight.',
  },
  q199: {
    p: 'Suppose you already hold a Category B licence with Villkor 78 (automatic only) and want to practise driving a MANUAL car on public roads/car parks to prepare for the manual test. Which rule applies?',
    o: [
      'Once you hold B-78, you may practise manual solo anywhere except motorways',
      'Practising manual on any public road, car park, or residential street still requires full private/school supervision (approved Handledare + green Övningskörning plate); solo manual driving on B-78 is Olovlig körning!',
      'Simply sticking a green Övningskörning sign lets you practise manual alone',
      'You must retake the theory exam before practising manual',
    ],
    e: 'Until you pass the manual Körprov to remove Code 78, driving a manual car on public areas without an approved Handledare (or driving instructor) and Övningskörning plate is unlawful driving without entitlement.',
  },
  q200: {
    p: '[Scenario] Taking the official Trafikverket Category B theory exam (Kunskapsprov), at question 58 you encounter an unfamiliar scenario question and suspect it is one of the 5 ungraded test questions (Testfrågor). What should you do?',
    o: [
      'Leave it blank to save time since it might not count',
      'Treat all 70 questions equally and answer thoughtfully — the 5 test questions are randomly mixed with zero markings, and wrong answers incur NO penalty, so never leave any question blank',
      'Raise your hand and ask the invigilator if it is scored',
      'Pick any random button immediately and submit',
    ],
    e: 'Because test questions are completely indistinguishable from the 65 scored items and wrong answers are never penalised negatively, flag tricky items, manage your 50 minutes calmly, and answer all 70 questions carefully.',
  },
};
