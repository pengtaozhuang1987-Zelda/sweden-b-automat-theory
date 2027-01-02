import { QuestionEnEntry } from '../types';

export const QUESTIONS_EN_PART_2: Record<string, QuestionEnEntry> = {
  q201: {
    p: '[Scenario] Driving straight along a residential street without priority-road signs, you approach an unmarked T-junction where a side street joins perpendicularly from the right, and an automatic car is about to pull out left from that side street. Who must yield?',
    o: [
      'The side-road car must yield because you are continuing straight ahead',
      'You must slow down and yield to the car approaching from the right — Högerregeln applies equally at unmarked T-junctions',
      'Whichever vehicle is driving faster goes first',
      'You only yield if you intend to turn left yourself',
    ],
    e: 'Many learners wrongly assume continuing straight past a T-junction grants priority. Without Huvudled, Give Way signs, or traffic lights, straight-ahead drivers must yield to traffic from the right at T-junctions too.',
  },
  q202: {
    p: 'Inside an unmarked open asphalt square or large supermarket car park aisle, two cars approach each other at right angles. Which priority rule applies?',
    o: [
      'The wider aisle automatically has priority',
      'The right-hand rule (Högerregeln) applies inside car park aisles and open squares — Utfartsregeln applies only when exiting the car park onto an ordinary public road',
      'A left-hand rule always governs car parks',
      'Any reversing vehicle holds top priority in car parks',
    ],
    e: 'Inside car parks, Högerregeln and mutual caution govern intersections; Utfartsregeln (yielding to all road users) triggers as you exit the car park onto the public street.',
  },
  q203: {
    p: '[Scenario] Driving along an ordinary suburban paved road (without priority-road signs), an unmarked dirt farm track / private forest track joins from your right and a car emerges from it. Which rule governs?',
    o: [
      'Because the track is on your right, you must yield under Högerregeln',
      'Exiting a dirt track or private property onto a public road falls under the exit rule (Utfartsregeln), so the driver leaving the dirt track must yield to you',
      'Both cars stop and flash lights to decide',
      'You only yield if the dirt track exceeds 3 m width',
    ],
    e: 'Joining an ordinary road from a track, private yard, forest lane, or across a kerb triggers Utfartsregeln — even though the other vehicle approaches from your right, it must yield.',
  },
  q204: {
    p: '[Scenario] At an unsignalised crossroad without give-way signs facing you, you plan to turn LEFT onto a single-lane exit road while an oncoming car plans to turn RIGHT onto that exact same road. Who has priority?',
    o: [
      'You enter the road first since you are turning left',
      'The oncoming right-turning car has priority! Under the turning rule (Svängningsregeln), a left-turning driver must yield to both oncoming straight traffic and oncoming right-turning traffic',
      'Smaller vehicle goes first',
      'First driver to sound the horn goes first',
    ],
    e: 'At uncontrolled junctions, right-turning oncoming traffic takes a shorter path and approaches from your right after turning; left-turning vehicles must wait for both straight and right-turning oncoming traffic.',
  },
  q205: {
    p: '[Scenario] At a signalised junction you face a solid circular GREEN light and signal left to turn. Entering the box, an oncoming straight-ahead car approaches on green too. Who must yield?',
    o: [
      'Since you have green, accelerate sharply ahead of the oncoming car',
      'Stop safely inside the intersection and yield to the oncoming straight-ahead car! A round green light does NOT guarantee oncoming red (only a green left-arrow phase stops oncoming traffic)',
      'The oncoming straight car must stop in the middle for left-turners',
      'Left-turners only yield at green lights during nighttime',
    ],
    e: 'Key signal distinction: Circular green light ≠ green arrow (Grön pil). On a circular green light, oncoming lanes usually also have green, so left-turners must yield to oncoming traffic and crossing pedestrians.',
  },
  q206: {
    p: 'When a traffic signal changes from green to a STEADY amber light (Fast gult sken), what does the law require?',
    o: [
      'Accelerate hard to beat the red light across the stop line',
      'Steady amber means STOP — wait for the next green, unless you have already come so close to the stop line that you cannot stop safely without risking a crash',
      'Proceed freely at full speed just like green',
      'Högerregeln temporarily applies across all directions',
    ],
    e: 'In Sweden, steady amber legally means Stop (Stanna). You may pass only if stopping safely before the line is no longer possible.',
  },
  q207: {
    p: 'When a traffic light shows a FLASHING amber light (Blinkande gult sken) late at night or during a fault, how is priority determined?',
    o: [
      'The road ahead is permanently closed',
      'Traffic lights are out of active control: exercise extra caution and obey the road signs mounted at the junction (Väjningsplikt / Huvudled), or Högerregeln if no signs exist',
      'Flashing amber lets you ignore all give-way signs',
      'Flashing amber requires a mandatory 3-second STOP everywhere',
    ],
    e: 'Flashing amber = caution / signal inactive. Look immediately for a Give Way triangle or Huvudled diamond on the post; if none, apply Högerregeln.',
  },
  q208: {
    p: 'Before turning green, Swedish traffic lights briefly show RED + AMBER together (Rött och gult tillsammans). May you release the brake and cross the stop line early?',
    o: [
      'Yes — red + amber already permits moving across the stop line',
      'No! Red + amber warns that green is imminent so you prepare to move off, yet crossing the stop line remains prohibited until pure green illuminates',
      'Automatic cars may creep forward onto the pedestrian crossing on red + amber',
      'Permitted for right turns only',
    ],
    e: 'Red + amber is still a stop phase; never jump the line before green lights up, and always check that cross-traffic has cleared.',
  },
  q209: {
    p: '[Scenario] Entering a single-lane four-way roundabout planning to take the FIRST exit (right turn), how should you use your indicators before and while exiting?',
    o: [
      'No indicator before entering and no indicator when exiting',
      'Because you are turning right at the very first exit, you may signal right early before entering and keep the right indicator on until you have left the roundabout, helping other drivers enter smoothly',
      'Signal left before entering, then switch right inside',
      'Simply tap your horn in the middle of the roundabout',
    ],
    e: 'Signalling right early on approach when taking the first exit clearly communicates your intention to waiting drivers at the next entry and exemplifies smooth traffic cooperation (Samspel).',
  },
  q210: {
    p: '[Scenario] Approaching a two-lane roundabout with no lane arrows marked on the tarmac, you intend to turn LEFT (third exit). Which entry lane and exit signalling method is standard and recommended?',
    o: [
      'Enter via the outer right lane and stay there all the way to the third exit',
      'Select the left (inner) lane to enter; immediately after passing the second exit, signal right, check your right mirror and blind spot, and move safely toward the outer exit lane / exit cleanly',
      'Turn left directly counter-clockwise across the front of the island',
      'Drive around with hazard warning lights flashing',
    ],
    e: 'Unless markings state otherwise: right/straight → right lane; left/U-turn → left (inner) lane. Signal right promptly past the exit before yours, mirror-and-blind-spot check, then exit smoothly.',
  },
  q211: {
    p: 'Which statement accurately describes reversing (Backning) and making U-turns (Vändning) on a one-way street (Enkelriktad gata)?',
    o: [
      'Both U-turns against traffic and unlimited reversing are permitted',
      'U-turns are strictly forbidden (you would drive against the one-way direction); short safe reversing solely to park into or pull out of a bay is allowed, but never long-distance reversing down the street',
      'Even reversing into a parallel parking space is banned on one-way streets',
      'Pure EVs are allowed to U-turn on one-way streets',
    ],
    e: 'Turning around on a one-way street puts you driving the wrong way. Short controlled reversing for parking manoeuvres is permitted when safe, never using reverse to travel back up the street.',
  },
  q212: {
    p: '[Scenario] Driving on a 70 km/h two-way highway, a bus in a right-hand bus bay closes its doors and activates its left indicator to pull back out. Must you legally stop and yield to let the bus out?',
    o: [
      'Yes, drivers must yield to buses pulling out under every speed limit',
      'At 70 km/h, you have NO statutory duty to stop and yield (mandatory yielding applies only on roads ≤ 50 km/h); however, courteous easing off or safe lane-changing without sudden braking is good practice',
      'You must slam the brakes to a dead halt in the middle of your lane',
      'You must swerve onto the oncoming shoulder to pass the bus',
    ],
    e: 'Know the speed threshold: mandatory yielding to a bus signalling out of a bus stop applies ONLY at **≤ 50 km/h**. At **≥ 60 km/h** (70/80/90), the bus driver must wait for a safe gap.',
  },
  q213: {
    p: 'At an unmarked four-way intersection (no signs or signals), Car A goes straight, oncoming Car B wants to turn left across A’s path, and Car C approaches straight from Car A’s right. Who goes first?',
    o: [
      'Car B turns left first',
      'Car A goes first',
      'Car C goes first (A yields right to C → once C clears, A goes straight → B yields to oncoming A and turns left last)',
      'All three cars remain deadlocked indefinitely',
    ],
    e: 'Chain of priority: C has nobody on its right → C moves first; A’s right is now clear → A goes straight; B must wait for oncoming straight A → B turns left last.',
  },
  q214: {
    p: '[Scenario] Traffic stops at a junction for an approaching police-escorted funeral procession (Begravningskortège) or military convoy (Militärkolonn). What does Swedish law say about cutting across such processions?',
    o: [
      'Once your traffic light turns green, you may slice through the middle of the convoy',
      'Law strictly forbids cutting across or interrupting moving military convoys, funeral processions, police escorts, or supervised groups of schoolchildren — wait until the entire column passes',
      'Wait for the first two cars, then cut into the middle',
      'Honk so the convoy splits to let you pass',
    ],
    e: 'Chapter 3 § 28 prohibits obstructing or breaking through military convoys, official escorts, funeral processions, or led columns of pedestrians/children.',
  },
  q215: {
    p: 'When is it permitted to cross or straddle a continuous white solid lane line (Heldragen linje)?',
    o: [
      'Anytime a city bus ahead stops briefly at a bus stop',
      'Normally prohibited — allowed ONLY with extreme care when the lane is completely blocked (e.g., broken-down car/roadworks), to avoid sudden danger, or under direct police instruction when oncoming traffic is clear',
      'Late at night to make a U-turn when empty',
      'Pure EVs may cross solid lines to enter bus lanes',
    ],
    e: 'A solid barrier line (M10) may only be crossed when strictly necessary due to a stationary obstruction blocking passage, acute emergency avoidance, or police direction.',
  },
  q216: {
    p: '[Scenario] At an unbarriered rural railway level crossing equipped with red/white flashing lights, the red lights are off and a slow WHITE light flashes. What does this mean, and must you still look both ways?',
    o: [
      'Flashing white warns a train is about to burst out — reverse 50 m immediately',
      'Slow flashing white indicates the warning system is working and no train is approaching so crossing is permitted; still slow down, look carefully both ways, and confirm the far side is clear',
      'Flashing white limits speed to 5 km/h with a mandatory 5-second stop',
      'White light means total power outage',
    ],
    e: 'Level crossing lights: Slow white flash = working & clear (still look both ways!); Flashing red + bell = train approaching, STOP! Completely dark = faulty signal, stop and check repeatedly with extreme care.',
  },
  q217: {
    p: 'If your car stalls directly on railway tracks as the level crossing warning lights start flashing and barriers lower, what is your top life-saving priority?',
    o: [
      'Stay seated inside calling customer support and rebooting the car for 5 minutes',
      'Evacuate everyone out of the car immediately and run diagonally away toward the oncoming train direction (so debris flies away from you); if you can drive, push straight through the lightweight breakaway barrier rather than stopping on tracks, and call 112 with the crossing ID',
      'Get out and try pushing the two-tonne car off the tracks yourself',
      'Switch on hazard lights and stay inside waving at the train driver',
    ],
    e: 'Trains take over a kilometre to stop. Never risk lives to save a car: evacuate occupants well clear of tracks immediately, drive straight through lowering barriers if the car moves, and call 112 quoting the crossing identification plate.',
  },
  q218: {
    p: 'When may an ordinary private passenger car drive in a lane marked "BUS / Kollektivkörfält"?',
    o: [
      'Anytime outside weekday rush hours',
      'Normally prohibited for private cars (even hundreds of metres before a right turn) — permitted only where dashed markings guide an imminent right turn or when a supplementary plate explicitly allows your time/vehicle',
      'Pure EVs are automatically permitted in all bus lanes 24/7',
      'Allowed whenever carrying 2 or more rear passengers',
    ],
    e: 'Bus lanes are reserved strictly for public-transport/taxis/specified vehicles; EVs have no general right to use bus lanes unless locally posted.',
  },
  q219: {
    p: '[Scenario] Approaching a signalised city intersection with a GREEN light facing you, a police car flashes blue lights and sounds its siren entering from the cross street. Who has priority?',
    o: [
      'Your green light gives you priority — the police car must wait',
      'You must slow down safely, pull aside, or stop immediately to yield to emergency vehicles displaying blue lights and/or sirens — regardless of your green signal',
      'Accelerate briskly across before the police car arrives',
      'Yield only to fire engines, not police cars',
    ],
    e: 'Emergency vehicles on urgent duty (blue flashing lights / siren) override signals and priority signs; clear their path promptly and safely.',
  },
  q220: {
    p: 'Where is making a U-turn (Vändning) strictly prohibited even if no "No U-turn" sign is posted?',
    o: [
      'Only on Monday mornings',
      'On motorways, expressways, one-way streets, blind bends or hill crests, railway crossings, and near intersections where turning endangers or severely obstructs traffic',
      'Automatic cars may make U-turns anywhere anytime',
      'Only during snowfall',
    ],
    e: 'A U-turn may only be performed where clear sight and traffic flow allow it without hazard or obstruction; blind spots, motorways, expressways, level crossings, and one-way roads are strictly off-limits.',
  },
  q221: {
    p: '[Scenario] Wanting to turn left into a farm track off a 70–90 km/h two-way rural road with no left-turn lane, fast traffic builds behind you. What should you know about waiting mid-lane vs safer alternatives?',
    o: [
      'Braking abruptly to stop dead in the centre of any 90 km/h lane is always safest',
      'Stopping stationary in the middle of a fast 70–90 km/h carriageway without a turn lane carries severe rear-end crash risk; continuing ahead to turn around safely (turning right instead) or waiting right of the road only if fully safe and clear is far safer',
      'Stop mid-lane without signalling for 5 minutes',
      'Turn left sharply without checking mirrors',
    ],
    e: 'Left turns off fast undivided rural highways are major rear-end collision traps. Swedish instructors recommend continuing past to turn around safely ("drive past & turn right") or using a safe right-side pause where full visibility allows.',
  },
  q222: {
    p: 'When positioning your car before turning LEFT at the next intersection on a ONE-WAY street (Enkelriktad gata), where should you position the car?',
    o: [
      'Keep near the middle-right of the street as usual',
      'Move as far toward the LEFT edge of the carriageway as safely possible (watching out for any cycle lane) — whereas on a two-way street you keep just right of the centre line',
      'Always hug the right kerb regardless of one-way or two-way',
      'Mount the left pavement before turning',
    ],
    e: 'Lane positioning before a left turn: Two-way road → close to centre line; One-way street → close to the far LEFT edge so following traffic going straight or right can pass on your right.',
  },
  q223: {
    p: 'Approaching a junction with painted white give-way triangles ("shark teeth" / Väjningslinje M14) and a Give Way sign, where should you stop if cross-traffic requires waiting?',
    o: [
      'With your front bumper poking 3 metres into the main carriageway',
      'Behind/just at the give-way line without overhanging the intersecting carriageway or pedestrian crossing, positioned where you have a clear view',
      '25 metres back beside the advance warning sign',
      'Shut off the engine for 5 seconds even when both sides are completely empty',
    ],
    e: 'Unlike STOP, Väjningsplikt does not force a full stop when clearly empty; if you must wait, stop cleanly before the give-way line without blocking cyclists/pedestrians or protruding into the main road.',
  },
  q224: {
    p: '[Scenario] Approaching a STOP sign with a white stop line during morning rush hour, the car right in front of you stops completely, checks, and drives off. Following right behind to the stop line, must you come to a complete stop again?',
    o: [
      'No — since the car ahead stopped, you may roll smoothly straight behind it',
      'YES — you MUST bring your own wheels to a complete standstill (0 km/h) at the stop line and check traffic independently; "double-rolling" behind the car ahead is illegal',
      'Slowing to 3 km/h counts as a full stop',
      'No need to stop if no police car is within 50 m',
    ],
    e: 'Every single vehicle reaching a STOP line must execute its own full 0 km/h stop. Piggybacking behind the car in front causes immediate driving-test failure and police fines.',
  },
  q225: {
    p: 'On a narrow road or single-lane section without priority signs, an obstruction (such as parked cars or roadworks) blocks YOUR half of the carriageway while an oncoming car approaches unobstructed. Who must yield?',
    o: [
      'The cheaper car must wait',
      'The driver on the side with the obstruction (you, needing to move into the oncoming half) must wait and yield to unobstructed oncoming traffic',
      'The oncoming car must reverse out of the street',
      'Högerregeln always gives the obstructed side priority',
    ],
    e: 'Under Chapter 3 § 30, whoever faces the obstacle on their side of the road must yield and allow oncoming traffic to pass freely unless signs dictate otherwise.',
  },
  q226: {
    p: '[Scenario] On a snow-covered narrow country lane with no centre line, a wide snowplough flashing amber work lights approaches head-on. What should you do?',
    o: [
      'Stand your ground in the middle since your car owns half the road',
      'Slow early and pull neatly right at a wide firm passing bay (Mötesplats) or firm verge to give plenty of room — taking care not to slip into deep ditches hidden by soft snow',
      'Speed past on the snowplough’s left side',
      'Stop in the middle and expect the plough to reverse 500 m',
    ],
    e: 'Use marked passing places (blue "M" sign / Mötesplats) or wide solid edges in good time when meeting snowploughs or timber lorries, watching out for soft snow hiding roadside ditches.',
  },
  q227: {
    p: 'If you are involved in a minor traffic incident in Sweden with ZERO injuries — even gently scraping an unattended parked car in a supermarket car park — what is your legal obligation?',
    o: [
      'Only write-off crashes require staying at the scene',
      'For ANY incident causing injury or property damage (including scraping an empty parked car), you must stop and provide your name, address/contact, and incident details; driving off is illegal hit-and-run (Smitning)',
      'If the scratch looks tiny on an empty parked car, driving away is legal',
      'Leaving a note with a fake phone number fulfils the law',
    ],
    e: 'Leaving a supermarket car park after bumping an empty car without leaving genuine contact details or reporting is prosecuted as Smitning (hit-and-run), risking fines and licence revocation.',
  },
  q228: {
    p: 'Arriving as a passer-by at a serious crash scene before police or ambulances arrive, what are your legal and safety duties?',
    o: [
      'Ignore it and film a video for social media as you speed past',
      'Stop safely if able to help without endangering yourself, warn oncoming traffic (warning triangle), call 112 with location/injury details, and give basic aid — never stop merely to gawk/film and block rescue lanes',
      'Passing motorists have zero legal duty to assist',
      'Ram the guardrails open with your car',
    ],
    e: 'Chapter 2 § 8 requires road users to help when accidents occur, call 112, and prevent secondary collisions — while rubbernecking/filming slows rescue and causes extra rear-end crashes.',
  },
  q229: {
    p: '[Scenario] Driving past a motorway crash scene where police and an ambulance with blue lights are already working and traffic queues slowly past in the left lane, what must you avoid doing?',
    o: [
      'Picking up your phone to record a 15-second video while rolling past',
      'Stay fully focused ahead and pass safely at an appropriate cautious speed — never crawl to a near-halt to stare/film (which risks rear-end crashes and delays incoming fire engines)',
      'Switching on high beams directly into paramedics’ eyes',
      'Accelerating along the hard shoulder to skip the queue',
    ],
    e: 'Rubbernecking and smartphone filming at crash scenes carry heavy penalties in Sweden for handheld distraction and creating dangerous queue shockwaves.',
  },
  q230: {
    p: 'When turning right at an intersection equipped with a dedicated right-turn deceleration lane (Svängfält) separated from the main carriageway, how should you use it?',
    o: [
      'Brake hard to near standstill in the main through-lane, then cut across at the last moment',
      'Signal right early, move smoothly into the dedicated turn lane FIRST, and then do your braking and turning inside it so mainline traffic flows unobstructed',
      'Avoid the turn lane and turn directly across from the main lane',
      'Use the turn lane to undertake mainline traffic and rejoin straight ahead',
    ],
    e: 'Enter deceleration and turn lanes smoothly BEFORE braking hard so fast traffic behind you is not forced into emergency braking.',
  },
  q231: {
    p: 'When overtaking a group of road cyclists riding on a rural two-lane road, what key safety precaution is required?',
    o: [
      'Sweep past 30 cm from their handlebars at full speed',
      'Assess oncoming visibility just as when passing a car, leave generous lateral space (~1.5 m+ to avoid wind blast or swerving around potholes), and wait patiently behind if oncoming traffic prevents safe margin',
      'Honk steadily until cyclists ride into the ditch',
      'Open your passenger window to shout at them',
    ],
    e: 'Passing cyclists at speed creates suction/crosswind gusts (Vinddrag) capable of knocking riders down, plus cyclists may swerve around drain grates or gravel. Always leave wide lateral clearance.',
  },
  q232: {
    p: '[Scenario] Exiting a roundabout right across a red-tarmac peripheral cycle path running parallel to the zebra crossing, a cyclist approaches straight along that cycle path across your exit. Who has priority?',
    o: [
      'You are leaving a roundabout so you have priority over cyclists',
      'Drivers exiting a roundabout cross the path like a right turn and MUST yield to cyclists and pedestrians crossing the exit road!',
      'Using your right indicator obliges the cyclist to stop',
      'Only yield if the cyclist dismounts and walks',
    ],
    e: 'Leaving a roundabout counts as turning across intersecting cycle paths and pedestrian crossings — always check your right shoulder blind spot and yield to cyclists and walkers.',
  },
  q233: {
    p: 'What is Sweden’s maximum legal speed when towing a broken-down car with a tow rope/bar (Bogsering), and what rules govern rope marking and motorways?',
    o: [
      'Max 50 km/h using any thin nylon cord',
      'Max **30 km/h**, strictly BANNED from motorways and expressways! Any tow rope longer than 2 m between cars must carry a clear warning cloth/flag in the middle, and towed brakes/steering must work (check EV/auto manuals as many require a flatbed)',
      'Max 70 km/h, allowed for one motorway junction',
      'Max 80 km/h when towing automatics with a rigid bar',
    ],
    e: 'Breakdown towing (Bogsering) is capped at 30 km/h and forbidden on Motorväg/Motortrafikled. Note also that towing many automatics and EVs on driven wheels damages gearboxes/motors — use flatbed recovery (Bärgningsbil) unless the manual explicitly permits flat towing.',
  },
  q234: {
    p: 'Which rule governs displaying the green "Övningskörning" (Learner Driver) plate on a car?',
    o: [
      'Newly passed drivers may leave the green sign on after passing to warn traffic they are beginners',
      'It must ONLY be displayed when a learner is actively driving under the supervision of an approved Handledare; remove it immediately when a licensed driver drives solo!',
      'Placing it inside the bottom-left corner of the windscreen suffices',
      'Automatic learners must display a blue plate instead of green',
    ],
    e: 'Leaving the green Övningskörning sign attached while driving solo after passing your test is illegal — attach it only during active supervised practice and remove it right afterwards.',
  },
  q235: {
    p: 'If a vehicle receives an IMMEDIATE driving ban (Omedelbart körförbud) from police or inspection due to critical brake or lighting failure, may you drive it slowly home to a garage?',
    o: [
      'Yes, you may drive normally for 7 days and run errands first',
      'Absolutely NOT — an immediate Körförbud prohibits driving the car under its own power on public roads; it must be transported by a recovery truck (Bärgningsbil)',
      'Legal if you put a warning triangle inside the rear window',
      'Allowed in daylight only',
    ],
    e: 'Unlike overdue-inspection bans (which allow driving the shortest insured route directly to a booked test/repair), an immediate danger ban (Omedelbart körförbud) bars all driving — call a tow truck.',
  },
  q236: {
    p: '[Scenario] Approaching a roundabout marked by the round blue Cirkulationsplats sign (D3), you notice there is NO inverted triangle Give Way sign at the entry. Must you still yield to vehicles inside the roundabout?',
    o: [
      'Without a triangle sign, Högerregeln applies so roundabout traffic must let you enter',
      'YES — the Cirkulationsplats sign itself imposes a direct statutory duty to yield to all traffic already circulating inside the roundabout, even if a separate triangle sign is missing',
      'Whoever honks first goes first',
      'Only during morning rush hours',
    ],
    e: 'Under Chapter 3 § 22 of the Traffic Ordinance, entering any signed Cirkulationsplats always obliges you to yield to traffic already in the roundabout.',
  },
  q237: {
    p: 'Regarding parking on a priority road marked with the yellow diamond Huvudled sign, which statement is accurate?',
    o: [
      'Overnight parking is always permitted anywhere on a Huvudled carriageway',
      'The Huvudled sign inherently PROHIBITS parking (Parkera) on the carriageway unless marked parking bays or P signs say otherwise, though brief stopping (Stanna) for passengers/loading without obstruction is allowed',
      'Even 5-second stopping (Stanna) is banned everywhere on a Huvudled',
      'Parking is banned on weekdays only',
    ],
    e: 'Remember Huvudled’s dual effect: ① you have priority over side roads; ② parking (Parkera) on the carriageway is automatically prohibited.',
  },
  q238: {
    p: '[Scenario] In freezing rain on a winding 90 km/h country road, you cruise smoothly at 75 km/h while an impatient large SUV tailgates less than 5 m behind you flashing headlights. What is the safest response?',
    o: [
      'Tap the brakes sharply to scare the tailgater back',
      'Stay calm (never brake-check!), subtly widen your forward safety buffer so you never need to slam brakes, and when a safe clear straight or M-bay appears, signal right and ease right to let them overtake safely',
      'Accelerate to 120 km/h to shake them off',
      'Stop right in the blind bend with hazard lights on',
    ],
    e: 'Tailgaters create high rear-end risk if you brake suddenly. Increase your front gap so all braking stays silky smooth, then help them pass safely at the earliest clear opportunity.',
  },
  q239: {
    p: 'When may a private passenger car drive along a motorway’s paved hard shoulder (Vägren)?',
    o: [
      'During motorway traffic jams to reach the next exit faster',
      'Never for normal driving, overtaking, or bypassing jams — motorway hard shoulders are reserved strictly for emergency breakdown stops, emergency services (police/ambulance/fire), and road maintenance',
      'Pure EVs may use the motorway shoulder at 60 km/h to save battery',
      'Permitted on Friday afternoons with the right indicator on',
    ],
    e: 'Unlike clear rural highways where brief shoulder pull-overs can assist overtaking, driving on a motorway hard shoulder is strictly prohibited and blocks life-saving emergency access.',
  },
  q240: {
    p: 'What is the maximum statutory speed limit nationwide in Sweden (even on 110/120 km/h motorways) when towing a braked trailer or qualifying light unbraked trailer?',
    o: [
      '110 or 120 km/h if the trailer is light',
      'Maximum **80 km/h** nationwide for braked trailers (or qualifying light unbraked trailers); heavier unbraked trailers are capped even lower at **40 km/h**!',
      '100 km/h on motorways',
      '110 km/h whenever the trailer is empty',
    ],
    e: 'Key towing speed caps: **80 km/h** max with a trailer (even on 120 km/h motorways); **40 km/h** max for an unbraked trailer whose gross weight (or actual weight when empty) exceeds half the towing car’s kerb weight (or >750 kg).',
  },
  q241: {
    p: '[Scenario] On a two-way single-lane road behind a wide 20 km/h combine harvester, a solid white centre line and an approaching blind left bend begin ahead. What should you do?',
    o: [
      'Since farm machinery moves at only 20 km/h, cross the solid line and pass quickly',
      'Obey the solid line and wait patiently at a safe distance until the bend ends, dashed markings return, and oncoming visibility is fully clear (or the machine pulls into a lay-by)',
      'Drive onto the right-hand grassy ditch to squeeze past',
      'Follow 1 m behind the harvester and lean on the horn',
    ],
    e: 'Slow-moving moving vehicles do not exempt you from solid centre lines or blind-bend overtaking bans.',
  },
  q242: {
    p: 'Turning at a normal crossroad where NO zebra stripes are painted, a pedestrian is crossing the mouth of the road you are turning INTO. Who has priority?',
    o: [
      'Without zebra stripes, pedestrians have no right of way',
      'Under Svängningsregeln, a turning vehicle must yield to pedestrians crossing or stepping onto the carriageway you are entering, even without painted zebra stripes',
      'Cars below 30 km/h go first',
      'Yield only if the pedestrian raises a hand',
    ],
    e: 'Chapter 3 § 60 obliges all turning drivers to give way to pedestrians and cyclists crossing the road being turned into, regardless of whether zebra lines exist.',
  },
  q243: {
    p: '[Scenario] Approaching a signalised pedestrian crossing whose traffic lights are completely dark (power failure) with no Give Way/STOP sign on the post, a pedestrian waits on the kerb to cross. What is your duty?',
    o: [
      'Lights are dark so pedestrians cannot cross — no need to yield',
      'When traffic lights are completely out, the crossing reverts to an unguarded pedestrian crossing (Obevakat övergångsställe) — slow down and legally yield to pedestrians crossing or stepping out!',
      'Honk so the pedestrian waits until repairs finish',
      'Accelerate past before congestion builds',
    ],
    e: 'Dark signals turn a controlled pedestrian crossing into a standard uncontrolled crossing, activating your full statutory duty to yield to pedestrians.',
  },
  q244: {
    p: 'On a "2+1 highway" separated by a central wire-rope barrier, you are stuck behind a slow vehicle in your SINGLE-lane section. Is crossing the divider or white line allowed?',
    o: [
      'Yes, briefly cross into the oncoming side to overtake',
      'Strictly prohibited — the central barrier separates oncoming traffic; follow calmly for a couple of kilometres until your two-lane overtaking section opens ahead',
      'Small automatic cars and motorcycles may squeeze across',
      'Allowed with hazard lights flashing',
    ],
    e: '2+1 cable-barrier roads prevent head-on crashes; stay patient in 1-lane stretches until the dedicated 2-lane passing zone begins.',
  },
  q245: {
    p: 'Hesitating on a motorway, you miss your exit turn-off and only the solid-bordered white hatched chevron zone (Spärrområde) remains. What is the right action?',
    o: [
      'Brake hard and cut across the white hatched Spärrområde onto the ramp',
      'Never brake abruptly or cross a Spärrområde — continue steadily along the motorway to the next exit and turn back safely',
      'Stop on the hard shoulder and reverse 30 m to the ramp',
      'Make a U-turn on the motorway back to the exit',
    ],
    e: 'White hatched chevrons (Spärrområde) are strict no-entry zones. Missing a motorway exit means simply driving on to the next junction.',
  },
  q246: {
    p: '[Scenario] Searching for urban street parking with no parking-ban signs nearby, you see a spot 1 m AFTER (past) a zebra crossing and 18 m from the next junction. May you park there facing with traffic?',
    o: [
      'Illegal — parking is banned within 10 m both before and after a zebra crossing',
      'Legal! The ban covers ON the crossing and 10 m BEFORE (on the approaching side); parking right AFTER the crossing is permitted provided no 10 m junction rule or sign is broken',
      'Only 1-minute stopping is allowed, not parking',
      'Only pure EVs may park past a zebra crossing',
    ],
    e: 'Why before and not after? Parking BEFORE a crossing hides pedestrians from oncoming drivers; parking just AFTER does not block approaching sightlines.',
  },
  q247: {
    p: 'On a ONE-WAY street (Enkelriktad gata) allowing parking on both left and right kerbs, within what zone around a pedestrian crossing is parking prohibited?',
    o: [
      'Within 10 m BEFORE the crossing (approaching side) on BOTH the left and right sides; parking AFTER the crossing is permitted on both sides',
      'Parking 1 m before the crossing on the left side is fine',
      'Banned 20 m before and after on both sides',
      'Only the right side has the 10 m rule',
    ],
    e: 'Because all traffic on a one-way street approaches from the same side, vehicles parked on EITHER kerb within 10 m before the crossing obscure pedestrians stepping out.',
  },
  q248: {
    p: 'With no buses nearby, you stop briefly for 15 seconds to drop off a passenger 15 m before a bus-stop pole (no C39 No Stopping sign posted) and drive straight off. Is this legal?',
    o: [
      'Legal — the bus stop ban (20 m before to 5 m after) prohibits only parking (Parkera), permitting brief stopping (Stanna) for passenger drop-off/pick-up provided no bus is hindered',
      'Illegal — zero stopping for even 1 second within 30 m of a bus stop',
      'Allowed on Sundays only',
      'Only allowed beyond 20 m before the pole',
    ],
    e: 'Bus stops prohibit Parkera (20 m before to 5 m after unless marked differently), while brief Stanna for immediate boarding/alighting without obstructing buses remains permitted.',
  },
  q249: {
    p: '[Scenario] Past a rectangular white sign showing a circular no-parking symbol with the text "ZON", you drive 300 m, turn right through two ordinary intersections, and see no more no-parking signs on the new street. May you park there?',
    o: [
      'Yes — single no-parking signs end at the first intersection',
      'NO — a Zone sign (Områdesmärke / ZON) remains valid across all intersections and streets within the entire zone until you pass an "End of Zone" (slashed grey) sign!',
      'Allowed on weekday evenings',
      'Zone restrictions expire automatically after two turns',
    ],
    e: 'Vital exam contrast: individual roadside C35/C39 signs end at the next junction, whereas Zone signs (No-Parking Zone, 30-Zone, Date-Parking Zone) apply past every junction until the End-of-Zone sign.',
  },
  q250: {
    p: 'At which set of locations does Swedish law prohibit BOTH parking (Parkera) AND brief stopping (Stanna, even 5 seconds to drop someone off)?',
    o: [
      'Across a residential driveway entrance (Utfart)',
      'Inside tunnels, on motorways/expressways, on railway crossings, within 10 m of junctions, on/within 10 m before pedestrian or cycle crossings, and at blind bends or hill crests',
      '15 m before a bus-stop sign',
      'Along a street with a single-slash C35 No Parking sign',
    ],
    e: 'Driveways (Utfart), bus stops, and single-slash C35 permit brief Stanna for passengers/loading; tunnels, motorways, junctions <10 m, crossings (+10 m before), level crossings, blind spots, and C39 red-cross zones ban Stanna completely.',
  },
  q251: {
    p: '[Scenario] On October 24th (an EVEN date) at 10:00 AM, you park on the side with house numbers 12, 14, and 16 along a street governed by Datumparkering (00–16 hours). Will you get a parking ticket?',
    o: [
      'No — even date means parking on even house numbers is right',
      'YES, you will be fined! Datumparkering specifies the PROHIBITED side: on even dates (24th) between 00–16, parking is BANNED on even numbers (12, 14, 16) — park on odd numbers (11, 13, 15)!',
      '10:00 AM is daytime; date parking only applies overnight',
      'Even years exempt the 24th',
    ],
    e: 'Date-parking mantra: Even date = NO parking on EVEN numbers; Odd date = NO parking on ODD numbers (allowing winter snow-ploughing and street sweeping one side at a time).',
  },
  q252: {
    p: 'After parking for nearly 2 hours in a 2-hour free bay requiring a P-skiva, is it legal to walk down and simply wind the P-skiva hands forward by 2 hours without moving the car?',
    o: [
      'Legal as long as the disc shows a valid new time',
      'Illegal! Once the time limit expires, you must physically drive the car out of the parking bay — winding the P-skiva forward without moving is prohibited',
      'Legal if you restart a mobile parking app instead',
      'Pure EVs are allowed to reset P-skiva in place',
    ],
    e: 'Resetting a parking disc without vacating the bay (Skruva om P-skivan) is illegal; wardens commonly note tyre valve positions to enforce this.',
  },
  q253: {
    p: 'When parking on a steep slope beside a kerb (Trottoarkant) on the right side of the street, which way should you angle the front wheels to prevent rolling into traffic if brakes fail?',
    o: [
      'Facing DOWNHILL: turn front wheels right TOWARD the kerb; facing UPHILL: turn front wheels left AWAY from the kerb (so rolling backward catches the front tyre against the kerb)',
      'Always turn wheels hard left into the traffic lane',
      'Always keep front wheels strictly straight',
      'Automatic P gear makes wheel direction pointless on hills',
    ],
    e: 'Smart kerb-chocking physics: downhill on right → steer right toward kerb; uphill on right → steer left away from kerb so rearward drift wedges the right front tyre back against the kerb.',
  },
  q254: {
    p: 'Within how many metres of a railway level crossing (Järnvägskorsning) is parking (Parkera) prohibited?',
    o: [
      'Within 30 metres of the nearest rail (and zero stopping inside barriers or on tracks)',
      'Parking beyond 5 metres is allowed overnight',
      'Stopping is banned within 100 metres',
      'Only prohibited while a train is approaching',
    ],
    e: 'Parking is banned within 30 m on either side of the nearest rail so parked cars never block sightlines to signals or trains; stopping on tracks or inside barriers is banned at all times.',
  },
  q255: {
    p: 'If your parked car happens to block oncoming drivers’ view of a roadside STOP sign, speed sign, or traffic signal where no yellow line is painted, is that parking legal?',
    o: [
      'Legal for low passenger cars under 1.5 m tall',
      'Illegal! Chapter 3 § 53 directly forbids stopping or parking where your vehicle obscures any traffic sign or signal',
      'Applies to lorries only',
      'Exempt on weekends',
    ],
    e: 'Obscuring road signs or traffic lights is a statutory no-stopping/no-parking violation even without any lines or extra signs.',
  },
  q256: {
    p: 'May you park alongside another car already parked at the kerb ("double parking" / Dubbelparkering) on an ordinary street?',
    o: [
      'Hazard lights allow 2 minutes of double parking to grab coffee',
      'Double parking (Parkera alongside a parked vehicle) is explicitly prohibited under § 55 (and even brief stops blocking lanes/cyclists should be avoided)',
      'Allowed for 15 minutes on shopping streets',
      'Allowed if a passenger stays inside the car',
    ],
    e: 'Chapter 3 § 55 explicitly bans parking outside an already parked vehicle along the carriageway, as it forces traffic and cyclists dangerously out into oncoming lanes.',
  },
  q257: {
    p: '[Scenario] On Wednesday at 10:30 AM you park in a white bay marked "P", "Avgift" (fee), and "8–18". With a dead phone and no card/coins, may you leave the car for 10 minutes first and pay upon returning?',
    o: [
      'The first 15 minutes are free nationwide across Sweden',
      'No — during active hours (Wed 08:00–18:00), valid payment / app session must start IMMEDIATELY upon parking; unpaid parking for even 5–10 minutes incurs a fine',
      'Hazard lights waive parking charges',
      'Pure EVs are automatically exempt from all Avgift bays',
    ],
    e: 'Wednesday falls under unbracketed weekday hours (8–18). Payment (machine ticket on dash or active parking app) is required immediately from arrival.',
  },
  q258: {
    p: 'On a narrow city street, may you park with two wheels up on the pavement (Gångbana / Trottoar) or cycleway (Cykelbana) to leave extra room in the middle?',
    o: [
      'Yes, mounting two wheels is courteous space-saving',
      'Strictly prohibited unless explicit signs or marked bays extend onto the pavement — cars may never drive, stop, or park even partly on pavements or cycle tracks',
      'Compact EVs may straddle pavements partially',
      'Permitted after 22:00 at night',
    ],
    e: 'Blocking pavements or cycleways forces wheelchairs, prams, and blind pedestrians out into live motor traffic and damages kerbs.',
  },
  q259: {
    p: '[Scenario] On a 50 km/h urban road with two lanes in the same direction signed for different destinations (Centrum vs E4), you drive at 50 km/h in the left lane while traffic in the right lane flows smoothly past you at 50 km/h. Is passing on the right legal here?',
    o: [
      'Illegal — passing on the right is banned everywhere in Sweden',
      'Legal! On roads signed ≤ 70 km/h with multiple lanes in the same direction (or queue lanes signed to different destinations), traffic in the right lane may legally pass vehicles in the left lane',
      'Legal only in jams below 10 km/h',
      'Only buses may pass on the right',
    ],
    e: 'Passing in the right lane on multi-lane roads ≤ 70 km/h or lane-directed queues is fully lawful under Chapter 3 §§ 7 and 31.',
  },
  q260: {
    p: 'How must you use the left lane on a multi-lane motorway or dual carriageway signed above 70 km/h (e.g., 90 or 110 km/h)?',
    o: [
      'Stay permanently in the left lane as long as you drive at the 90 km/h limit',
      'On roads signed > 70 km/h, you must drive in the RIGHTMOST lane; use left lanes strictly for overtaking or avoiding hazards and move back right promptly afterwards',
      'Automatic cars should stay in the left lane for smoothness',
      'Right lane is exclusively for heavy lorries',
    ],
    e: 'Contrast **≤ 70 km/h** (choose whichever lane best fits your route) vs **> 70 km/h** (keep right unless overtaking — lane hogging in left/middle lanes obstructs traffic and violates § 7).',
  },
  q261: {
    p: '[Scenario] Overtaking a long lorry in the left lane of a 110 km/h motorway, a fast car catches up behind you flashing its high beams while you are still halfway past the lorry. What should you do?',
    o: [
      'Panic and cut right immediately beside the lorry',
      'Stay calm without slamming brakes, complete your pass safely until both headlights of the lorry are visible in your interior mirror, then signal right, check blind spot, and return right smoothly',
      'Slow down to 80 km/h in the left lane to teach them a lesson',
      'Brake to a stop in the overtaking lane',
    ],
    e: 'Never let an impatient tailgater rush you into cutting in front of a heavy lorry’s blind nose; finish the overtake cleanly with proper safety margin before moving right.',
  },
  q262: {
    p: 'When another vehicle is overtaking you on the left (Bli omkörd), what duty does Swedish traffic law impose on you?',
    o: [
      'Speed up to match them and prevent the overtake',
      'Never accelerate! Keep well to the right at a steady speed (and ease off gently if safe and clear to help them finish sooner should oncoming danger arise)',
      'Stop on the centre line',
      'Flash your left indicator to intimidate them',
    ],
    e: 'Chapter 3 § 38 strictly forbids accelerating while being overtaken and obliges drivers to keep right to facilitate safe completion.',
  },
  q263: {
    p: 'Approaching an unmarked intersection governed by Högerregeln, may you overtake another four-wheeled car ahead?',
    o: [
      'Yes, anytime oncoming lanes look empty',
      'Strictly prohibited before and inside uncontrolled Högerregeln junctions (only two-wheeled bicycles/mopeds may be passed, or passing right of a car clearly turning left)',
      'Even overtaking bicycles is banned at every junction',
      'Allowed as long as your left indicator is on',
    ],
    e: 'Overtaking motor vehicles at an unmarked Högerregeln crossroad hides both your view of traffic from the right and their view of you. Priority roads (Huvudled) and green signals are exempt.',
  },
  q264: {
    p: '[Scenario] Ahead on a rural priority road, a white car stops near the centre line signalling LEFT to turn into a side lane, leaving plenty of safe asphalt width on the right with no crosswalk or cycle path. May you pass on its right?',
    o: [
      'No — you must wait until the left-turning car vanishes',
      'Yes! Passing on the right of a vehicle that clearly signals and positions itself to turn left is permitted, provided you check carefully for pedestrians/cyclists and pass safely at controlled speed',
      'Only while holding down the horn at full throttle',
      'Pass around its left side in the oncoming lane',
    ],
    e: 'Passing safely on the right when a vehicle clearly signals and moves left to turn left is one of the four classic statutory exceptions under § 31.',
  },
  q265: {
    p: 'In Sweden, what is the minimum mandatory exterior lighting requirement while driving in clear, sunny daytime conditions?',
    o: [
      'All exterior lights may be switched off in bright summer sun',
      'Approved daytime lighting must ALWAYS be on: low beams (Halvljus) OR daytime running lights (Varselljus/DRL) OR front fog lights alone in daylight (never combine low beam + DRL/fog)',
      'High beams must stay on during the day',
      'Lighting is mandatory in cities only, optional in the countryside',
    ],
    e: 'Year-round, all-day illuminated front lights have been compulsory in Sweden since 1977, even at noon in midsummer.',
  },
  q266: {
    p: 'Besides oncoming road vehicles, whom else does the law forbid dazzling with high beams (Helljus) at night?',
    o: [
      'High beams may stay on facing trains or boats as long as no cars approach',
      'Swedish law forbids dazzling train drivers on parallel railway lines and captains/pilots of vessels on adjacent waterways as well — dip to low beam whenever dazzle risk arises',
      'Switch on high beams plus front fog lights when meeting a train',
      'Simply switch off the right headlight bulb',
    ],
    e: 'Chapter 3 § 69 explicitly extends the anti-dazzle rule beyond road traffic to locomotives on adjacent tracks and boats on parallel waterways.',
  },
  q267: {
    p: '[Scenario] Driving with high beams at night on an unlit country road, the red taillights of a car travelling in the same direction appear ~250 m ahead, and you plan to overtake shortly. When should you dip and when may you restore high beams?',
    o: [
      'Keep high beams shining into their mirrors until well past',
      'Dip to low beam before dazzling the lead driver via their mirrors (typically ~150–200 m back), then switch high beams back on once alongside during the overtake so you illuminate the road ahead',
      'Drop to parking lights in darkness behind them',
      'Combine front fog lights and high beams behind them',
    ],
    e: 'Never dazzle a vehicle ahead through its mirrors. Once you pull alongside during overtaking (no longer shining into its mirrors), restore high beams immediately.',
  },
  q268: {
    p: 'When driving at night along an urban street or highway with satisfactory street lighting (Tillfredsställande belyst väg), are high beams (Helljus) permitted?',
    o: [
      'Yes, high beams are allowed freely in cities at night',
      'Prohibited — on adequately lit roads you must use low beam (Halvljus), not high beam',
      'Allowed whenever no oncoming car is visible',
      'Banned only on Friday and Saturday nights',
    ],
    e: 'High beams are banned on satisfactorily street-lit roads to avoid dazzling pedestrians, cyclists, and residents.',
  },
  q269: {
    p: 'In a dense nighttime blizzard (Ymnigt snöfall), high beams create a blinding white wall of reflected snow hiding lane markings. Switching to which lights improves visibility?',
    o: [
      'High beams + low beams + rear fog light all at once',
      'Dip to low beams (Halvljus) — or in severe snow/fog blinding even low beams, use low-mounted front fog lights (Dimljus fram) ALONE with position lights (never low + front fog together)',
      'Switch off all exterior lights',
      'Position lights plus cabin ceiling light',
    ],
    e: 'Lowering the beam angle (to Halvljus or Dimljus fram alone) sharply reduces blinding upward backscatter off falling snowflakes and thick fog.',
  },
  q270: {
    p: 'What wiring rule applies to auxiliary high beams (Extraljus / LED-ramp) mounted on a car in Sweden?',
    o: [
      'Must have an independent switch so they stay on with low beams in town',
      'Auxiliary high beams must be wired to illuminate ONLY together with the main high beams (Helljus) and extinguish instantly the moment you dip to low beam',
      'Legal to leave on while meeting cars if mounted below the bumper',
      'Category B cars are restricted to max one auxiliary lamp',
    ],
    e: 'LED light bars and extra spots are popular in northern Sweden and must switch on/off synchronously with the vehicle’s factory high beams.',
  },
  q271: {
    p: '[Scenario] Approaching a residential STOP sign that has NO painted white stop line on the road, just past a pedestrian crossing, where should you bring the car to a full stop?',
    o: [
      'Drive across the zebra stripes and stop with the nose inside the junction',
      'Yield at the crossing first; with no stop line, stop completely (0 km/h) immediately BEFORE entering the intersecting road at a point offering clear sight without blocking the zebra crossing',
      'Stopping 30 m back earlier counts as obeying STOP',
      'No stop line means the STOP sign is temporarily invalid',
    ],
    e: 'Under Chapter 3 § 19, when no Stopplinje is marked, execute your complete standstill immediately before the intersecting carriageway (while keeping pedestrian crossings unobstructed).',
  },
  q272: {
    p: 'Approaching a crossing marked with large white painted squares, a blue square Cycle Crossing sign (B8), and ≤30 km/h speed-calming humps (Cykelöverfart), what is your legal obligation?',
    o: [
      'Cars hold priority; cyclists must wait',
      'Adjust speed and perform mandatory statutory yielding (Väjningsplikt) to bicycles and mopeds crossing or about to enter the Cykelöverfart',
      'Yield only if cyclists dismount and walk',
      'Accelerate across the squares before the cyclist arrives',
    ],
    e: 'Cykelöverfart (square markings + B8 sign + ≤30 km/h design) imposes a strict duty on motorists to yield to riding cyclists — unlike ordinary unsigned Cykelpassage.',
  },
  q273: {
    p: 'On a multi-lane approach where solid lane lines divide lanes marked with white lane arrows (Körfältspilar) — straight arrow in left lane, right arrow in right lane — may you go straight from the right lane?',
    o: [
      'Arrows are merely friendly advice; go straight if you wish',
      'Once lanes are divided by solid lines with lane arrows, you MUST follow the arrow direction of your lane (right turn only) and may not go straight or cross solid lines',
      'Mandatory only during rush hours',
      'Signalling left allows turning left from the right-arrow lane',
    ],
    e: 'Lane arrows (M19) coupled with solid lane dividers are legally binding directional commands.',
  },
  q274: {
    p: '[Scenario] On a SATURDAY at 10:00 AM you park in a bay marked "P 2 tim" with time plates reading black "8–18" and bracketed black "(8–15)". Which time rule applies right now?',
    o: [
      'Saturday uses unbracketed 8–18, so the 2h limit runs until 18:00',
      'Saturday uses bracketed black **(8–15)**! Between 08:00 and 15:00 the 2-hour limit (and P-skiva) applies; after 15:00 until Monday 08:00 it is unrestricted',
      'Saturdays follow red digits and are unrestricted all day',
      'Parentheses mean parking is banned on Saturdays',
    ],
    e: 'Black parentheses apply to Saturdays and days before public holidays. At 10:00 AM on Saturday you are inside (8–15), so set your P-skiva for max 2 hours (and if arriving at 13:00, parking past 15:00 has no extra limit).',
  },
  q275: {
    p: 'When a FRIDAY happens to be a Swedish official red-letter public holiday (Röd dag, e.g., Good Friday / Långfredagen or Christmas Day), which line of figures on a parking time plate applies?',
    o: [
      'Unbracketed black weekday numbers',
      'Bracketed black numbers',
      'RED numbers (Sön- och helgdag) — any official public holiday follows the red figures regardless of the day of the week!',
      'White reflective numbers',
    ],
    e: 'Red digits apply on Sundays and all official public holidays (Sön- och helgdag), even if that holiday falls on a Tuesday or Friday.',
  },
  q276: {
    p: '[Scenario] Today is THURSDAY, and tomorrow FRIDAY is a Swedish public holiday (Helgdag). Looking at a plate reading "8–18 / (8–15) / red 8–15", which figures apply today (Thursday) and tomorrow (Friday)?',
    o: [
      'Thursday uses unbracketed black; Friday uses unbracketed black',
      'Thursday is the "day before a public holiday" (Dag före helgdag), so bracketed black **(8–15)** applies today; tomorrow Friday is a public holiday, so RED **8–15** applies!',
      'Both days use unbracketed 8–18',
      'Both days are completely unrestricted',
    ],
    e: 'Bracketed black figures do not mean "Saturday only" — they mean "Saturday AND any day immediately before a Sunday or public holiday" (Dag före sön- och helgdag), such as Maundy Thursday or Christmas Eve if preceding a holiday!',
  },
  q277: {
    p: 'Below a blue "P" sign hangs a supplementary plate showing ONLY a trailer icon or a wheelchair symbol. What does that supplementary plate do?',
    o: [
      'Allows ordinary passenger cars to park for max 1 hour',
      'Restricts that P-bay EXCLUSIVELY to the depicted vehicle or user group (e.g., valid disabled PRH permit holders, trailers, or buses) — ordinary B cars are barred',
      'Requires cars to be washed before parking',
      'Permits all automatic cars to park',
    ],
    e: 'Vehicle or user symbols below a P sign reserve the space solely for that category; parking an ordinary car there incurs fines and towing.',
  },
  q278: {
    p: 'Below a No Parking (C35) or Parking (P) sign hangs a small white arrow pointing UP (↑), DOWN (↓), or SIDEWAYS (↔). What spatial stretch does it denote?',
    o: [
      'Purely decorative with no spatial meaning',
      'Arrow UP (↑) / forward = rule begins FROM the sign onward; Arrow DOWN (↓) = prior rule ENDS at the sign; sideways/both arrows (↔) = applies in the indicated kerb direction(s)',
      'Left arrow means reverse into the space',
      'Down arrow means underground parking below',
    ],
    e: 'Extent arrows (T11 Utsträckning): ↑ starts from here onward; ↓ previous stretch ends here; ↔ applies on both sides of the pole.',
  },
  q279: {
    p: 'When may you drive or park a car onto public roadside grass verges, parks, or natural terrain (Gräsmatta / Terräng)?',
    o: [
      'Anytime the street feels too narrow, parking on roadside grass is legal',
      'Prohibited under the Off-Road Driving Act (Terrängkörningslagen) and Traffic Ordinance unless explicitly permitted by signs',
      'Allowed in winter when snow covers the grass',
      'All-wheel-drive automatic cars may park on grass verges',
    ],
    e: 'Sweden strictly protects parks, lawns, and off-road terrain (Terräng) from motor vehicle damage.',
  },
  q280: {
    p: 'Passing an "Entering Built-up Area" sign (Tättbebyggt område, E5 house silhouettes) with NO numbered speed limit sign posted alongside it, what becomes your maximum legal speed limit?',
    o: [
      '70 km/h',
      '**50 km/h** — Sweden’s base speed limit inside built-up areas (unless a specific 30/40/60 limit sign is posted)',
      '30 km/h',
      '80 km/h',
    ],
    e: 'Passing E5 (into built-up area) sets 50 km/h default; passing E6 (slashed town silhouette leaving built-up area) restores 70 km/h default unless otherwise signposted.',
  },
  q281: {
    p: '[Scenario] On an urban 50 km/h road, you pass a BLUE SQUARE sign displaying white "30" (E11 Recommended Lower Speed) rather than a round red-bordered 30 sign. Is driving 45 km/h an automatic speeding violation?',
    o: [
      'Blue square and red circle carry identical legal speed penalties',
      'Blue square E11 is an advisory recommended speed sign (no fixed speeding fine purely for 45), YET if road conditions/hazards (school, bumps, bend) make 45 unsafe or cause an incident, you violate the basic speed rule!',
      'Blue 30 sets a minimum speed of 30 km/h',
      'Indicates a free car park 30 m ahead',
    ],
    e: 'Round red-yellow C31 = statutory maximum speed limit; Square blue E11 = recommended safer speed due to road geometry or hazards — follow it carefully for safety.',
  },
  q282: {
    p: 'When the dashed centre line transitions from wide gaps to longer strokes with short gaps (3:1 ratio — Warning Line / Varningslinje M2), what is it signalling?',
    o: [
      'Ideal zone to accelerate past multiple cars',
      'Warns of an imminent solid no-overtaking line, reduced forward sight, or narrowing lane — you should generally not start a new overtake here',
      'Marks a bus-only lane',
      'Permits parking on the centre line',
    ],
    e: 'Varningslinje visually accelerates as an urgent cue that a solid line (Spärrlinje) or hazard lies immediately ahead.',
  },
  q283: {
    p: 'What is the rule for a solid-bordered white hatched chevron area (Spärrområde M12) painted on the tarmac?',
    o: [
      'Usable as temporary waiting bays',
      'Strictly off-limits — driving onto, cutting across, stopping, or parking on a hatched Spärrområde is prohibited',
      'Reserved exclusively for EV overtaking',
      'Banned only for heavy lorries, allowed for Category B cars',
    ],
    e: 'Treat a white hatched Spärrområde just like a raised concrete traffic island — never drive across or park on it.',
  },
  q284: {
    p: 'What do a continuous YELLOW kerb line (M21) and a dashed YELLOW kerb line (M22) prohibit?',
    o: [
      'Solid yellow = bus parking only; dashed yellow = free parking',
      'Solid yellow kerb line = No Stopping and No Parking (equivalent to C39 red cross); dashed yellow kerb line = No Parking (equivalent to C35 single slash, e.g., along bus stops)',
      'Applies only to construction vehicles',
      'Solid yellow marks a paid parking zone',
    ],
    e: 'Easy pairing: Red cross (C39) ↔ **Solid yellow line** (no stopping or parking); Single slash (C35) ↔ **Dashed yellow line** (no parking, brief Stanna allowed).',
  },
  q285: {
    p: '[Scenario] On a city street, the rightmost edge has a cycle lane (Cykelfält) separated by a wide white dashed line (part of the carriageway) and you intend to turn right in 40 m. How should you handle the Cykelfält?',
    o: [
      'Never touch it — sweep sharply right straight from the main lane across cyclists',
      'Signal right early, check your right mirror and blind spot, and when completely clear of cyclists merge cleanly toward the right across the dashed line before turning (or yield strictly to straight-ahead cyclists) — and NEVER park in a Cykelfält',
      'Use the cycle lane as an undertaking lane at speed',
      'Park inside the Cykelfält while waiting for a friend',
    ],
    e: 'Merging right into position shortly before a right turn when safe (after checking for cyclists!) prevents cutting across straight-riding cyclists ("right hook"), while parking in a Cykelfält is strictly banned.',
  },
  q286: {
    p: 'When passing a Children Warning sign (A10, Varning för barn) near a school or playground, during which times must you stay especially cautious?',
    o: [
      'Only during 08:00–08:30 school drop-off',
      'Throughout the entire day — children have short attention spans, poor speed judgement, and low height hidden behind parked cars, so they may dash out at any time; slow down and scan side gaps actively',
      'Only where zebra stripes are painted',
      'Two short horn beeps clear children off the kerb',
    ],
    e: 'Children under ~10 lack fully developed peripheral sight and gap-judgement skills. Lower speed markedly whenever seeing A10 or lines of parked cars near schools/playgrounds.',
  },
  q287: {
    p: 'In northern Sweden, what do the warning signs for Snowmobile Crossings (A37) or Skiers Crossing (A38) alert drivers to?',
    o: [
      'Snowmobiles hold absolute priority over highway cars',
      'Winter trails cross the road between high snowbanks — slow down and scan both snow-berm openings closely for fast-moving snowmobiles or skiers (who must yield to highway traffic, yet cannot stop fast)',
      'Cars are banned ahead; snowmobiles only',
      'Snowmobile rental station ahead',
    ],
    e: 'High roadside snowbanks hide emerging snowmobile riders and cross-country skiers who brake poorly on hard-packed snow/asphalt — ease off and scan trail gaps.',
  },
  q288: {
    p: 'Where is the warning sign for Two-Way Traffic Ahead (A24 — yellow triangle with one black upward arrow and one red downward arrow) most commonly placed?',
    o: [
      'At motorway on-ramps',
      'Right where a one-way street or centrally divided dual carriageway ends and reverts to undivided TWO-WAY traffic, reminding you to keep right and expect oncoming vehicles',
      'Where overtaking is banned',
      'At roundabout entrances',
    ],
    e: 'After driving along a one-way street or divided highway, drivers easily forget oncoming traffic will now share the carriageway; A24 provides an urgent wake-up cue.',
  },
  q289: {
    p: 'On ordinary rural roads (not motorways), roughly how far BEFORE a hazard is a triangular warning sign normally erected when no distance plate is attached?',
    o: [
      'About 5 metres from the hazard',
      'Typically ~150–250 metres before the hazard on rural roads (~200–400 m on motorways, ~50 m in towns), unless another figure is stated on a supplementary plate',
      'About 2 kilometres ahead',
      'Placed directly past the hazard',
    ],
    e: 'Standard placement distances give you time to lift off, scan, and adjust speed comfortably before reaching the danger.',
  },
  q290: {
    p: '[Scenario] Driving along a priority road, you pass a yellow diamond Huvudled sign crossed out by a black diagonal bar (B5 Huvudled upphör). Once past this junction, what rule governs the NEXT unmarked crossroad?',
    o: [
      'You still keep priority-road right of way',
      'Priority-road status has ENDED! From the next unmarked junction without give-way/signal control, the right-hand rule (Högerregeln) applies again',
      'A motorway begins ahead',
      'All turns are banned ahead',
    ],
    e: 'B5 (crossed-out yellow diamond) ends Huvudled priority immediately — re-activate strict right-hand rule observation at subsequent junctions.',
  },
  q291: {
    p: 'Comparing the round red-bordered sign (B6: black down arrow + red up arrow) with the blue square sign (B7: thick white up arrow + red down arrow) at a narrow bridge, which grants YOU priority over oncoming traffic?',
    o: [
      'The round red sign (B6) gives you priority',
      'The blue square sign (**B7**, white arrow up) gives YOU priority while oncoming traffic must yield; the round red sign (**B6**, red arrow up) requires YOU to yield to oncoming traffic!',
      'Both signs require you to wait for oncoming vehicles',
      'Both apply only to heavy lorries',
    ],
    e: 'Memory trick: Round red B6 ("my arrow is RED") = I yield; Blue square B7 ("my arrow is big WHITE") = I have priority over oncoming vehicles (yet still yield if a lorry is already mid-bridge!).',
  },
  q292: {
    p: 'Below a mandatory blue right-turn sign (D1) or entry ban hangs a plate reading "Gäller ej buss och taxi" (Does not apply to bus and taxi). What does this mean for your Category B private car?',
    o: [
      'Since buses and taxis go straight, private cars may follow them through',
      'The exemption applies strictly to buses and taxis ONLY — your Category B private car remains 100% bound by the main sign!',
      'Carrying 4 passengers qualifies a private car as a taxi',
      'Applies only during weekday morning peaks',
    ],
    e: 'Whenever you read "Gäller ej..." or "Undantag för...", verify whether you belong to the named group (bus, taxi, residents Boende, deliveries Varutransport) — ordinary private cars rarely do.',
  },
  q293: {
    p: 'After passing a "No Overtaking" sign (C27), when does the overtaking ban expire?',
    o: [
      'At the very next sign of any kind',
      'At an "End of Overtaking Ban" sign (C28) OR after passing the next ordinary intersection (unless C27 is repeated beyond it), provided markings and sight permit safe overtaking',
      'Remains active permanently until leaving Sweden',
      'Expires automatically after 500 metres',
    ],
    e: 'Prohibitions like C27 (no overtaking) and C35/C39 (no parking/stopping) end at the next road junction or an explicit cancellation sign — unlike speed limits, Huvudled, and ZON signs which continue past junctions.',
  },
  q294: {
    p: 'How do you immediately distinguish European route numbers (E4, E20) and national/regional route numbers (73, 222) from speed limit signs?',
    o: [
      'All route numbers are yellow circles with red borders',
      'Green background with white "E" number (E4, E20) = European highway (Europaväg); Blue rectangle with white digits (73, 222) = National/County road (Riks-/Länsväg); dashed border around number = route LEADING TO that road!',
      'Green E4 means max 4 km',
      'Blue 73 means minimum 73 km/h',
    ],
    e: 'Swedish directional sign colours: Green = E-route/motorway; Blue = general highway/city destination; White = local district/facility; Brown = tourist attraction; Dashed number border = leads TO that highway.',
  },
  q295: {
    p: 'On a blue direction sign to "Uppsala", what is the difference between a route number "E4" / "255" framed in a SOLID white border vs a DASHED white border?',
    o: [
      'Dashed border means that road is closed for roadworks',
      'A solid border means you are driving ON or turning directly onto that numbered highway; a **dashed border** means following this direction LEADS TO (connects to) that numbered highway',
      'Dashed border means EVs only',
      'Solid means toll road; dashed means free road',
    ],
    e: 'Dashed border around a route number ("streckad bård") tells you that turning or following that arrow brings you TO E4/255 rather than already being on it.',
  },
  q296: {
    p: 'Outside town or just past a bend you see this yellow-and-red triangular warning sign (A11). What does it warn of?',
    o: [
      'Pedestrian street ahead — no motor vehicles',
      'Warning: pedestrian crossing ahead (Varning för övergångsställe) — commonly placed where visibility is limited or speeds are higher, so slow early ready to yield',
      'Pedestrians must walk on the left side only',
      'School playground entrance ahead',
    ],
    e: 'Distinguish triangular warning A11 (pedestrian crossing ahead) from square blue sign B3 (exact location of the pedestrian crossing).',
  },
  q297: {
    p: 'Below the Wild Animals warning sign (A19 elk) hangs "↑ 6 km ↓". Over this 6 km stretch, when and where are elk and roe deer collisions most likely?',
    o: [
      'At midday 12:00 in brightest sunshine',
      'At dawn (Gryning) and dusk (Skymning), particularly along forest edges bordering open fields, clearings, or lakes',
      'Only at -20 °C midwinter when animals hibernate',
      '6 km wildlife park where stopping to feed animals is allowed',
    ],
    e: 'Elk and roe deer forage actively at twilight and cross roads especially where dense forest meets fields or water.',
  },
  q298: {
    p: 'Which official sign category does the round blue three-arrow roundabout sign (D3) belong to, and what direction does it enforce?',
    o: [
      'Warning sign — circle either clockwise or counter-clockwise',
      'Mandatory sign (Påbudsmärke) — requires all vehicles to circulate COUNTER-CLOCKWISE (keeping right of the central island) and yield to vehicles already inside',
      'Prohibition sign banning tricycles',
      'Local parking information sign',
    ],
    e: 'All round blue signs (Class D) are mandatory commands (Påbudsmärken). D3 enforces counter-clockwise flow and yielding to circulating traffic.',
  },
  q299: {
    p: '[Scenario] Driving a 2012 Euro 4 diesel automatic car in central Stockholm, you reach a street entry posted "Miljözon Klass 2" (such as Hornsgatan). May you drive straight ACROSS that street perpendicularly at a crossroad to continue onto another road?',
    o: [
      'Even crossing straight across at a perpendicular intersection is strictly forbidden',
      'In single-street Class 2 zones (like Hornsgatan), driving ALONG the street requires Petrol ≥ Euro 5 / Diesel ≥ Euro 6 / EV/gas, whereas driving straight ACROSS at a perpendicular junction is usually permitted',
      'Automatics may drive freely along any Class 2 street',
      'Open to Euro 4 diesels every Saturday and Sunday',
    ],
    e: 'Miljözon Klass 2 sets Euro 5 petrol / Euro 6 diesel minimums (EV/H₂/gas permitted). On single-street zones like Hornsgatan, driving along the street is banned for older cars while perpendicular crossing at crossroads is permitted.',
  },
  q300: {
    p: 'At a narrow bridge or tunnel entrance stands a round red-bordered sign showing "2,0 m" between two inward-pointing black triangles on the left and right edges (C17). What dimension is limited?',
    o: [
      'Maximum vehicle height 2.0 m',
      'Maximum overall vehicle WIDTH 2.0 m (Begränsad fordonsbredd — including cargo AND exterior wing mirrors!)',
      'Maximum wheelbase 2.0 m',
      'Minimum following gap 2.0 m',
    ],
    e: 'Inward triangles on left/right = max width (C17, includes wing mirrors and load); triangles top/bottom = max height (C18); "t" = weight limit.',
  },
  q301: {
    p: 'How does a round red-bordered "2 t" sign (C20) differ from one showing a wheel-axle graphic with "2 t" (C21)?',
    o: [
      'No difference — both limit kerb weight only',
      'Plain "2 t" (C20) limits total actual vehicle/trailer gross mass (Bruttovikt), whereas the axle symbol (C21) limits maximum load per single AXLE (Axeltryck)',
      'C21 restricts EV battery weight only',
      '2 t means max speed 20 km/h',
    ],
    e: 'Recognise the axle-and-wheels symbol: C20/C22 limit gross actual weight (Bruttovikt); C21 limits single-axle weight (Axeltryck); C23 limits bogie weight.',
  },
  q302: {
    p: 'What does a round red-bordered yellow sign showing a right-turning black arrow crossed out by a red diagonal slash (C25) prohibit?',
    o: [
      'Going straight — forces a right turn',
      'No right turn at the upcoming junction (Förbud mot högersväng) — note that a crossed U-arrow (C26) means No U-turn',
      'No parking on the right kerb',
      'No overtaking cyclists on the right',
    ],
    e: 'Slashed right-bend arrow = No Right Turn (C25); slashed left-bend arrow = No Left Turn; slashed U-turn arrow = No U-Turn (C26).',
  },
  q303: {
    p: 'What do signs showing an existing symbol crossed through by diagonal black/grey slashes (such as slashed motorway E2, slashed living street E10, or slashed 30-zone) signify?',
    o: [
      'Electronic driver assistance must be switched off ahead',
      'End of the previous rule or zone (Upphör) — e.g., motorway ends, living street ends, or 30-zone ends',
      'Toll plaza ahead',
      'Odd/even day driving starts ahead',
    ],
    e: 'Any slashed version of a zone, motorway, expressway, living street, or priority-road sign signals its termination — check immediately what new speed limit and right-of-way rules now apply.',
  },
  q304: {
    p: 'What does a ROUND BLUE sign displaying white numbers "30" (D10) mean?',
    o: [
      'Maximum speed limit 30 km/h',
      'Mandatory MINIMUM speed 30 km/h (Påbjuden lägsta hastighet) — under normal conditions you must not drive slower than 30 km/h, and slower vehicles may not enter',
      'Recommended maximum speed 30 km/h',
      'Parking area 30 m ahead',
    ],
    e: 'Round blue = Mandatory command! So round blue "30" commands a minimum speed of 30 km/h — the exact opposite of the round red-and-yellow "30" max-speed sign.',
  },
  q305: {
    p: 'Both are round blue signs showing a pedestrian and a bicycle: D6 separates them with a HORIZONTAL white line, whereas D7 separates them with a VERTICAL white line. What is the difference?',
    o: [
      'Both designate car-parking areas',
      'Horizontal line (D6) = shared mixed path for both pedestrians and cyclists; Vertical line (D7) = segregated side-by-side tracks (each keeps to their painted side) — motor vehicles are strictly banned from both',
      'Horizontal line permits cars at 10 km/h',
      'Vertical line permits motorcycles to enter',
    ],
    e: 'Knowing D5 (footpath only), D4 (cycleway only), D6 (mixed shared path), and D7 (divided path) helps drivers anticipate where pedestrians and fast cyclists ride alongside junctions.',
  },
  q306: {
    p: 'Seeing a square blue sign showing two upward white lanes merging into one (E14), what must you prepare for?',
    o: [
      'A motorway toll plaza ahead',
      'Reduction in number of lanes (Körfält slutar) — check mirrors/blind spots early, match speed, and zip-merge smoothly',
      'All lanes become reversible ahead',
      'Left lane turns into a bus lane',
    ],
    e: 'Lane-reduction signs give advance warning so drivers can adapt speed early and cooperate smoothly via alternating zipper merging.',
  },
  q307: {
    p: 'A square blue/white sign showing a blue T-shape capped with a red horizontal bar (E17) stands at the mouth of a street. What does it indicate?',
    o: [
      'U-turns prohibited ahead',
      'No-through road / Dead end (Återvändsväg) — vehicles may enter, but there is no through-exit for motor vehicles',
      'Road open to automatic cars only',
      'Road closes in 10 minutes',
    ],
    e: 'E17 warns of a dead-end street (variants with a bike/pedestrian symbol at the top mean walkers/cyclists can pass through, though cars must turn back).',
  },
  q308: {
    p: 'At roadworks lined with vertical red-and-yellow striped marker boards (Markeringsskärm X3), which side do the diagonal stripes tell you to pass on?',
    o: [
      'Stripes are purely decorative for night reflection',
      'Pass on the side toward which the stripes slope DOWNWARD (imagine water sliding down the stripes toward the open lane)',
      'The downward side is an open excavation pit',
      'Indicates automatic cars are banned ahead',
    ],
    e: 'Consistent rule for X3 hazard markers: steer toward the side the diagonal stripes slope down toward.',
  },
  q309: {
    p: 'What does a round blue sign with a white diagonal arrow pointing down-right (D2 Påbjuden körbana) command?',
    o: [
      'Must turn right off the motorway ahead',
      'Mandatory keep-right past a traffic island, bollard, or roadworks barrier (pointing down-left = keep left; two diverging arrows = pass on either side)',
      'Must park on the right shoulder only',
      'Right rear tyre pressure warning',
    ],
    e: 'Commonly mounted on central traffic islands (Refug) and tunnel dividers: pass strictly on the indicated side to avoid entering oncoming lanes.',
  },
  q310: {
    p: 'Seeing a yellow-and-red triangular warning sign depicting two black vertical lines pinching closer together toward the top (A5), what should you prepare for?',
    o: [
      'Bridge toll plaza ahead',
      'Road narrows ahead (Avsmalnande väg) — ease off, check oncoming vehicles, and prepare to merge or yield if two cars cannot pass simultaneously',
      'One-way street begins immediately',
      'Speed cameras on both sides ahead',
    ],
    e: 'A5 warns of carriageway narrowing (symmetrical or on one side only), giving early notice to adjust speed and cooperate.',
  },
  q311: {
    p: 'You see a triangular warning sign showing a double S-bend symbol (A2) with a plate reading "↑ 3 km ↓" underneath. Which detail about the curves should you pay special attention to?',
    o: [
      'Focus only on the final bend 3 km ahead',
      'The bottom-most bend of the symbol shows the direction of the FIRST sharp bend; meanwhile "↑ 3 km ↓" warns that repeated dangerous curves continue across a 3 km stretch',
      'Indicates you may only accelerate to 110 km/h after 3 km',
      'Indicates three bridges ahead',
    ],
    e: 'Always read multi-curve signs (A2) from bottom to top: whichever way the symbol bends first at the bottom is the direction of the very first curve.',
  },
  q312: {
    p: 'On steep hill warning signs (A3/A4, triangle showing a black slope with e.g. 10%), how do you tell uphill from downhill, and what does a steep downhill mean for an automatic driver?',
    o: [
      'Applies only to heavy lorries; passenger cars ignore it',
      'Read left to right: sloping down-right = steep downhill (Brant utförslutning); climbing up-right = steep uphill. For steep descents, shift an automatic into B or lower gear (L/manual) for engine/regen braking to prevent brake overheating!',
      '10% means reduce max speed by 10 km/h',
      'Downhill symbol means shift an automatic into N to coast',
    ],
    e: 'Always read slope icons from left to right (down-right = descent; up-right = climb). 10% means 10 m elevation change per 100 m driven — never ride the foot brake continuously down long gradients.',
  },
  q313: {
    p: 'What does a yellow-and-red triangular warning sign showing a car with wavy crossed skid tracks behind it (A13) warn of?',
    o: [
      'Designated drifting practice area ahead',
      'Slippery road ahead (Varning för hal väg — wet stones, black ice, rain slicks, or fresh tar); adjust speed smoothly and avoid harsh braking or sudden steering',
      'Studded tyres mandatory ahead',
      'ABS systems banned ahead',
    ],
    e: 'A13 alerts drivers to unusually low-grip surfaces and is often paired with a supplementary plate stating why (e.g., "Vid regn" when wet, or "Tjälskador" frost heave).',
  },
  q314: {
    p: 'When you pass a Loose Chippings warning sign (A14 Varning för stenskott — triangle showing stones flying off a tyre), what action prevents damage and hazards?',
    o: [
      'Speed up quickly to clear the zone before getting hit',
      'Slow down markedly and increase following distance (especially avoid tailgating trucks) so tyres do not fling loose gravel into your or oncoming windscreens',
      'Switch on windscreen wipers to sweep flying stones aside',
      'Use high beams to reveal loose gravel',
    ],
    e: 'Swedish summer road surface-dressing leaves loose chippings; lowering speed and widening gaps prevents cracked windscreens and loss of grip.',
  },
  q315: {
    p: 'Seeing a triangular warning sign showing a THICK black vertical trunk line intersected by a THIN side line (A27), what priority rule applies at that upcoming junction?',
    o: [
      'Högerregeln applies ahead',
      'A27 warns of an upcoming junction where traffic on the minor side road must yield to YOU (thick trunk line), though you must still watch cautiously in case a side-road driver fails to yield',
      'You must yield to traffic from the side road',
      'No overtaking allowed ahead',
    ],
    e: 'Compare A28 (equal-thickness cross = Högerregeln) vs A27 (thick trunk + thin cross = intersecting road yields to you). Note A27 applies to that specific junction and does not itself designate a full Huvudled.',
  },
  q316: {
    p: 'Approaching an unbarriered railway level crossing, you pass three rectangular countdown marker boards with red/yellow diagonal bars (A38): 3 bars, then 2 bars, then 1 bar. Roughly what do they indicate?',
    o: [
      '10 m, 20 m, and 30 m respectively',
      'They divide the distance from the warning sign to the tracks into thirds (typically ~150 m = 3 bars, ~100 m = 2 bars, ~50 m = 1 bar outside built-up areas), signalling progressive slowing and checking for trains',
      'Three bars mean three parallel railway tracks',
      'One bar means trains pass at 100 km/h',
    ],
    e: 'Level-crossing distance markers (A38) prepare you in stages to slow smoothly and scan left and right before reaching the St Andrew’s Cross (Kryssmärke A39).',
  },
  q317: {
    p: 'Mounted right beside the rails stands the yellow/white St Andrew’s Cross sign (Kryssmärke A39). What is the crucial difference between a SINGLE cross and a DOUBLE cross (extra half-arms underneath)?',
    o: [
      'Double cross means disused tracks where parking is allowed',
      'Single cross = 1 track; Double cross = MULTIPLE tracks (≥2 parallel tracks) — once one train passes, NEVER cross immediately until confirming no second train approaches on another track!',
      'Double cross admits double-decker buses only',
      'Double cross doubles parking fees nearby',
    ],
    e: 'Multiple-track trap: motorists often start moving right after the first train clears, straight into a second train coming the opposite way on the adjacent track.',
  },
  q318: {
    p: 'Below a round "80" speed sign hangs a supplementary plate showing a heavy lorry icon (or "> 3.5 t"). Driving a 2,100 kg Category B automatic passenger car, does that 80 km/h restriction govern your car?',
    o: [
      'Yes — because the sign reads 80, cars are also capped at 80',
      'No — when a supplementary plate specifies heavy vehicles (e.g., lorry icon / >3.5 t), the 80 limit applies ONLY to vehicles above that threshold; your B passenger car follows the road’s passenger-car speed limit',
      'Passenger cars may drive up to 150 km/h there',
      'Applies only to manual lorries, not automatic lorries',
    ],
    e: 'Golden rule of supplementary plates (Tilläggstavlor): they qualify/narrow the scope of the main sign immediately above them.',
  },
  q319: {
    p: '[Scenario] Driving out onto a main road in heavy snow, snow completely covers the letters on the junction sign, yet its unmistakable OCTAGONAL silhouette stands out clearly. What must you do?',
    o: [
      'Because the text is unreadable under snow, the legal stopping duty is suspended',
      'An octagon uniquely identifies STOP (Stopplikt) across all of Sweden — even snow-covered, you MUST bring the wheels to a full 0 km/h standstill and yield to cross-traffic!',
      'Octagonal shape means you are on a priority road',
      'Slow to 20 km/h and give one horn beep',
    ],
    e: 'Sweden’s priority signs rely on unmistakable geometry so snow never invalidates them: octagon = STOP, inverted triangle = Give Way, diamond = Priority Road.',
  },
  q320: {
    p: 'At a Stockholm tunnel entrance stands a round yellow-and-red sign depicting a vehicle with orange/red flames/sparks above it (C7). Which vehicles are barred from entering?',
    o: [
      'Pure electric and hybrid passenger cars',
      'Vehicles transporting hazardous / dangerous goods (Farligt gods) — ordinary private Category B automatic cars (including EVs) may drive through normally',
      'Cars fitted with roof luggage racks',
      'Cars previously involved in rear-end collisions',
    ],
    e: 'Sign C7 (No vehicles carrying dangerous goods) protects tunnels, bridges, and water-catchment zones; normal passenger cars are unaffected.',
  },
  q321: {
    p: 'What does a round yellow-and-red sign displaying a passenger car ABOVE a motorcycle (C4) prohibit?',
    o: [
      'Allows only cars and motorcycles; bans heavy lorries',
      'Prohibits ALL motor vehicles except Class II mopeds (C4 bans cars, vans, trucks, motorcycles, and Class I mopeds — only cyclists, Class II mopeds, and pedestrians may enter)',
      'Prohibits cars from overtaking motorcycles',
      'Free shared parking for cars and motorcycles only',
    ],
    e: 'Do not mistake C4 for a "cars & motorcycles allowed" sign! Yellow circles with red borders ALWAYS signify prohibition (Förbud).',
  },
  q322: {
    p: 'Seeing a square blue sign depicting a white speed-bump hump profile (E12 Farthinder) in town, what should you prepare for?',
    o: [
      'Off-road mountain track ahead',
      'Physical speed hump / traffic-calming ramp ahead — slow smoothly in advance to protect suspension and yield safely to crossing pedestrians or cyclists',
      'Deep water puddle ahead',
      'Accelerate briskly so suspension glides over smoothly',
    ],
    e: 'E12 commonly precedes raised pedestrian or cycle crossings in 30 km/h zones; approach smoothly at low speed.',
  },
  q323: {
    p: 'What do rectangular GREEN directional signs (e.g., white "E4 · Stockholm 45") signify in Sweden’s signage system?',
    o: [
      'Scenic tourist byways',
      'Routes forming part of or leading to European highways (Europaväg, e.g., E4/E6/E18/E20) and motorways (Motorväg)',
      'Dedicated EV charging corridors',
      'One-way rural farm lanes',
    ],
    e: 'Swedish directional sign palette: Green = E-routes/motorways; Blue = ordinary roads/towns; White = local areas/facilities; Brown = tourist sights; Orange/yellow = temporary roadworks detours.',
  },
  q324: {
    p: '[Scenario] Approaching roadworks on your route to the airport, the permanent blue sign points straight ahead while a temporary ORANGE sign with black text points right (Omledning / detour). Which must you follow?',
    o: [
      'Permanent blue signs always override orange temporary signs',
      'Follow the temporary ORANGE detour sign (and yellow works signs) — temporary works signs guide you around closed sections safely',
      'Stop in the middle of the junction and wait for roadworks to finish',
      'Drive straight inside the fenced roadworks anyway',
    ],
    e: 'Temporary orange detour panels (F20/Tillfällig vägvisning) and orange/yellow road markings supersede permanent routing around closed zones.',
  },
  q325: {
    p: 'What does a rectangular BROWN directional sign with a white flower/heritage/castle symbol (H1) indicate?',
    o: [
      'High rockfall danger ahead',
      'Tourist attractions, historic monuments, nature reserves, or national parks (Turistmål)',
      'Ordinary private cars prohibited',
      'Restricted military zone ahead',
    ],
    e: 'Across Sweden and Europe, brown signs mark tourist destinations and cultural or natural landmarks.',
  },
  q326: {
    p: '[Scenario] After passing a square blue ONE-WAY sign (E16, white upward arrow on blue square), lane arrows at the next junction permit turning right. May you turn right there?',
    o: [
      'No — one-way signs prohibit all turns just like round blue signs',
      'Yes! Square blue E16 merely informs you that traffic on your current street moves in one direction only (no oncoming traffic); it does NOT forbid turning right or left at permitted junctions',
      'Left turns allowed only, not right turns',
      'You may only exit a one-way street in reverse',
    ],
    e: 'Contrast E16 (square blue = one-way street info, turns allowed where permitted) with D1 (round blue = mandatory command to go only in arrow direction).',
  },
  q327: {
    p: 'Along a two-way road with no pavement, which side of the road should PEDESTRIANS (Gående) legally walk on?',
    o: [
      'On the right shoulder facing away from approaching traffic',
      'On the FAR LEFT edge facing oncoming vehicles (unless special bends make the right safer), so pedestrians see approaching cars early — drivers must leave generous space',
      'Along the white centre line',
      'Along motorway right hard shoulders',
    ],
    e: 'Chapter 7 § 1 directs pedestrians without pavements to walk on the left facing oncoming cars (whereas cyclists ride on the right with traffic). Knowing this helps drivers spot walkers early.',
  },
  q328: {
    p: 'If someone gets off and PUSHES their bicycle across a pedestrian crossing on foot (Leder cykeln), what is their legal status?',
    o: [
      'Still treated as a vehicle required to wait for cars',
      'Pushing a bicycle on foot legally classifies the person as a PEDESTRIAN (Gående) — motorists MUST stop and yield at pedestrian crossings just as for any other pedestrian',
      'Neither pedestrian nor vehicle, holding zero right of way',
      'Must use the car carriageway',
    ],
    e: 'Riding across a standard zebra crossing ≠ pedestrian; dismounting and walking while pushing a bicycle (or pram) = pedestrian with full pedestrian-crossing protection.',
  },
  q329: {
    p: '[Scenario] A road-sweeper / maintenance machine (Väghållningsfordon) flashing amber roof warning lights moves slowly on your side or briefly faces traffic along the kerb. What do amber lights mean and how should you act?',
    o: [
      'Amber lights grant absolute emergency priority like an ambulance siren',
      'Amber warning lights signal slow work/obstruction/road maintenance (during active work, maintenance vehicles may deviate from keep-right/parking rules); slow sharply, watch patiently, and pass safely when clear',
      'Speed past briskly on the right kerb',
      'Vehicle is abandoned scrap awaiting tow',
    ],
    e: 'Contrast flashing roof lights: Blue = emergency services (urgent absolute yield); Amber/Orange = roadworks, wide/slow loads, or maintenance work requiring extra caution.',
  },
  q330: {
    p: 'When parking parallel or bay-parking next to a pavement (Gångbana), may the rear overhang or a rear-mounted bicycle rack extend above the pavement surface while the tyres stay on the road?',
    o: [
      'Yes, up to 1 m overhang is fine if tyres do not touch the kerb',
      'No! No part of the vehicle (bumpers, rear overhang, or mounted bicycle carrier) may project into and obstruct a pavement or cycle path',
      'Allowed for compact hatchbacks only',
      'Allowed at night when few pedestrians pass',
    ],
    e: 'Wheelchairs, prams, and blind pedestrians rely on unobstructed pavement width; neither tyres nor bodywork/racks may intrude over pavements or cycle tracks.',
  },
  q331: {
    p: 'Why must a Category B car driver know the difference between Moped Klass I (45 km/h, yellow licence plate) and Moped Klass II (25 km/h, unplated)?',
    o: [
      'Both reach 70 km/h and both use motorways',
      'Class I (max 45 km/h, plated) uses motor carriageways (banned from cycle tracks & motorways); Class II (max 25 km/h, unplated) normally uses cycle tracks — so expect faster mopeds in cycle crossings when turning!',
      'Class I reaches 90 km/h',
      'Both ride legally on pedestrian pavements',
    ],
    e: 'Class II mopeds (and e-bikes up to 25 km/h) share cycle paths and approach cycle crossings far faster than joggers or walkers — crucial when checking right blind spots before turning.',
  },
  q332: {
    p: 'Which statement regarding speed limits on Swedish motorways (Motorväg) is accurate?',
    o: [
      'Every green motorway sign automatically enforces min 90 / max 120 km/h',
      'Motorways have NO single universal fixed limit — always obey posted signs (70/80/90/100/110/120 km/h), and there is no statutory minimum speed number (only ≥40 km/h vehicle capability)',
      'Limits drop automatically to 70 km/h nationwide in winter regardless of signs',
      'Pure EVs get a +10 km/h motorway exemption',
    ],
    e: 'Urban motorways around Stockholm/Gothenburg frequently carry 70 or 80 km/h limits or dynamic variable signs; always read current signs rather than assuming 110.',
  },
  q333: {
    p: '[Scenario] Entering an urban motorway gantry with dynamic overhead LED speed displays, the illuminated red-ringed LED display flashes down from 70 to "50", while an old metal pole sign on the verge says "70". Which limit applies?',
    o: [
      'The static metal "70" sign takes priority; LED is advisory',
      'Obey the illuminated **50 km/h** variable LED sign — variable speed signs reflect real-time congestion, incidents, or weather and carry full statutory authority',
      'Average the two at 60 km/h',
      'Ignore the LED sign in clear dry weather',
    ],
    e: 'Dynamic variable speed signs (Variabla vägmärken) are legally binding maximum limits and typically warn of stationary queues or hazards just ahead.',
  },
  q334: {
    p: 'Beneath a round blue mandatory sign or bus-lane sign hangs a plain black-text supplementary plate reading "7–9". When does the main rule apply?',
    o: [
      'Only outside 07:00–09:00',
      'Strictly during 07:00–09:00 on ordinary weekdays (unbracketed black = Mon–Fri excluding holidays/holiday eves)',
      'From July to September every year',
      'Maximum waiting time 7 to 9 minutes',
    ],
    e: 'Time plates (T6) apply equally to turn restrictions, bus lanes, and parking rules — outside the posted hours, the restriction lifts unless other signs apply.',
  },
  q335: {
    p: '[Scenario] In heavy urban nighttime rain on street-lit roads, is it legal to drive using ONLY front fog lights (Dimljus fram) + position lights instead of low beams (Halvljus)?',
    o: [
      'Yes — front fog lights may replace low beams anytime day or night',
      'In DAYLIGHT front fog lights may substitute for low beams, whereas in DARKNESS (night/dusk) low beams (Halvljus) are required by default — front fog lights may replace low beams in darkness ONLY in dense fog or heavy snow causing severe glare (and never simultaneously with low beams!)',
      'Switch on both low beams and front fog lights together at night',
      'DRL alone suffices on street-lit urban roads at night',
    ],
    e: 'Chapter 3 § 71 permits front fog lights instead of low beams in daylight, OR in darkness strictly during fog/heavy precipitation; in ordinary dark rain, use low beam (Halvljus).',
  },
  q336: {
    p: 'What does Sweden’s overarching traffic rule — the Fundamental Care Principle (Grundregeln 2 kap. 1 §) and traffic cooperation (Samspel) — demand?',
    o: [
      'Right of way frees you from fault in any crash',
      'Every road user must act with care and consideration to avoid danger or obstruction, paying special regard to children, elderly, and disabled people — yielding rather than forcing priority',
      'Applies only during the 45-minute driving exam',
      'Requires stopping on motorways to let slip-road traffic enter',
    ],
    e: 'Chapter 2 § 1 is the foundation of Swedish traffic law: preventing collisions and protecting vulnerable road users always outranks insisting on technical priority.',
  },
  q337: {
    p: 'Before traffic lights in town, a large white box painted with a bicycle symbol sits ahead of a set-back car stop line (Cykelbox). May your car stop inside that bicycle box on red?',
    o: [
      'Yes, creeping forward into the box on red is fine',
      'Strictly prohibited! Cars must stop BEHIND the car stop line before the Cykelbox so waiting cyclists stay clearly visible ahead of car/lorry front blind zones',
      'Pure EVs may wait inside a Cykelbox',
      'Allowed at night when few cyclists are around',
    ],
    e: 'Advanced stop boxes (Cykelbox) keep cyclists visible right in front of drivers and prevent deadly left/right-turning blind-spot collisions when the light turns green.',
  },
  q338: {
    p: '[Scenario] On a city street with a dashed centre line, a removal lorry with hazard lights and lowered tail-lift blocks two-thirds of your right lane. With clear sight ahead, how should you pass?',
    o: [
      'Never cross the centre line; wait until the lorry finishes unloading',
      'Signal left, check mirrors & blind spot, yield to oncoming traffic, pass slowly across the centre line watching sharply for workers stepping out from in front of the lorry cab, then signal right back to your lane',
      'Swerve quickly around without signalling',
      'Mount the right-hand pavement to drive past the lorry',
    ],
    e: 'Passing stationary obstructions safely: yield to oncoming traffic, observe & signal properly, keep speed very low around blind cab edges where workers/pedestrians step out.',
  },
  q339: {
    p: 'Inside a pedestrian-priority Living Street (Gångfartsområde), if a car lightly strikes a pedestrian, who almost always bears primary legal liability?',
    o: [
      'The pedestrian for failing to watch for cars',
      'The CAR DRIVER — law mandates walking speed and an absolute duty to give way to pedestrians (Väjningsplikt mot gående) throughout Gångfartsområde',
      'Automatically split 50/50',
      'Driver liable only during snowfall',
    ],
    e: 'Pedestrians own Gångfartsområde; motorists are guests strictly capped at walking pace (~5–7 km/h) ready to stop immediately.',
  },
  q340: {
    p: 'A motorway displays a "110" speed sign, yet a sudden cloudburst floods wheel tracks and cuts visibility to 50 m. What is the legally required speed?',
    o: [
      'Hold near 110 km/h because driving 70 on a motorway is illegal',
      'Slow down drastically to suit visibility and grip (e.g., 60–70 km/h or lower) so your stopping distance fits within 50 m and you avoid aquaplaning — the Basic Speed Rule always overrides the posted maximum!',
      'Hold 100 km/h with hazard lights on',
      'AWD automatic cars may hold 110 km/h safely',
    ],
    e: 'Posted limits (110) are maximums under ideal conditions only. Under Chapter 3 § 14, driving faster than sight and grip allow is both illegal and dangerous.',
  },
  q341: {
    p: 'Using the Swedish driving-test rule-of-thumb (drop the last digit × 3 for a 1-second reaction time), roughly how long is your reaction distance (Reaktionssträcka) at 50 km/h and 90 km/h?',
    o: [
      '~5 m at 50 km/h; ~9 m at 90 km/h',
      '~15 m at 50 km/h; ~27 m at 90 km/h',
      '~25 m at 50 km/h; ~81 m at 90 km/h',
      '~30 m at 50 km/h; ~45 m at 90 km/h',
    ],
    e: 'Exam mental shortcut (1 s reaction): 5×3 = 15 m; 9×3 = 27 m (exact physical values are speed ÷ 3.6 = 13.9 m and 25 m).',
  },
  q342: {
    p: 'On dry asphalt, braking distance (Bromssträcka) at 30 km/h is ~4.5 m. Raising speed to 120 km/h (4× faster) makes braking distance roughly how long?',
    o: [
      '~18 m (4×)',
      '~36 m (8×)',
      '~72 m (4² = 16× longer!)',
      '~144 m',
    ],
    e: 'Because braking distance grows with the SQUARE of speed, 4× speed produces $4^2 = 16$× braking distance (4.5 × 16 = 72 m) — plus ~36 m reaction = >108 m total stopping distance!',
  },
  q343: {
    p: 'Braking distance on dry tarmac at 40 km/h is ~8 m. With a 1-second reaction time at 80 km/h (reaction ~24 m), roughly what is the TOTAL stopping distance (Stoppsträcka)?',
    o: [
      '~32 m',
      '~56 m (~24 m reaction + 8×4 = 32 m braking)',
      '~40 m',
      '~88 m',
    ],
    e: 'Calculate each part separately: 80 km/h reaction ≈ 8×3 = 24 m; doubling speed (40→80) quadruples braking (8×4 = 32 m); total ≈ 24 + 32 = 56 m.',
  },
  q344: {
    p: 'Compared with good dry asphalt, roughly how many times longer is braking distance (Bromssträcka) at the same speed on polished glare ice (Blankis)?',
    o: [
      'Only about 1.5× longer',
      '**4 to 10× longer** (or more), because ice friction coefficient drops below ~0.1 compared with ~0.8 on dry asphalt',
      'No longer at all thanks to winter tyres and ABS',
      'Only reaction distance gets longer',
    ],
    e: 'Typical friction coefficients: dry tarmac ~0.8, wet ~0.4–0.5, packed snow ~0.2–0.3, glare ice ~0.05–0.1 — stretching icy braking 4–10×.',
  },
  q345: {
    p: 'At a constant 50 km/h, total stopping distance on dry asphalt is ~27 m. Moving onto slushy or snowy roads at the same 50 km/h, which component lengthens and which stays unchanged?',
    o: [
      'Reaction distance lengthens; braking distance stays constant',
      'At equal driver alertness, reaction distance (~15 m) stays UNCHANGED; BRAKING distance multiplies sharply, raising total stopping distance',
      'Both reaction and braking shorten',
      'Neither changes in an automatic car',
    ],
    e: 'Reaction distance depends solely on driver reaction time and speed; braking distance depends on speed², road grip, tyres, brakes, and slope/load.',
  },
  q346: {
    p: 'For an unbelted occupant crashing head-on into a solid object, what free-fall building heights correspond roughly to 50 km/h and 90 km/h?',
    o: [
      '50 km/h ≈ 1st floor; 90 km/h ≈ 2nd floor',
      '50 km/h ≈ falling from the **3rd floor (~10 m)**; 90 km/h ≈ falling from the **10th floor (~32 m)**!',
      '70 km/h ≈ jumping from 1 m',
      'Car bumpers eliminate fall-height energy equivalence',
    ],
    e: 'Using $v^2 = 2gh$: 50 km/h equals ~10 m drop (3 storeys); 90 km/h equals ~32 m (10–11 storeys); 110 km/h equals ~48 m (16 storeys).',
  },
  q347: {
    p: '[Scenario] On a 30 km/h street outside a primary school, a speeding driver does 50 km/h when a child chases a ball out 20 m ahead. How drastically does outcome differ between 30 km/h and 50 km/h over those 20 m?',
    o: [
      'Virtually identical — both stop safely ahead of the child',
      'At 30 km/h total stopping distance is ~13–15 m (stops cleanly in time); at 50 km/h reaction alone eats ~15 m so the car still slams the child at ~40 km/h (often fatal)!',
      '50 km/h stops sooner due to stronger engine braking',
      'Sport mode stops both within 10 m',
    ],
    e: 'Pedestrian survival rate exceeds 90% at 30 km/h collisions, but fatality risk jumps to ~50–80% at 50 km/h — the scientific reason behind Sweden’s 30 km/h school zones.',
  },
  q348: {
    p: 'How does gradient affect braking distance when driving a fully loaded automatic car down an 8% slope vs flat ground?',
    o: [
      'Downhill gravity pulls forward against the brakes, LENGTHENING braking distance markedly (whereas uphill gravity shortens it)',
      'Downhill braking distance becomes shorter',
      'Automatic braking distance is identical uphill and downhill',
      'Only heavy lorries are affected by slopes',
    ],
    e: 'Downhill gravity adds forward force, lengthening braking distances and overheating brake pads if you stay continuously on the pedal.',
  },
  q349: {
    p: 'Loading 5 adults plus heavy luggage (+400 kg over empty kerb weight) affects braking distance on dry roads in what way?',
    o: [
      'Extra downward force on tyres halves braking distance',
      'More mass means more kinetic energy to dissipate as heat and heavier load on tyres/brakes, lengthening braking distance (especially downhill or with worn components) — leave extra margin',
      'Added weight shortens reaction distance only',
      'Heavy EV batteries prevent load from affecting braking',
    ],
    e: 'Greater mass increases stopping effort, brake heat, and tyre stress, particularly during sustained descents or emergency stops.',
  },
  q350: {
    p: 'How many metres per second does a car cover while travelling at 100 km/h?',
    o: [
      '~10 m/s',
      '~28 m/s (100 ÷ 3.6 ≈ 27.8 m/s)',
      '~50 m/s',
      '~100 m/s',
    ],
    e: 'Convert km/h ÷ 3.6 = m/s: 100 km/h ≈ 27.8 m/s; 90 km/h = 25 m/s; 72 km/h = 20 m/s; 36 km/h = 10 m/s. Looking down for just 2 seconds at 100 km/h travels 56 m completely blind!',
  },
  q351: {
    p: '[Scenario] On a 30 km stretch of 90 km/h rural highway, you consider speeding at 110 km/h to arrive earlier. Roughly how much time do you save, and at what risk?',
    o: [
      'Saves nearly 15 minutes with minimal extra risk',
      'Saves barely **3.6 minutes** (20 min at 90 vs 16.4 min at 110), while increasing crash impact energy by ~49% and fatal risk sharply — completely poor trade-off',
      'Saves a full 10 minutes',
      '110 km/h actually saves 20% fuel',
    ],
    e: 'At 90 km/h, 30 km takes 20 min; at 110 km/h, 16.4 min — saving 3.6 minutes while energy ($v^2$) jumps $(110/90)^2 - 1 \\approx 49\\%$.',
  },
  q352: {
    p: 'When two cars of equal weight collide head-on, each travelling at 70 km/h, the crash severity experienced by each car corresponds roughly to hitting an immovable rigid concrete wall at what speed?',
    o: [
      '140 km/h into a rigid wall',
      'Roughly **70 km/h** into a rigid wall (whereas if a light car meets a heavy lorry head-on at 70 each, the lorry pushes the light car backward, inflicting ~110–130 km/h wall-equivalent violence on the light car!)',
      '35 km/h light bump',
      'Velocities cancel out to 0',
    ],
    e: 'Equal opposing momenta cancel at the impact line, matching a 70 km/h rigid-wall impact each — NOT 140 km/h. Mass mismatch against heavy lorries is far deadlier for the lighter car.',
  },
  q353: {
    p: 'Which factors determine a driver’s reaction time (typically ~0.8–1.0 s when alert and focused)?',
    o: [
      'Tyre compound hardness, tarmac roughness, and brake disc temperature',
      'Driver alertness & mental readiness (fatigue, alcohol, medications, phone distraction, experience, and hazard anticipation / Handlingsberedskap)',
      'Cabin air-conditioning temperature setting',
      'Whether the car is FWD, RWD, or AWD',
    ],
    e: 'Covering the brake early when spotting potential hazards (Handlingsberedskap) can trim reaction time under 0.5 s, while fatigue, alcohol, or phone distraction stretches it to 2–3+ seconds.',
  },
  q354: {
    p: '[Scenario] In moderate rain at 90 km/h, as the car ahead passes a roadside post you count "1001, 1002" — and your front bumper passes the post halfway through "1002". What must you do right away?',
    o: [
      'Nothing — that gap is ideal',
      'Ease off smoothly to widen the gap! You are at ~1.5 s, whereas wet roads demand **4–5+ seconds** safety margin',
      'Close up to 1 second in the lead car’s drier tyre tracks',
      'Signal left and overtake immediately from right behind',
    ],
    e: 'Dry roads need ≥3 seconds; rain, snow, and ice demand 4–5+ seconds. Never hug a lorry or car’s wheel tracks — blinding spray kills visibility.',
  },
  q355: {
    p: 'Why is keeping an extra-long following gap (3–4+ seconds) behind a large semi-trailer lorry (Lastbil) on country roads especially vital?',
    o: [
      'Truck exhaust stains bonnet paint',
      'Following closely lets the lorry’s huge box block your entire forward view of bends, signals, oncoming traffic, and hazards, AND places you inside the truck driver’s rear blind spot',
      'Lorries always brake far shorter than passenger cars',
      'Swedish law mandates a 200 m gap behind lorries',
    ],
    e: 'Rule of thumb: "If you cannot see the lorry’s side mirrors, the lorry driver cannot see you." Dropping back also lets you see ahead cleanly before planning any overtake.',
  },
  q356: {
    p: 'Which group consists ENTIRELY of ACTIVE safety systems (Aktiv säkerhet — preventing crashes before impact)?',
    o: [
      'Airbags, seatbelt pretensioners, crumple zones (Deformationszon)',
      'ABS brakes, ESC stability control, good tyre tread, effective headlights, AEB emergency braking, and blind-spot alerts',
      'Front head restraints (Nackstöd) and child safety seats',
      'Side-impact door beams and high-strength steel safety cage',
    ],
    e: 'Active safety prevents crashes (ABS, ESC, tyres, brakes, lights, AEB); Passive safety reduces injury during impact (belts, airbags, head restraints, crumple zones, child seats).',
  },
  q357: {
    p: 'How do engineered front and rear crumple zones (Deformationszoner) protect occupants during a crash?',
    o: [
      'By staying completely rigid to bounce the other car away',
      'By folding/crushing controllably to absorb kinetic energy and lengthen deceleration time over extra milliseconds while keeping the stiff passenger safety cell (Skyddsbur) intact',
      'Purely to save sheet-metal weight and fuel',
      'Only active in impacts below 10 km/h',
    ],
    e: 'Impulse physics ($F \\cdot \\Delta t = \\Delta p$): extending deceleration duration even slightly cuts peak G-forces on belted occupants dramatically.',
  },
  q358: {
    p: '[Scenario] After weeks of dry weather at +8 °C, light drizzle begins and faint white foam appears in tyre tracks. Why is this "first rain after a dry spell" far more slippery than all-day heavy rain?',
    o: [
      'Municipal crews spread anti-skid soap before rain',
      'Weeks of rubber dust, leaked oil, and grime trapped in asphalt pores mix with initial light drizzle into a slick greasy film until heavy rain washes it clean — treat it like ice and slow down',
      'Optical illusion — +8 °C wet tarmac equals dry grip',
      'FWD automatics gain extra grip in first rain',
    ],
    e: 'The first 15–30 minutes of light rain after prolonged drought ("sommarhalka") create treacherous oily slime on tarmac.',
  },
  q359: {
    p: 'Which three physical factors combine most strongly to trigger aquaplaning (Vattenplaning)?',
    o: [
      'Excessive speed, deep standing water (especially lorry ruts / Spårbildning), and worn shallow tyre tread or low tyre pressure',
      'Low speed (<30 km/h), new winter tyres, and low beams on',
      'Accelerating up a dry incline',
      'Carrying heavy passengers',
    ],
    e: 'To prevent aquaplaning: slow below ~70–80 km/h across flooded sections, steer slightly clear of deep flooded wheel ruts, and keep ≥3 mm summer tread with proper pressure.',
  },
  q360: {
    p: '[Scenario] Driving at 100 km/h on a motorway with deep water-filled lorry ruts and 3.5 mm summer tyres, you see glistening standing water ahead. What preventative action is best?',
    o: [
      'Speed up to 120 km/h to skim across quickly',
      'Lift off smoothly below ~70–80 km/h, shift slightly aside out of the deepest flooded ruts, and grip the steering wheel steadily',
      'Engage cruise control to hold 100 km/h steadily',
      'Pull onto the hard shoulder and slam the brakes',
    ],
    e: 'Reducing speed early, avoiding flooded wheel ruts (Spår), and turning off cruise control eliminate aquaplaning triggers before loss of control begins.',
  },
  q361: {
    p: 'What distinguishes UNDERSTEER (Understyrning) from OVERSTEER (Överstyrning)?',
    o: [
      'Understeer = rear slides outward; Oversteer = nose slides straight out',
      'Understeer (common in FWD) = front tyres lose lateral grip so the nose slides straight wide despite steering; Oversteer (rear grip loss, e.g., worn rear tyres) = rear end swings outward into a spin (Sladd)',
      'Both describe seized power-steering pumps',
      'AWD vehicles never experience either',
    ],
    e: 'Understanding understeer vs oversteer explains why better-tread tyres must ALWAYS be mounted on the rear axle — preventing uncontrollable rear-end oversteer spins.',
  },
  q362: {
    p: '[Scenario] Turning right on icy winter tarmac in an FWD automatic car a touch too fast, you turn the wheel right yet the car keeps sliding straight toward the kerb (understeer / Understyrning). What must you avoid, and what fixes it?',
    o: [
      'Crank the wheel full lock right and floor the accelerator',
      'Do NOT keep winding more lock or flooring throttle! Ease off throttle (or reduce brake pressure if locked) to slow down and slightly straighten the wheel so front tyres regain rolling bite before turning smoothly',
      'Yank the electronic parking brake to whip the rear around',
      'Shift into Reverse while sliding forward',
    ],
    e: 'When front tyres slide sideways (understeer), adding more steering angle just pushes them sideways harder; easing off and momentarily unwinding a bit of lock lets tyres roll and bite again.',
  },
  q363: {
    p: 'Road salt (Vägsalt) is widely spread in Sweden, yet around what temperature does ordinary sodium-chloride brine lose effectiveness and risk suddenly refreezing into slick ice?',
    o: [
      'Effective down to -40 °C without limit',
      'Below roughly **-6 °C to -10 °C**, salt stops melting effectively and brine can refreeze into glare ice; slushy salt mix (Snömodd) also cuts grip and coats lights/windscreens',
      'Triggers freezing at +5 °C',
      'Salted roads waive the winter-tyre requirement',
    ],
    e: 'In colder northern regions (below -10 °C), crews switch from salting to sanding/gritting because salt meltwater refreezes into treacherous black ice.',
  },
  q364: {
    p: '[Scenario] After an hour on a snowy motorway, you pause at a service station and notice thick dirty slush plastered over your modern LED headlight lenses. Why is cleaning them manually vital before night driving?',
    o: [
      'LED headlights run hot enough to melt slush off within seconds',
      'Modern LED headlights produce very little heat so slush freezes on, blocking 70–90% of beam output and scattering glare into oncoming eyes — wipe headlights, taillights, number plates, and radar sensors clean!',
      'Switching on the rear fog light replaces dirty headlights',
      'Driving faster blows wet slush cleanly off',
    ],
    e: 'Cold-beam LED headlights (standard on modern automatics/EVs) cannot melt packed winter slush; wipe lights and sensors clean during winter stops.',
  },
  q365: {
    p: 'If windscreen wiper blades are frozen solidly to the glass, what happens if you flip the wiper stalk on immediately?',
    o: [
      'Harmless — wipers snap themselves free effortlessly',
      'Risk tearing fragile rubber blades, blowing the wiper fuse/motor, or bending linkage arms — free frozen blades gently by hand and scrape glass clear first',
      'Locks the automatic transmission',
      'Drains an EV traction battery instantly',
    ],
    e: 'Always lift and free frozen wiper blades and clear ice off the windscreen before switching wipers on.',
  },
  q366: {
    p: '[Scenario] Heavy winter slush forms a thick central ridge (Snömodd / Moddsträng) between wheel tracks on a rural road, pulling at your steering. Is overtaking across that slush ridge advisable?',
    o: [
      'Floor the throttle to blast straight across the slush',
      'Highly dangerous! Crossing heavy slush ridges at speed creates sudden uneven wheel drag that violently wrenches the car sideways — avoid overtaking across thick slush, or slow down and cross at a shallow angle with firm hands',
      'Deeper slush gives extra grip',
      'Switch off ESC stability control before crossing',
    ],
    e: 'Slush ridges (Moddsträngar) between lanes cause countless winter rollovers when one front wheel hits dry tarmac while the other ploughs deep slush.',
  },
  q367: {
    p: 'At night on an unlit country road, a pedestrian walks on the right edge just as an oncoming car with low beams approaches, making the pedestrian completely vanish inside the glare zone right before you meet. What is this hazard called?',
    o: [
      'Night-vision enhancement effect',
      'The meeting-zone blind spot / dazzle black hole (Mötesolycka / Bländningszon) — spot and remember roadside pedestrians early from afar and slow down ready to stop before meeting!',
      'Temporary colour blindness',
      'Light-speed lag',
    ],
    e: 'Oncoming low beams constrict pupils right at the 50–100 m crossing point, hiding unlit pedestrians on your verge. Always scan far ahead before dipping beams and slow if you spotted anyone.',
  },
  q368: {
    p: 'How should you set dashboard backlighting and interior cabin lights for maximum night-vision clarity on dark unlit roads?',
    o: [
      'Turn dashboard and screen brightness up to 100% white daytime mode',
      'Dim dashboard lighting / switch screens to Night Mode (Nattläge) and keep interior dome/reading lights OFF — bright cabin light shrinks pupils and causes windscreen reflections',
      'Leave the front passenger reading light on',
      'Mount a full-brightness phone display directly above the steering wheel',
    ],
    e: 'A dark cabin lets your pupils dilate naturally so your eyes detect dim roadside pedestrians, wildlife, and unlit obstacles far sooner.',
  },
  q369: {
    p: '[Scenario] On a snowy morning you scrape every window and mirror clear, leaving a 10 cm thick slab of snow sitting on the roof. Braking briskly at the first junction, what happens?',
    o: [
      'Roof snow blows harmlessly off the rear',
      'The entire snow slab slides forward under braking inertia across the windscreen in one sheet — wipers cannot clear it, blinding you 100% instantly (or it flies off onto cars behind); ALWAYS clear roof snow before driving!',
      'Safe below 70 km/h',
      'Law requires clearing windscreens only, never roofs',
    ],
    e: 'Driving with unbrushed roof snow risks total windscreen blackout under braking or smashing trailing cars’ windscreens — enforceable as unsecured load / obstructed view.',
  },
  q370: {
    p: 'Which months of the year and times of day see the highest rates of elk (Älg) and roe deer (Rådjur) traffic collisions in Sweden?',
    o: [
      'July noon and January noon',
      'Months: **Autumn (Sep–Nov, rutting & hunting season)** and **Spring (May–Jun, young driven away)** plus winter salt-licking on ploughed roads; Times: **Dawn and Dusk**',
      'Saturday nights at 02:00 only',
      'Animals stay completely off snowy winter roads',
    ],
    e: 'Contrary to myth, snow actually attracts wildlife onto cleared salted roads for easier walking and salt licking. Stay extra alert May–Jun, Sep–Nov, and every dawn/dusk.',
  },
  q371: {
    p: '[Scenario] Driving along a forest highway fitted with high wildlife mesh fencing (Viltstängsel), what specific hazard lurks at the START, END, and junction/slip-road GAPS of the fence?',
    o: [
      'Where wildlife fencing exists, animals can never appear on the road',
      'Animals walk along fences and cross in concentrated numbers at fence starts, ends, and slip-road openings — and any animal that slips inside can become trapped on the carriageway',
      'Wildlife fences let you double the speed limit',
      'Wildlife appears only in city centres without fences',
    ],
    e: 'Watch carefully for the "Viltstängsel ends" zone — wildlife funnels right through fence openings onto the tarmac.',
  },
  q372: {
    p: 'Why are collisions with elk/moose (Älg, 400–600 kg) especially lethal to front-seat car occupants compared with smaller animals?',
    o: [
      'Elk are hare-sized and only scrape the front splitter',
      'Because elk have very long legs, the car bumper sweeps their legs out and the massive heavy torso crashes straight through the windscreen and A-pillars at occupant head height!',
      'Elk automatically avoid all headlights',
      'Six airbags completely prevent injury in elk collisions',
    ],
    e: 'An elk’s centre of gravity aligns squarely with passenger-car windscreens — driving Sweden’s famous "elk test" and reinforced A-pillar roof safety standards.',
  },
  q373: {
    p: '[Scenario] At night on a woodland road, two green/yellow glowing pinpoints reflect back far ahead from the forest edge — animal eyes! With ample distance, what helps prevent the animal freezing in your lane?',
    o: [
      'Hold 90 km/h and keep continuous dazzling high beams locked on its eyes',
      'Slow down markedly at once, cover the brake, and if distant enough give a brief dip/flash and short horn blast (continuous high beam mesmerises/freezes deer) while watching for companions behind',
      'Accelerate closely right past the eyes',
      'Stop dead in a blind bend and turn off every light',
    ],
    e: 'Continuous bright beams can freeze deer mid-road. Immediate speed reduction, braking readiness, brief horn/light change, and watching for herd mates save lives.',
  },
  q374: {
    p: 'After calling 112 for a reportable wildlife collision (Viltolycka), why must you tie a white/orange marker strip (Viltolycksremsa) or visible bag on the roadside at the exact impact spot?',
    o: [
      'To prove the collision to your insurer',
      'So specialist tracking hunters (Eftersöksjägare) and dogs can pinpoint the impact spot and blood trail into the woods to end the injured animal’s suffering even if it ran away seemingly unhurt',
      'So passers-by can take the carcass home',
      'Only needed if the animal died on the road',
    ],
    e: 'Keep a Viltolycksremsa marker strip in the glovebox (free at many petrol stations/Bilprovningen) or tie any bright cloth/plastic bag on the fence/branch facing your travel direction alongside GPS coordinates.',
  },
  q375: {
    p: '[Scenario] At dusk on a 90 km/h rural road, two red taillights shine ahead in your lane before you suddenly spot the orange-and-red truncated triangle (LGF-skylt) of a 30 km/h A-traktor/tractor. Why are LGF vehicles major rear-end crash hazards?',
    o: [
      'LGF plates interfere with car braking',
      'In dim light, two red taillights give poor closing-speed cues — closing on a 30 km/h vehicle at 90 km/h eats ~17 metres EVERY second, leaving almost no margin if spotted late!',
      'LGF vehicles may reverse unexpectedly in traffic',
      'Law requires tractors to turn off taillights at 30 km/h',
    ],
    e: 'Youth-driven A-traktors look just like ordinary Volvos or BMWs from behind except for the LGF triangle, yet travel at max 30 km/h — read LGF reflectors early and brake promptly.',
  },
  q376: {
    p: 'In a modern automatic car equipped with Lane Keeping Aid and Blind Spot Information System (BLIS), if the mirror’s amber blind-spot light is OFF, may you skip turning your head to check your blind spot before changing lanes?',
    o: [
      'Yes — radar blind-spot sensors are 100% foolproof',
      'NEVER skip the head-turn blind-spot check (Döda vinkeln-blick)! Radars can miss or delay detecting fast motorcycles, cyclists, or acute-angle cars, and driving examiners fail skipped shoulder checks',
      'Shoulder checks are unnecessary above 70 km/h',
      'Law prohibits turning your head in BLIS-equipped cars',
    ],
    e: 'Driver assistance systems are helpful backups, never replacements for direct human mirror + shoulder-check observation.',
  },
  q377: {
    p: '[Scenario] Driving at 40 km/h with two unbuckled adults in the back seat, how does an unbelted rear passenger endanger front-seat occupants during an emergency stop or frontal crash?',
    o: [
      'Rear seats are too far away to affect the front',
      'Unbelted rear adults rocket forward with multi-tonne crash force, crushing belted front occupants against the steering wheel and airbags! Plus drivers carry direct legal responsibility for under-15s’ belts',
      'Rear seatbelts are only required above 90 km/h',
      'Side curtain airbags replace rear seatbelts',
    ],
    e: 'An unbelted rear occupant becomes a lethal projectile slamming front seatbacks forward. Every seat in use must be buckled before moving off; drivers are fined if passengers under 15 are unbuckled.',
  },
  q378: {
    p: 'How should a pregnant driver or pregnant passenger wear a three-point seatbelt to protect both mother and unborn child?',
    o: [
      'Pregnant women are exempt from wearing seatbelts',
      'Always wear a 3-point belt properly: diagonal strap between the breasts across the collarbone, and lap strap positioned LOW and snug across the pelvic/hip bones BELOW the bump (never across the abdomen)',
      'Route the lap belt high above the belly under the ribs',
      'Use only the shoulder strap and sit on the lap strap',
    ],
    e: 'Unbelted pregnant occupants suffer drastically higher injury and miscarriage rates in crashes. Low pelvic placement of the lap belt under the baby bump keeps crash loads safely on hip bones.',
  },
  q379: {
    p: 'Why must you drop speed and cover the brake when passing lines of parked cars on quiet residential streets near schools or playgrounds?',
    o: [
      'Parked cars may suddenly open doors into your path, or small children (90–120 cm tall, completely hidden below car roofs) and pets may dart unexpectedly out from gaps between parked cars',
      'Parked cars aerodynamically slow your car down',
      'Merely to inspect parked car models',
      'Swedish law caps all streets with parked cars at 10 km/h',
    ],
    e: 'Parked cars create solid visual walls hiding small children; slow speed, wide lateral clearance from doors, and brake readiness (Handlingsberedskap) prevent tragic dart-out crashes.',
  },
  q380: {
    p: '[Scenario] Creeping at 15 km/h through a residential courtyard or car park in a near-silent pure electric car, two people stand ahead chatting with their backs turned to you. What must you keep in mind?',
    o: [
      'Glide silently 30 cm behind them to pass quietly',
      'EVs are extremely quiet at low speed (even with AVAS hum, wind/rain masks it), so pedestrians often have NO idea a car is behind and may step sideways without looking — stay well back, slow down, or wait/give a gentle cue',
      'Blast the horn continuously for 5 seconds',
      'Switch off DRLs to slip past unnoticed',
    ],
    e: 'Silent EVs (common under Villkor 78) demand extra caution around pedestrians, cyclists, and visually impaired people who rely heavily on hearing approaching engines.',
  },
  q381: {
    p: 'When an elderly pedestrian walks slowly across a zebra crossing and the pedestrian light turns red (or your car light turns green) before they finish the last two steps, what must you do?',
    o: [
      'Your green light means honk and edge closely across in front of them',
      'Wait patiently where you are without honking or crowding until the pedestrian safely steps onto the kerb — law guarantees pedestrians who already entered a crossing the right to finish crossing safely',
      'Squeeze past 50 cm behind their heels',
      'Shift into Reverse and back out of the junction',
    ],
    e: 'Never intimidate or startle elderly road users who move more slowly or have reduced hearing/vision — always allow anyone already on the crossing to finish cleanly.',
  },
  q382: {
    p: '[Scenario] Traffic grinds to a halt inside a road tunnel due to a collision and fire 150 m ahead, filling the bore with thick smoke as evacuation alarms sound. What should you and your passengers do?',
    o: [
      'Wind up windows, lock doors, and wait inside with A/C on for firefighters',
      'Shut off the engine at once, leave doors UNLOCKED with the key inside (so crews can move cars), evacuate ALL occupants immediately away from smoke following illuminated green emergency exits (Nödutgång), and NEVER U-turn into the tunnel',
      'Make a U-turn blindly in thick smoke to drive out the wrong way',
      'Stand beside your car filming the fire',
    ],
    e: 'Tunnel fire survival: toxic smoke kills in minutes. Key left inside unlocked car, evacuate on foot immediately via green lit Nödutgång doors, trigger tunnel alarm / call 112.',
  },
  q383: {
    p: 'At a serious crash outside town with an unconscious, severely injured casualty, which emergency number do you call in Sweden, and what core information comes first?',
    o: [
      'Call 1177 and give your insurance policy number first',
      'Call **112**! Report immediately: ① exact location (road number, nearest town/km marker, or GPS); ② what happened, number of casualties, and consciousness/breathing status; ③ any fire or dangerous goods — never hang up first',
      'Call 114 14 police non-emergency line',
      'Phone family before contacting emergency services',
    ],
    e: 'Swedish numbers: **112** = acute life-threatening emergencies, fire, serious crashes, wildlife hits; **114 14** = police non-emergency; **1177** = healthcare advice; **113 13** = national crisis information.',
  },
  q384: {
    p: 'Finding a crash victim who is unresponsive and NOT breathing (with no immediate fire danger), what should an untrained or basic first-aider do?',
    o: [
      'Slap their cheeks briskly and wait 20 minutes for the ambulance',
      'Call 112 on speakerphone immediately for live dispatcher coaching; lay the victim flat on a firm surface and start chest compressions (~2/sec, 5–6 cm deep, with rescue breaths if trained/willing or continuous compressions) until paramedics take over',
      'Sit the casualty upright and offer water',
      'Forcefully yank off a motorcyclist’s helmet immediately regardless of breathing',
    ],
    e: 'Every minute without CPR slashes survival. Dial 112 on speakerphone immediately — SOS Alarm operators talk you smoothly through chest compressions (30:2 or hands-only continuous compressions).',
  },
  q385: {
    p: '[Scenario] On a snow-covered winding 80 km/h country road, a fallen tree forces you to stop right past a blind bend while traffic approaches behind. Where must you place your warning triangle (Varningstriangel)?',
    o: [
      '2 metres directly behind your rear bumper',
      'Well behind your car (~50–100 m outside towns, and critically BEFORE the blind bend or hill crest!) so fast oncoming traffic sees the triangle before rounding the blind spot — wearing a high-vis vest while placing it',
      'Balanced on top of your car roof',
      'Hazard lights alone suffice; carrying a warning triangle is optional',
    ],
    e: 'Warning triangles are legally mandatory equipment in every car. Place them far enough back — and crucially ahead of any blind curve or crest — so trailing drivers have time to slow safely.',
  },
  q386: {
    p: '[Scenario] On a crisp autumn morning, your dashboard air thermometer reads +3 °C and the snow-flake symbol lights up as you approach shaded woodland and a river bridge. Why is black ice still very possible at +3 °C?',
    o: [
      'Dashboard sensors are inaccurate; +3 °C can never freeze',
      'Car sensors measure AIR temperature ~1–2 m off the ground, whereas tarmac and exposed bridge decks radiate heat rapidly and often sit 3–5 °C colder — below 0 °C forming invisible frost/black ice!',
      'Bridges never freeze once sunrise begins',
      'Black ice only forms below -5 °C',
    ],
    e: 'Air temperature +3 °C to +4 °C frequently means sub-zero tarmac temperatures on bridges, overpasses, and shaded woodland dips.',
  },
  q387: {
    p: '[Scenario] Driving in a heavy blizzard on an unlined country road lined with orange-red snow poles (Snökäppar), what vital safety cues do these poles give drivers?',
    o: [
      'Purely roadside winter decoration',
      'They mark the outer firm carriageway boundary keeping your wheels out of snow-hidden roadside ditches (Dike), AND their standard spacing (~50–100 m) helps judge visibility and following gaps',
      'Overtaking is prohibited between orange snow poles',
      'Orange poles mark dedicated winter cycle tracks',
    ],
    e: 'Deep snow blends carriageway and ditch into one flat white sheet — stay comfortably inside the orange Snökäppar line to avoid sliding off into hidden ditches.',
  },
  q388: {
    p: 'Even with brand-new premium winter tyres and ABS braking at 50 km/h, how does emergency stopping on packed snow/ice compare with dry summer asphalt?',
    o: [
      'Premium winter tyres match dry summer braking distances',
      'Stopping distance on packed snow or ice remains several times longer (e.g., ~35–70+ m vs ~12 m dry braking at 50 km/h) — winter tyres outperform summer tyres dramatically, yet never deliver summer grip',
      'Stops even shorter on packed snow',
      'EV regenerative braking equals summer grip on ice',
    ],
    e: 'Never fall for equipment overconfidence: top-grade winter tyres + AWD + ABS still obey ice physics and require sharply reduced speeds.',
  },
  q389: {
    p: '[Scenario] On a -5 °C winter afternoon, lorry spray coats your windscreen with muddy slush. Why is it critical to verify you filled winter screenwash (Spolarvätska) rather than leftover summer water?',
    o: [
      'Plain summer water freezes INSTANTLY upon hitting the -5 °C windscreen when wiped, turning into an opaque sheet of ice and blinding you in 1 second! Use winter-rated antifreeze washer fluid (-18 to -30 °C+)',
      'Plain water removes grease better than winter fluid',
      'Cabin heating prevents plain water freezing outside',
      'Windscreen washers are illegal to use in winter',
    ],
    e: 'Spray-flash icing from summer water on freezing glass causes instant total blindness at motorway speeds. Top up sub-zero washer fluid before autumn frosts hit.',
  },
  q390: {
    p: 'What is "black ice" (Svart halka / Blixthalka), and why is it Sweden’s sneakiest winter hazard?',
    o: [
      'Black anti-skid sand spread on roads',
      'A razor-thin, crystal-clear layer of ice frozen over dark tarmac: drivers look straight through to the black road beneath, mistaking it for merely damp or dry tarmac until braking or steering suddenly fails',
      'Unlit night roads without streetlights',
      'Skidding specific to black-painted cars',
    ],
    e: 'Watch for eerie tyre silence, vanishing water spray behind cars ahead, bridges, and near-zero temperatures as early clues of black ice.',
  },
  q391: {
    p: '[Scenario] Driving at 80 km/h in freezing sleet at -1 °C, the loud wet tyre-splash hiss suddenly drops into eerie silence and spray vanishes behind the car ahead while steering feels lighter. What has just happened?',
    o: [
      'The road dried out with better grip — accelerate to 90 km/h',
      'Wet tarmac has just flash-frozen into smooth glare ice (Blixthalka)! Disappearing water hiss and spray are classic cues of sudden icing — ease smoothly off throttle without harsh braking or jerking the wheel',
      'Your automatic car activated silent eco mode',
      'Tyre pressures automatically rose',
    ],
    e: 'Veteran winter-driver cue: wet roads hiss and throw spray; ice goes eerily silent. Lift off gently and keep steering dead smooth.',
  },
  q392: {
    p: 'On an unlit country road at night under low beams (Halvljus, e.g., when meeting oncoming cars), how safe is maintaining 90 km/h?',
    o: [
      '90 km/h on low beam lets you stop safely before any dark shadow',
      'Very unsafe — low beams reach only ~40–60 m whereas total stopping distance at 90 km/h exceeds ~70 m, meaning you are overdriving your headlights; lower speed (e.g., ~70 km/h) when meeting cars or on dark narrow roads',
      'Hugging the centre line lets you see both edges clearly',
      'Drive by dashboard light with headlights off',
    ],
    e: 'Core night-driving rule: "Never drive faster than your headlights reach" (Kör inte fortare än ljuset räcker).',
  },
  q393: {
    p: '[Scenario] In thick morning fog on an 80 km/h two-way road, slowing down to 50 km/h enables you to stop safely before an unlit slow tractor looms up. What golden rule defines safe speed in fog?',
    o: [
      'Match the speed of red taillights ahead of you',
      'Always keep your total stopping distance (Stoppsträcka) SHORTER than the clear road distance you can actually see ahead (Siktlängd)! If visibility is 30 m, drive slow enough to stop within 30 m',
      'Turning on front and rear fog lights lets you keep 80 km/h',
      'Lean out the driver window to follow edge lines at 80 km/h',
    ],
    e: 'In fog, blizzards, or blind bends, your maximum safe speed is strictly whatever permits a full stop within your actual visible sight distance.',
  },
  q394: {
    p: 'At night, why is spotting a SINGLE red taillight ahead on an unlit road far trickier and riskier than seeing two red taillights?',
    o: [
      'A single red light always marks a roadside fuel station',
      'It could be a wide car or trailer with one blown bulb (easily mistaken for a narrow motorcycle when moving closer to pass!), a sideways turning trailer, or a cyclist — slow down and give wide clearance until sure',
      'A single red light always means reversing',
      'Pure EVs run only one taillight at night',
    ],
    e: 'Mistaking a car with a blown left taillight for a slim motorcycle leads to catastrophic side-swipes when overtaking tightly — check width carefully first.',
  },
  q395: {
    p: '[Scenario] In torrential evening rain, a large lorry overtaking or meeting you is about to throw a dense blinding cloud of spray across your windscreen for 1–2 seconds. How should you prepare just before impact?',
    o: [
      'Wait until spray hits, then panic-brake hard mid-lane',
      'Switch wipers up a speed notch IN ADVANCE, grip the steering wheel firmly against wind blast, maintain steady throttle and lane line through the brief whiteout without sudden braking or swerving',
      'Turn wipers off to save battery',
      'Flash high beams through the spray to see the lorry driver',
    ],
    e: 'Anticipating lorry spray by speeding up wipers beforehand and holding steady steering avoids panic braking and lane drift.',
  },
  q396: {
    p: 'At night and at long range, how do exterior light colours tell you whether a vehicle is approaching vs moving away or facing away?',
    o: [
      'Approaching you = red lights; moving away = white lights',
      'Normally **WHITE lights facing you = approaching/oncoming**; **RED lights facing you = travelling away or stopped facing away** — hence never park facing oncoming traffic with headlights on along a left kerb at night!',
      'All cars shine red front and back at night',
      'Only engine sound reveals direction',
    ],
    e: 'Parking illegally facing oncoming traffic on the left with headlights lit tricks approaching drivers into aiming right of your headlights — straight into the ditch!',
  },
  q397: {
    p: '[Scenario] Driving solo on a 90 km/h highway facing a long oncoming queue, the 4th oncoming car suddenly pulls out to overtake directly in your lane! What is your safest emergency response?',
    o: [
      'Hold 90 km/h dead centre to force them back',
      'Brake/ease off immediately and prepare to edge safely onto your RIGHT shoulder (checking it is clear of cyclists/walkers) to give room — NEVER swerve left into their original lane!',
      'Swerve left into the oncoming lane to dodge',
      'Turn off headlights to avoid dazzling them',
    ],
    e: 'Never swerve left into the oncoming lane when facing a head-on overtaker: at the last instant their instinct is to dive back to their own side right into your path. Brake hard and hug/use your right shoulder safely.',
  },
  q398: {
    p: 'If your right wheels accidentally drop off the tarmac edge onto a soft gravel shoulder 5–10 cm lower than the asphalt lip, how should you recover safely?',
    o: [
      'Jerk the wheel half a turn left immediately before slowing down',
      'Do NOT slam brakes or yank left violently against the asphalt step (risks catapulting across into oncoming traffic or rolling) — hold steady straight, ease off throttle gently below ~30 km/h, check mirrors, and glide smoothly back at a gentle angle',
      'Shift immediately into P',
      'Steer further right into the forest',
    ],
    e: 'Scrubbing a tyre sidewall hard against an asphalt drop-off at 80 km/h stores tension and flings the car sideways across the road the instant it climbs back up. Slow down straight first, then ease back gently.',
  },
  q399: {
    p: 'During high-wind warnings on exposed bridges or while towing a caravan / carrying a roof box (Takbox), WHEN do dangerous crosswind gusts (Sidvind) strike most abruptly?',
    o: [
      'While stopped at red traffic lights',
      'The instant you emerge from wind-sheltering woodland onto an open bridge/viaduct OR clear the wind shadow of a large lorry — hold wheel firmly and reduce speed proactively',
      'Only when reversing at 20 km/h',
      'High roof boxes are unaffected by crosswinds',
    ],
    e: 'Sudden wind-shear transitions off bridges, forest clearings, and heavy trucks shove tall or roof-loaded cars laterally — lower speed shrinks steering deflection.',
  },
  q400: {
    p: '[Scenario] Rounding a bend in northern Sweden on a gravel-sanded winter road, a herd of reindeer (Renar) walks calmly along the carriageway 100 m ahead. How should you react?',
    o: [
      'Honk steadily and accelerate through the middle of the herd',
      'Slow right down or stop cleanly well back until the reindeer clear the road — herds stay on roads for easier walking/salt and dart back unpredictably; never honk or crowd them',
      'Flash high beams to scatter them',
      'Drive through at 80 km/h since wildlife insurance covers damage',
    ],
    e: 'Reindeer herds frequently travel along sanded/salted northern highways (like E45/E10) and spook easily. Wait calmly; note that reindeer collisions also require calling 112 so Sami herders are notified.',
  },
  q401: {
    p: 'Which road locations almost always ice over FIRST in autumn/winter and thaw LAST?',
    o: [
      'Sunny commercial city-centre boulevards',
      'Shaded woodland bends, bridges/viaducts over water, shaded tunnel portals, and low riverside or lakeside dips',
      'Heavily trafficked urban roundabouts',
      'Exposed sunny rocky hilltops at noon',
    ],
    e: 'Four classic Swedish winter black-ice hotspots: bridges, shaded forest curves, lakeside dips, and tunnel mouths.',
  },
  q402: {
    p: '[Scenario] At -10 °C on a 100 km/h motorway at night, distant red brake lights flash ahead; touching your brake pedal reveals eerily light steering and poor bite on unexpected sheet ice. What sequence is safest?',
    o: [
      'Stamp brake to floor and lock wheel rigid',
      'Apply firm controlled braking (let ABS preserve steering toward an open gap if needed) AND immediately tap on hazard warning lights to alert fast traffic closing behind you!',
      'Shift into N Neutral and coast',
      'Turn off headlights to avoid distraction',
    ],
    e: 'Alerting following traffic with hazard lights (Varningsblinkers) upon hitting sudden motorway congestion/ice prevents devastating high-speed pile-ups from behind.',
  },
  q403: {
    p: 'How should a driver brake in an emergency on slick winter roads with modern ABS vs antique non-ABS cars?',
    o: [
      'In ALL modern ABS-equipped cars, NEVER lift/pump the pedal — keep full continuous pressure so ABS modulates grip automatically; manual cadence braking applies only to rare antique non-ABS cars locking wheels',
      'Modern ABS cars still require rapid manual foot pumping like the 1980s',
      'Releasing the brake pedal gives maximum stopping power',
      'ABS cars require no foot pedal input',
    ],
    e: 'Manual pumping on a modern Category B automatic car interrupts ABS modulation and noticeably stretches stopping distance — press hard and hold steady!',
  },
  q404: {
    p: 'Why does Trafikverket emphasise that All-Wheel Drive (Fyrhjulsdrift / AWD) can lull winter drivers into a dangerous illusion?',
    o: [
      'AWD cars only have brakes on two wheels',
      'ALL modern passenger cars already brake on all four wheels! AWD improves acceleration and hill-climbing traction on snow, yet does NOT shorten icy braking distance by 1 cm (and added weight can even lengthen stops)',
      'AWD halves icy braking distance vs FWD',
      'AWD exempts cars from winter tyres between 1 Dec and 31 Mar',
    ],
    e: '"AWD accelerates great, stops the same." Confident snow starts in an AWD automatic SUV often tempt drivers into speeds far too fast for corners and braking on ice.',
  },
  q405: {
    p: '[Scenario] Ahead on a rural road rides a road cyclist while an oncoming car approaches abreast — the road is too narrow to leave 1.5 m side clearance past the cyclist and still pass the oncoming car safely. What must you do?',
    o: [
      'Thread through the 20 cm gap between cyclist and oncoming car at speed',
      'Slow down and wait calmly behind the cyclist at a safe distance until the oncoming car passes, then swing out cleanly with ≥1.5 m lateral clearance to overtake the cyclist',
      'Honk at the cyclist to drop into the roadside ditch',
      'Undertake the cyclist via the muddy right verge',
    ],
    e: 'Never "thread the needle" alongside a cyclist and an oncoming car; waiting 3 seconds behind the rider avoids fatal side-swipes.',
  },
  q406: {
    p: 'Why do you need substantially longer clear straight visibility when overtaking a long lorry at night on unlit roads compared with daytime?',
    o: [
      'Darkness severely weakens human judgement of oncoming vehicle distance and speed (plus unlit/single-bulb hazards), while passing a long lorry takes greater distance and time',
      'At night you may overtake blindly whenever a truck appears',
      'Headlights halve required overtaking distance',
      'Overtaking lorries at night is banned by law',
    ],
    e: 'Evaluating closing speeds of approaching headlights in total darkness is notoriously deceptive — leave extra generous clear road before committing at night.',
  },
  q407: {
    p: '[Scenario] Stuck behind a 40 km/h tractor approaching a tight, hedge-lined blind left bend, is it safe to creep half a car-width across the centre line just to "peek" ahead for oncoming cars?',
    o: [
      'Yes — peeking out then tucking back if busy is harmless',
      'Extremely dangerous! That blind second when your nose pokes across the centre line could meet an 80 km/h oncoming car hugging the middle head-on — wait until exiting onto a clear straight',
      'Safe as long as your left indicator is flashing',
      'Use automatic kickdown while peeking to pass in one go',
    ],
    e: 'Never probe across the centre line into a blind left bend. Stay properly right and wait for the straight.',
  },
  q408: {
    p: 'Why is keeping loose water bottles, metal travel mugs, or heavy umbrellas on the parcel shelf, dashboard, or driver floor dangerous?',
    o: [
      'Small items are too light to cause injury',
      'In a 50–70 km/h crash, a phone or 500 ml water bottle strikes like a 15–25 kg missile — AND loose bottles or sliding mats on the driver floor can roll right under and jam the brake pedal!',
      'Only items on the driver floor are hazardous; parcel-shelf items are safe',
      'Airbags catch flying mugs mid-air',
    ],
    e: 'Always stow small hard objects in gloveboxes, lidded consoles, or door bins, and anchor floor mats properly.',
  },
  q409: {
    p: '[Scenario] Rounding a bend, an unsecured water bottle falls from the door pocket right underneath your BRAKE pedal 150 m before a traffic light! What is the safest response?',
    o: [
      'Keep steering with one hand while ducking your head under the wheel to grab the bottle',
      'NEVER bend down into the footwell while driving! Keep eyes forward, ease off throttle, use light controlled braking / cautious handbrake assist if needed with hazards on, pull safely to the kerb, select P, THEN pick it up',
      'Stomp hard with your left foot to crush the bottle flat',
      'Accelerate to 80 km/h first before reaching down',
    ],
    e: 'Reaching down toward the pedals while moving instantly pulls your steering wheel off the road. Maintain forward vision, pull over safely, select P, then clear the pedal.',
  },
  q410: {
    p: 'On an urban street without lights, a loose dog darts onto the road or a football bounces out across the tarmac from behind a hedge. What immediate hazard must you anticipate?',
    o: [
      'It is just an empty ball — drive over or swerve around it at speed',
      '"Rolling ball = small child likely sprinting straight out behind it!" Brake sharply immediately, scan behind parked cars and hedges on that side, and prepare to stop completely',
      'Two short horn beeps will halt any child',
      'Signal left and accelerate past the ball quickly',
    ],
    e: 'A ball bouncing into the street is the textbook cue of a child running out completely oblivious to cars — brake hard at once and expect a sudden dart-out.',
  },
};
