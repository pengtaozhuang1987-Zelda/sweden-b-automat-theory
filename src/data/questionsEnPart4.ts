import { QuestionEnEntry } from '../types';

export const QUESTIONS_EN_PART_4: Record<string, QuestionEnEntry> = {
  q621: {
    p: '[Scenario] You are driving straight along an unmarked, unsignalised residential street and plan to turn left at the intersection ahead. An oncoming car is approaching straight ahead, and a cyclist is riding along the right-hand side of the roadway from the side street to your right. According to priority rules, should you yield and go last?',
    o: [
      'You turn left first because you are already in the middle of the intersection',
      'Yes, you must yield to the cyclist coming from your right (right-hand rule / Högerregeln) and to the oncoming straight-ahead car (turning rule / Svängningsregeln) before safely completing your left turn',
      'You only need to yield to the oncoming car, not the cyclist from the right',
      'Cyclists must always yield to turning cars',
    ],
    e: 'The right-hand rule applies equally to all vehicles (including bicycles), and turning left also triggers the turning rule (Svängningsregeln), requiring you to yield to oncoming traffic.',
  },
  q622: {
    p: 'At a T-junction with no give-way signs, stop signs, or traffic lights, road A continues straight ahead as an asphalt street while road B meets it perpendicularly from the right. Who has priority?',
    o: [
      'Through traffic on road A always has priority',
      'Traffic coming from the right on road B has priority under the right-hand rule (Högerregeln)',
      'Whichever road is wider automatically becomes a priority road',
      'Whoever flashes their high beams first decides',
    ],
    e: 'At a T-junction without a Huvudled priority sign or give-way sign, the right-hand rule still applies; drivers going straight must not assume a straight road automatically has priority.',
  },
  q623: {
    p: '[Scenario] You drive your automatic car out of a self-service car wash across a pavement to turn left onto a municipal street. There is no traffic from the right, but a bus is approaching along the street from your left. Who must yield?',
    o: [
      'The bus is on your left, so under the right-hand rule the bus must yield to you',
      'You must stop and yield! Exiting a car wash, petrol station, car park, or private property across a pavement falls under the exit rule (Utfartsregeln), requiring you to yield to all road traffic and pedestrians from both directions',
      'You only need to yield to pedestrians, not to the bus coming from the left',
      'You only need to yield to the bus if the street has a yellow priority-road diamond sign',
    ],
    e: 'The exit rule (Utfartsregeln) overrides the right-hand rule, so you must yield even to traffic approaching from your left on the main street.',
  },
  q624: {
    p: '[Scenario] Inside a two-lane roundabout, you are driving straight in the right-hand outer lane (intending to take the second exit). Suddenly a car ahead of you in the inner lane signals right and begins cutting straight across your path to take the first exit. Even though you are staying in the outer lane, what is the safest reaction to prevent a crash?',
    o: [
      'Accelerate alongside its door to block it from exiting',
      'Although the lane-changing inner vehicle has the legal duty to yield, immediately ease off the accelerator, cover the brake, and stay alert to avoid a collision if they fail to check their right blind spot',
      'Swerve left into the inner lane yourself',
      'Brake hard to a stop and reverse in the outer lane of the roundabout',
    ],
    e: 'Preventing roundabout cut-off collisions requires knowing both the rule (the lane-changer must yield) and anticipating that another driver may fail to check their right blind spot.',
  },
  q625: {
    p: 'Which statement accurately describes the legal requirement for using indicators (Blinkers) when entering and exiting a roundabout?',
    o: [
      'You are legally required to signal right both when entering and when exiting',
      'Signalling on entry is not legally required (though some instructors recommend signalling left when taking a left exit, or when changing lanes inside); however, when exiting a roundabout at any exit, signalling right is legally mandatory',
      'You must signal left when entering, and no signal is needed when exiting',
      'If no other vehicles are nearby, you do not need to signal when exiting',
    ],
    e: 'Signalling right when exiting a roundabout (Blinka höger vid utfart) is a strict Transportstyrelsen and Trafikverket rule — even when going straight ahead to the opposite exit.',
  },
  q626: {
    p: '[Scenario] You enter a single-lane roundabout intending to leave at the third exit (turning left). Because central shrubbery blocks your view, you miss the safe timing to confirm and take your exit. What is the best course of action?',
    o: [
      'Stop inside the roundabout and slowly reverse 10 metres',
      'Simply drive another full 360° loop around the roundabout, clearly check signs and blind spots, and safely signal right to exit on the next pass',
      'Drive straight over the central island landscaping',
      'Turn on hazard lights and back out through the entrance',
    ],
    e: 'If you miss your exit or lane change in a roundabout, driving another full loop is completely safe and incurs zero penalty on the driving test — never brake abruptly or reverse inside a roundabout.',
  },
  q627: {
    p: 'At an intersection where a directing police officer, working traffic lights, and a STOP sign are all present, what is the correct legal hierarchy from highest to lowest authority?',
    o: [
      'STOP sign > Traffic lights > Police hand signals',
      'Traffic lights > Police hand signals > STOP sign',
      'Police signals > Traffic lights > Road signs and markings > General rules (such as the right-hand rule)',
      'The right-hand rule always overrides traffic lights',
    ],
    e: 'Remember the hierarchy in Trafikförordningen Chapter 2 Section 3: Police officer > Traffic signals > Road signs/markings > General traffic rules.',
  },
  q628: {
    p: '[Scenario] In heavy rain, you drive your automatic car to a STOP-controlled junction. The white car ahead of you stops completely at the stop line and drives off. You roll forward half a car length up to the stop line. No other vehicles are visible within 100 metres on either side. What must you do?',
    o: [
      'Follow the car ahead slowly at 10 km/h through the junction',
      'Independently bring your wheels to a full 0 km/h standstill at the stop line, check both ways for safety, and only then move off',
      'Because both sides are completely clear, accelerate straight out',
      'Slowing down once 20 metres before the stop line satisfies the STOP requirement',
    ],
    e: 'Every vehicle must individually come to a complete standstill (Stanna helt) at a STOP line; rolling through behind the car ahead (Rullstopp) is an automatic violation.',
  },
  q629: {
    p: 'What is the speed-limit distinction in Sweden regarding yielding to a bus pulling out from a bus stop?',
    o: [
      'At all speed limits (including 90 km/h roads), you must stop and let the bus pull out',
      'On roads with a speed limit of 50 km/h or lower, other drivers must yield when a bus signals left to pull out from a bus stop; at 60 km/h or higher, the bus driver must wait for a safe gap',
      'You only need to yield to buses leaving a stop on 30 km/h roads',
      'You only yield if the bus turns on its hazard warning lights',
    ],
    e: 'Remember the 50 km/h threshold: at 50 km/h or below you must yield to a bus leaving its stop; at 60 km/h and above the bus must find its own safe gap to merge.',
  },
  q630: {
    p: '[Scenario] You are driving at 80 km/h on a two-way single-carriageway road when an ambulance approaches rapidly from behind with blue lights and sirens. You are just entering a 40-metre narrow bridge with solid centre lines and no oncoming traffic. What is the safest and most effective way to give way?',
    o: [
      'Brake hard to a dead stop right in the middle of the narrow bridge lane',
      'Do not stop on the narrow bridge and block the ambulance! Maintain a steady, safe speed to clear the 40-metre bridge quickly, then signal right and pull onto a safe wide roadside to let it pass',
      'Crash through the bridge barrier into the river to make room',
      'Accelerate to 130 km/h all the way to the next town',
    ],
    e: 'When yielding to blue-light emergency vehicles, never stop in bottlenecks like narrow bridges, single-lane tunnels, or blind bends. Clear the bottleneck smoothly first, then pull safely to the right.',
  },
  q631: {
    p: 'At an unsignalised intersection, if a tram (Spårvagn) is approaching even from your left, who has the right of way?',
    o: [
      'The car has priority under the right-hand rule',
      'The tram has priority — cars must yield to moving trams unless traffic signals, a police officer, or specific signs direct otherwise',
      'Whoever reaches the tracks first goes first',
      'Trams only have priority when full of passengers',
    ],
    e: 'Trams cannot swerve around obstacles and have very long braking distances; Swedish law requires cars to yield to trams unless directed otherwise by signals or police.',
  },
  q632: {
    p: '[Scenario] You approach a level crossing (Järnvägskorsning) marked with a double-cross sign (multiple tracks). One train has just passed, the barriers have started lifting slightly, but the red warning lights are still flashing and oncoming queued cars have not moved. What should you do?',
    o: [
      'Since the train has passed and the barriers are rising, accelerate across the tracks right away',
      'Do not move! As long as the red lights are flashing, the bell is ringing, or the barriers have not risen fully to rest, a second train could be approaching at high speed on the other track. Wait until the red lights turn completely off and barriers are fully raised, then look both ways before crossing',
      'Zigzag around the half-raised barrier',
      'Honk at oncoming cars to start moving',
    ],
    e: 'On multi-track crossings, a second train from the opposite direction frequently triggers the warning system again before the barriers finish rising. Never move while red lights are flashing.',
  },
  q633: {
    p: 'When two lanes travelling in the same direction merge into one (such as at a lane-drop bottleneck rather than an ordinary lane change) in slow-moving traffic, what merging method does Swedish law require?',
    o: [
      'All vehicles in the right lane must stop completely until the left lane empties',
      'Mutual cooperation and alternating merging one-by-one — the zip merge principle (Blixtlåsprincipen / Samspel)',
      'All vehicles in the left lane must stop until the right lane clears',
      'Whoever honks loudest goes in first',
    ],
    e: 'Where two lanes naturally converge into one, drivers must cooperate and merge alternately (Sammanvävning / Blixtlåsprincipen), giving each other safe space.',
  },
  q634: {
    p: '[Scenario] You are driving in town at 40 km/h towards an unsignalised pedestrian crossing. A delivery van is illegally parked on the right about 8 metres before the crossing, blocking your view of the right side of the pavement. What is the safest way to approach?',
    o: [
      'It is the van driver\'s fault for parking illegally, so keep 40 km/h straight through',
      'Slow down significantly well in advance, cover the brake pedal ready to stop instantly, treat the hidden zone in front of the van as if a pedestrian is about to step out, and proceed only once the entire crossing is visible',
      'Cross the solid line to swing wide at 50 km/h past the crossing',
      'Flash high beams once and drive straight across',
    ],
    e: 'Any vehicle obstructing a crossing creates a blind spot regardless of whether it is parked illegally. Reducing speed so you can stop within 1–2 metres is the crucial defensive action.',
  },
  q635: {
    p: 'Which rules apply once you drive past the sign into a "Walking Speed Zone" (Gångfartsområde)?',
    o: [
      'Maximum speed 30 km/h, and you may park anywhere along wide kerbs',
      'Drive no faster than walking pace (approx. 5–7 km/h), yield unconditionally to pedestrians, and park only in clearly marked parking bays',
      'Only battery electric vehicles may enter; petrol cars are banned',
      'The right-hand rule applies when exiting the zone',
    ],
    e: 'Four key rules of a Gångfartsområde: walking pace, absolute duty to yield to pedestrians, parking only in designated bays, and exiting triggers the exit rule (Utfartsregeln).',
  },
  q636: {
    p: 'On an unsigned road, after passing the "End of built-up area" sign (Slut på tättbebyggt område) with no new speed limit sign posted, what is the default base speed limit?',
    o: [
      '50 km/h',
      '70 km/h',
      '80 km/h',
      '90 km/h',
    ],
    e: 'Sweden has two base default speed limits (Bashastighet): 50 km/h inside built-up areas (Tättbebyggt område) and 70 km/h outside built-up areas (Utom tättbebyggt område).',
  },
  q637: {
    p: '[Scenario] On a motorway, you finish overtaking a lorry in the left lane and see another slow vehicle 150 metres ahead in the right lane. No fast cars are tailgating you, and the right-hand gap is a clear 150 metres with no obstruction. According to Swedish law, what should you do?',
    o: [
      'Stay in the left overtaking lane since there is another slow vehicle 150 metres ahead',
      'Once you safely pass the lorry (seeing both its headlights in your interior mirror), signal right and return to the right-hand driving lane — on roads above 70 km/h you must keep right when not actively overtaking',
      'Only move back right if the gap exceeds 1 kilometre',
      'Slow down in the left lane alongside the lorry',
    ],
    e: 'On roads with speed limits above 70 km/h, drivers must keep in the rightmost lane whenever not in the middle of a continuous, safe overtake (3 kap. 7 §).',
  },
  q638: {
    p: 'On an ordinary unmarked two-way street with no lane arrows painted on the surface, where should you position your car before making a left turn at an intersection?',
    o: [
      'As close to the far right kerb as possible for a wider turning view',
      'Near the centre line of the road (to the left side of your own lane without crossing into oncoming traffic), keeping your front wheels straight while waiting',
      'Move ahead into the oncoming lane to wait',
      'Stop directly on top of the pedestrian crossing to wait',
    ],
    e: 'On a two-way road, position close to the centre line (without crossing it) to let through/right-turning traffic pass on your right, and keep your front wheels straight while waiting. On a one-way street, keep to the far left edge.',
  },
  q639: {
    p: '[Scenario] During evening rush hour on a 50 km/h urban road, you have a green light and wait to turn left into a side street. An oncoming bus opposite you is also signalling left, blocking your view of its outer straight-ahead lane. The bus driver waves a hand for you to go. May you turn left immediately?',
    o: [
      'Yes — the bus driver waved, so it is guaranteed safe to accelerate through',
      'Never turn blind! The bus blocks your view of vehicles or motorcycles travelling straight in the lane beside it, and the bus driver cannot guarantee your path is clear. Edge forward slowly until you personally verify every oncoming lane is clear',
      'Honk twice and turn right in',
      'Turn halfway and stop across the oncoming straight lane to look',
    ],
    e: 'Never substitute someone else\'s hand wave for your own direct sightline check — fast oncoming cars or motorcycles are frequently hidden beside a waiting bus or lorry.',
  },
  q640: {
    p: 'Even where no "No U-turn" sign is posted, in which of the following situations is making a U-turn (U-sväng) strictly prohibited?',
    o: [
      'On a straight, wide rural junction with clear visibility and no traffic',
      'On motorways, expressways (Motortrafikled), one-way streets, blind bends/hilltops, and busy junctions where turning around creates danger or obstruction',
      'Only Monday to Friday 08:00–17:00',
      'U-turns are allowed everywhere as long as an automatic car has a reversing camera',
    ],
    e: 'U-turns are always forbidden on motorways (Motorväg), expressways (Motortrafikled), one-way streets (Enkelriktad), and anywhere visibility is obscured or other road users are endangered.',
  },
  q641: {
    p: 'When entering a motorway via an acceleration lane (Accelerationsfält) to merge with mainline traffic, who bears the statutory duty of cooperation?',
    o: [
      'Only the merging driver must yield; mainline drivers may deliberately accelerate to close the gap',
      'Both the merging driver and drivers in the right mainline lane share a mutual duty of cooperation (Samspel): the merging driver should accelerate smoothly to mainline speed to fit into a gap, while mainline drivers should ease space or change lanes safely if appropriate',
      'Mainline traffic must always stop completely on the motorway to let merging cars enter',
      'If the acceleration lane ends, the merging driver may continue driving 2 km along the hard shoulder',
    ],
    e: 'Trafikförordningen Chapter 3 Section 43 prescribes mutual cooperation (Samspel) at motorway merges — avoid braking to a halt on the acceleration lane and avoid forcing your way in aggressively.',
  },
  q642: {
    p: '[Scenario] In winter snow on an urban street, you are about to turn right across an unsignalised cycle passage (Cykelpassage) running parallel to your road. A commuter on an e-bike is approaching straight ahead along the cycle path at 25 km/h from behind/beside you. Who must yield during your right turn?',
    o: [
      'Because it is an ordinary Cykelpassage rather than a Cykelöverfart, the cyclist must brake for your right turn',
      'Because you are turning (Svängningsregeln), you must yield to cyclists riding straight across the junction! Signal early, check your right blind spot by turning your head, and stop to let the fast e-bike pass safely',
      'Once your front bumper starts moving, the cyclist must swerve behind your car',
      'Sound your horn so the cyclist stops',
    ],
    e: 'Even at an ordinary Cykelpassage, whenever a driver is turning or exiting a roundabout across it, the turning rule (3 kap. 60–61 §§) requires yielding to straight-going cyclists.',
  },
  q643: {
    p: 'At roadworks where both old white road markings and temporary orange/yellow dashed or solid lines are visible on the tarmac, which colour markings are legally binding?',
    o: [
      'Permanent white markings always take precedence',
      'Temporary orange/yellow markings override and replace the permanent white markings',
      'Orange markings only apply during daylight; white applies at night',
      'You may choose whichever line feels smoother',
    ],
    e: 'During roadworks, temporary orange/yellow road markings and orange temporary signs legally supersede the underlying white markings.',
  },
  q644: {
    p: 'Approaching an unsignalised pedestrian crossing where a pedestrian is waiting to cross, you notice a heavy lorry following close behind you. What is the safest and lawful way to act?',
    o: [
      'Ignore your duty to yield and accelerate through the crossing for fear of being rear-ended',
      'Tap the brake lightly early on to illuminate your brake lights, ease off smoothly over a longer distance to warn the lorry behind well in advance, and come to a calm stop before the crossing',
      'Turn on hazard lights and speed over the crossing',
      'Steer onto the left pavement to stop',
    ],
    e: 'Anticipate early and brake gently early: illuminating your brake lights early warns heavy traffic behind while clearly signalling to the pedestrian that you are stopping.',
  },
  q645: {
    p: '[Scenario] Exiting a car park onto a main road, you move up to the pavement edge to check oncoming main-road traffic. Is it good practice to leave the front half of your car stopped across the pavement or cycle path for a full minute while waiting for a gap?',
    o: [
      'Yes, as long as you do not hit anyone',
      'Avoid doing this! Before crossing the pavement/cycle path, check and yield to pedestrians and cyclists first, and only ease forward once a main-road gap is approaching so you do not block pedestrians or force cyclists into the carriageway',
      'Cars exiting a car park have priority over pedestrians on the pavement',
      'Honk so pedestrians walk around the front of your bumper',
    ],
    e: 'When exiting via an Utfart, clear and yield to pavement/cycle users first and avoid stranding your vehicle across their path whenever sightlines allow.',
  },
  q646: {
    p: 'At an ordinary signalised intersection with circular green lights facing both directions, you want to turn left while an oncoming car wants to turn right into the same single-lane side street. Who has priority?',
    o: [
      'You turning left enter the side street first',
      'The oncoming right-turning vehicle has priority under the turning rule (Svängningsregeln: left-turning traffic must yield to oncoming straight and right-turning vehicles), even though both have a circular green light',
      'Whichever vehicle drives faster enters first',
      'Traffic lights cancel the right-hand rule, so turning left has priority',
    ],
    e: 'When facing a standard circular green light (not a dedicated green left-arrow phase), the turning conflict rule (Svängningsregeln) still requires left-turning vehicles to yield to oncoming straight and right-turning vehicles.',
  },
  q647: {
    p: 'While driving on a motorway, you encounter a slow vehicle right before an exit hatched area surrounded by solid white lines (Spärrområde). May you drive across the Spärrområde to pass it or catch the exit?',
    o: [
      'Yes, as long as there are no plastic bollards in the way',
      'Strictly prohibited! Driving onto or across a hatched ghost island (Spärrområde) enclosed by solid lines is illegal; if you miss an exit, drive on to the next exit and turn around safely',
      'Allowed only during an emergency overtake of a slow car',
      'Pure electric cars are exempt in hatched zones',
    ],
    e: 'A Spärrområde (M12) is legally treated like a solid physical traffic island — crossing or stopping on it is strictly forbidden.',
  },
  q648: {
    p: '[Scenario] In moderate rain at 80 km/h on a two-way single-carriageway road, you are following a postal van approaching a solid white centre line and a sharp right bend. The driver behind you keeps flashing high beams urging you to overtake. What is the right choice?',
    o: [
      'Give in to the pressure and quickly cross the solid line before the blind bend',
      'Refuse to overtake! Visibility is blocked by the bend and a solid line prohibits crossing. Maintain a safe following distance behind the van until a clear dashed-line straight appears (or safely pull aside later to let the impatient car pass)',
      'Drop down to 20 km/h to punish the driver behind',
      'Pass the van on the grass verge to the right',
    ],
    e: 'Never let impatient drivers behind push you into breaking solid-line or blind-bend overtaking rules.',
  },
  q649: {
    p: 'On an ordinary rural road (Landsväg) with a wide paved hard shoulder (Vägren), under what condition may you temporarily move onto the hard shoulder to make it easier for faster traffic behind you to overtake (for example while towing a trailer at 80 km/h)?',
    o: [
      'At any time without checking ahead',
      'Only when you have a completely clear view along the hard shoulder ahead and are certain there are no pedestrians, cyclists, obstacles, or stopped vehicles on it — never enter the shoulder blindly at night or in bends',
      'Only after coming to a full stop on the shoulder',
      'Vehicles towing trailers are strictly forbidden from using rural road shoulders to let traffic pass',
    ],
    e: 'Using the hard shoulder (Vägren) on an ordinary rural road to facilitate overtaking is legal only when visibility is clear and free of vulnerable road users or obstructions; on motorways it is prohibited.',
  },
  q650: {
    p: 'What is the key safety difference between a green left-arrow traffic signal (Grön pil till vänster) and a standard circular green light?',
    o: [
      'Even with a green left arrow, you must still yield to oncoming straight traffic',
      'A green left arrow indicates a protected phase where conflicting oncoming straight traffic and conflicting pedestrian crossings have red lights — you may turn left smoothly (while still scanning for red-light runners)',
      'A green arrow means stop for 3 seconds before turning left',
      'Green arrow signals only apply to buses',
    ],
    e: 'Distinguish between a protected green arrow signal (conflicting streams held on red) and a circular green light (must yield to oncoming traffic and pedestrians). Always still scan the junction for red-light violators.',
  },
  q651: {
    p: '[Scenario] Driving in central Gothenburg on a narrow two-way street with steel tram tracks down the middle, the car ahead of you stops at the tracks waiting to turn left. No tram is currently visible nearby. How should you manage your position regarding the tram tracks?',
    o: [
      'Pull right onto the steel rails and wait comfortably in the middle',
      'Continuously watch both ahead and behind for approaching trams, never stop or park on the tracks where you could obstruct a tram, and leave room until the turn and exit space are clear',
      'Mount the right pavement to go around',
      'Stay stopped on the rails for two minutes assuming the tram can simply brake in time',
    ],
    e: 'Trams weigh tens of tonnes, run on low-friction steel-on-steel rails with long stopping distances, and cannot steer around cars stuck on the tracks.',
  },
  q652: {
    p: 'What do "Give way" (Väjningsplikt) and "Stop" (Stopplikt) share in common, and what is the single crucial legal difference between them?',
    o: [
      'They are identical — even at a give-way triangle you must stop to 0 km/h for 3 seconds',
      'Both require yielding to all traffic on the intersecting road without causing danger or hindrance. The difference is that Stopplikt forces every vehicle to come to a complete standstill (0 km/h) at the stop line even when no traffic is visible, whereas Väjningsplikt does not require a full stop if the road is clearly empty',
      'Stopplikt only requires a full stop in daytime; at night you may roll through',
      'Väjningsplikt is stricter than Stopplikt',
    ],
    e: 'Classic comparison: both enforce the exact same yielding duty, but STOP uniquely mandates bringing all wheels to a full standstill even on an empty road.',
  },
  q653: {
    p: 'Approaching a single-lane narrow bridge, you see the blue square sign B7 (white thick arrow + red thin arrow, Företrädesrätt mot mötande trafik). What does it mean, and what if an oncoming heavy lorry has already driven halfway onto the bridge?',
    o: [
      'You have absolute priority, so drive straight onto the bridge and force the lorry to reverse',
      'The sign gives you priority over oncoming traffic; however, if the heavy lorry is already on the narrow bridge, the fundamental duty to avoid collisions requires you to wait at the bridge entrance and let the lorry clear the bridge first',
      'It means you must always stop and let oncoming traffic go first',
      'It means the bridge is strictly one-way to the right',
    ],
    e: 'Even explicit sign priority yields to the overriding principle of avoiding collisions (Trafikförordningen 2 kap. 1 §) — let a vehicle already inside a bottleneck exit safely.',
  },
  q654: {
    p: '[Scenario] In snow, you are driving straight at 70 km/h on a two-way priority road (Huvudled). A car on a side road partially hidden by snowbanks creeps half a nose past its give-way line and stops right at the edge. What is the safest way to pass?',
    o: [
      'Since it has stopped, ignore it and keep 70 km/h passing 30 cm from its bumper',
      'Stay alert in case it slips on ice or pulls out without spotting you: ease off the accelerator, cover the brake, and if oncoming lanes are clear, shift slightly toward the centre line for extra lateral buffer',
      'Stop in the middle of the priority road and honk at it for 10 seconds',
      'Flash high beams to dazzle the side-road driver',
    ],
    e: 'Defensive driving detail: whenever a side-road vehicle inches out on snowy roads, easing off the throttle, covering the brake, and adding lateral clearance protects against sudden misjudgement.',
  },
  q655: {
    p: 'Besides turning left/right and changing lanes, which common manoeuvres also legally require using your indicators (Körriktningsvisare) under Swedish law?',
    o: [
      'Driving straight across every traffic-light junction',
      'Pulling out from a roadside parking spot into a driving lane, exiting every roundabout (always signal right), steering significantly sideways around obstacles, pulling over to stop, and making U-turns',
      'Entering any straight motorway tunnel (must signal left)',
      'Reversing into a perpendicular bay requires hazard warning lights by law',
    ],
    e: 'Trafikförordningen Chapter 3 Section 65 requires clear early signalling before moving off from the kerb, stopping at the roadside, changing lanes, turning, making U-turns, and any significant lateral shift.',
  },
  q656: {
    p: 'When a vehicle ahead has stopped in the lane to turn left and you pass it on the right (one of the legal exceptions for passing on the right), what secondary hazard must you guard against most?',
    o: [
      'The front of that car swinging sideways into you as it turns left',
      'A cyclist, vehicle emerging from the right side street, or pedestrian on a crossing being hidden by the waiting car — plus ensuring adequate road width without mounting the pavement or cycle path',
      'Oncoming drivers switching on high beams',
      'Drivers behind overtaking you on the left',
    ],
    e: 'Pass a waiting left-turning vehicle slowly and cautiously on the right: its bodywork can hide pedestrians or crossing cyclists, and you must never mount the pavement or cycle lane.',
  },
  q657: {
    p: '[Scenario] On Saturday afternoon at 14:00, you reach a pedestrian street signed "Gågata" with an extra plate "Varutransport tillåten 06–11". You are neither a delivery lorry nor a resident, and just want to drive briefly inside to pick up an able-bodied friend outside a café. Is that legal?',
    o: [
      'Yes, as long as you drive below 5 km/h and come straight back out',
      'Illegal! Unexempted private cars may not drive into or through a Gågata simply to pick up ordinary passengers — park legally outside the pedestrian street and have your friend walk out',
      'After 14:00 all restrictions expire so anyone may enter',
      'Only pure electric vehicles may enter a Gågata to pick up passengers',
    ],
    e: 'Entry onto a Gågata is strictly restricted (unlike a Gångfartsområde where cars may enter at walking pace); picking up ordinary passengers does not qualify for an exemption.',
  },
  q658: {
    p: 'When a car crosses a continuous pavement or combined pedestrian/cycle path (Gång- och cykelbana) — for instance entering or exiting a petrol station or supermarket car park — without painted zebra stripes, what priority rule applies?',
    o: [
      'Since there are no zebra stripes, cyclists and pedestrians must wait for the car',
      'The exit rule (Utfartsregeln) applies: any vehicle crossing a pavement or cycle path to enter or exit a property/area must yield to all pedestrians and cyclists using that path',
      'You only need to yield to pedestrians, not cyclists',
      'Honk once and drive straight across',
    ],
    e: 'Even without white zebra markings, crossing a Gång- och cykelbana from a kerb or forecourt requires yielding to every pedestrian and cyclist on it (3 kap. 21 & 59 §§).',
  },
  q659: {
    p: 'When you encounter a stationary Swedish school transport vehicle (Skolskjuts) on a rural roadside with flashing amber warning lights, does Swedish law impose an absolute ban on overtaking it like in North America?',
    o: [
      'Yes — Swedish law bans passing a flashing school bus from either direction on pain of licence revocation',
      'No — Sweden has no blanket ban on passing a stopped Skolskjuts, but drivers are legally required to slow down substantially, keep extra lateral clearance, and stay ready to stop instantly in case children dash across the road',
      'You may overtake it from the oncoming lane at 90 km/h',
      'Simply flash your high beams once without slowing down',
    ],
    e: 'Common cross-cultural exam trap! Unlike North American school bus laws, Sweden does not impose a mandatory full-stop ban, but demands extreme caution, low speed, and readiness to stop immediately.',
  },
  q660: {
    p: '[Scenario] At a signalised 70 km/h junction, you legitimately entered the intersection on green to turn left and waited in the centre for oncoming straight traffic to clear. While waiting, the signal turns yellow and then red, and oncoming traffic stops for the red light. What should you do now?',
    o: [
      'Put the car in R and reverse back behind the stop line immediately',
      'Do not reverse and do not remain stranded blocking cross traffic! Once oncoming traffic has clearly stopped for red (watching for red-light runners) and the crossing is clear, smoothly complete your left turn to clear the junction',
      'Apply the parking brake and wait in the middle of the junction for the next green light',
      'Make a U-turn back the way you came',
    ],
    e: 'If you lawfully entered the junction on green for a left turn, clear the intersection safely as soon as oncoming traffic stops on red (Utrymma korsning).',
  },
  q661: {
    p: 'What is the fundamental legal distinction between proactively changing lanes across dashed lines (Körfältsbyte) and two lanes naturally merging into one bottleneck (Sammanvävning)?',
    o: [
      'There is no difference — adjacent drivers must always yield to let you in',
      'When your lane remains open and you actively change lanes across dashed lines (Körfältsbyte), you bear full unilateral responsibility to yield and ensure no obstruction; when two lanes merge physically into one (Sammanvävning), drivers in both lanes share mutual zip-merge cooperation',
      'Once your indicator flashes for 3 seconds, the adjacent car must brake to let you in',
      'When changing from left to right, the right lane must yield to the left lane',
    ],
    e: 'Distinguish Körfältsbyte (the lane-changer bears full duty to yield and not impede traffic) from Sammanvävning (mutual zip-merge where two lanes converge).',
  },
  q662: {
    p: 'How is a dedicated bus/public-transport lane (Kollektivkörfält) typically marked in Sweden?',
    o: [
      'Large red X symbols painted on the road',
      'Separated by a wide solid or wide dashed white line, with white "BUS" lettering on the tarmac and a blue rectangular sign depicting a white bus',
      'Yellow diamond grid markings',
      'White "VIP" lettering on the tarmac',
    ],
    e: 'Public transport lanes are identified by the blue square bus-lane sign and white "BUS" tarmac markings (additional plates specify if taxis or certain hours apply).',
  },
  q663: {
    p: '[Scenario] On a rainy 50 km/h urban street, you approach a raised/blue-or-green-marked junction featuring white square blocks and the blue square cyclist-crossing sign (B8, Cykelöverfart). A cyclist is 5 metres from riding onto the crossing. Must you yield?',
    o: [
      'No — the cyclist must stop and wait for cars to clear',
      'Yes, you must adjust speed and stop to yield! At a Cykelöverfart equipped with sign B8 and speed-calming design, motorists have a clear legal obligation to yield to cyclists and Class II moped riders entering or about to enter the crossing',
      'Only if the cyclist dismounts and walks the bicycle',
      'Accelerate past within 1 second before they reach the road',
    ],
    e: 'A Cykelöverfart (3 kap. 61 a §) gives cyclists priority across the carriageway; slow down well below 30 km/h when approaching so you can stop smoothly.',
  },
  q664: {
    p: 'When is it legally permissible to stop your car voluntarily (Stanna) within 10 metres of an intersection, even briefly to drop off a passenger?',
    o: [
      'Anytime for up to 1 minute as long as hazard warning lights are on',
      'Voluntary stopping (Stanna) or parking (Parkera) inside an intersection or within 10 metres of the nearest outer edge of an intersecting carriageway is prohibited — the sole exception is an involuntary stop required by traffic conditions (red light, yield, queue, or police signal)',
      'Temporary passenger drop-off is allowed at the top of a T-junction',
      'Allowed within 5 metres of an intersection on weekend evenings',
    ],
    e: 'Remember the exact legal wording: the 10-metre junction zone bans all voluntary stopping and parking (Stanna eller parkera); only traffic-forced stops are exempt.',
  },
  q665: {
    p: 'On a two-way road, the centre line transitions into closely spaced warning lines (Varningslinje) and in 50 metres becomes a solid line. You are already alongside a lorry in the left lane when you realise the solid line is imminent. How should you finish safely?',
    o: [
      'Never cross back to the right; keep driving in the oncoming left lane',
      'Never stay in the oncoming lane! Safely complete returning to the right lane (if almost past and clear, return smoothly; if not yet alongside and space behind is safe, drop back behind the lorry) — and remember never to initiate a new overtake once a Varningslinje begins',
      'Brake violently to a halt on top of the solid centre line',
      'Force the lorry off onto the roadside grass',
    ],
    e: 'Never linger in the oncoming lane. The Varningslinje exists specifically to warn drivers not to start an overtake that would trap them alongside traffic when the solid line starts.',
  },
  q666: {
    p: '[Scenario] Driving in northern Sweden, you approach an opening canal/railway bridge (Öppningsbar bro) or forest airstrip road crossing equipped with barriers and twin red flashing lights. Although the barrier arm has not lowered completely yet, the two red warning lights just started flashing alternately. What must you do?',
    o: [
      'Accelerate quickly across the bridge before the barrier finishes coming down',
      'Alternating flashing red lights immediately mean "Stopp" (no entry)! You must come to a safe standstill before the stop line or signal post right away and never try to beat the bridge or crossing',
      'Drive onto the middle of the bridge first to see if a ship is coming',
      'Flash high beams to ask the bridge operator to wait for you',
    ],
    e: 'Alternating flashing red lights at Swedish railway crossings, opening bridges (Öppningsbar bro), and tunnel portals carry the strict legal force of an absolute STOP red signal.',
  },
  q667: {
    p: 'Approaching a pedestrian crossing where a blind or visually impaired pedestrian is crossing with a guide dog in harness, what is the correct behaviour regarding the horn and yielding?',
    o: [
      'Give a gentle short tap on the horn to reassure the guide dog that you have stopped',
      'Never use the horn! Stop calmly well clear of the crossing and wait patiently until both person and guide dog have safely stepped onto the opposite pavement (be extra mindful in a silent EV not to creep silently up to the kerb and startle them)',
      'Flash high beams rapidly to signal them to cross',
      'Accelerate behind them as soon as they pass half the width of your car',
    ],
    e: 'Honking startles and disorients a working guide dog. Stop calmly at a generous distance outside the crossing and let them clear the roadway completely.',
  },
  q668: {
    p: 'On a two-lane rural road, you spot an escort vehicle ahead flashing amber lights and carrying a yellow sign reading "BRED LAST" (Wide load). What should you prepare for?',
    o: [
      'The Bred last vehicle signals that ordinary cars may overtake aggressively',
      'A "Bred last" escort vehicle travels a few hundred metres ahead of an extra-wide heavy transport occupying much of the road! Slow down early, watch for the oversized vehicle ahead, and look for a wider straight or pull-out spot to meet safely',
      'It simply advertises farm produce for sale ahead',
      'You should stay in the left lane whenever you meet a wide-load escort',
    ],
    e: 'Recognise the yellow-and-black Swedish escort signs "BRED LAST / LÅNG LAST" (wide/long load, escorted by a Varningsbil): reduce speed early and prepare to give space on the right.',
  },
  q669: {
    p: '[Scenario] Driving home along a 30 km/h residential street, a parent pushing a pram steps out from between parked cars to cross where there is no pedestrian crossing. How should you respond?',
    o: [
      'Without a pedestrian crossing you have no legal duty to yield, so keep 30 km/h straight past',
      'Even without a marked crossing, once a parent with a pram is stepping into the street from a blind spot, your overriding duty to prevent collisions and residential low-speed care requires you to slow smoothly and stop to let them cross safely',
      'Honk to make them step back onto the pavement',
      'Swerve within 20 cm in front of the pram to get past',
    ],
    e: 'Human safety always outweighs whether white stripes are painted on the road. Yielding calmly to prams, children, and elderly pedestrians on 30 km/h streets prevents severe harm.',
  },
  q670: {
    p: 'What should a Category B driver know about quad bikes (Terränghjuling) and snowmobiles (Snöskoter) interacting with public roads in Sweden?',
    o: [
      'Snowmobiles may commute freely on all city asphalt streets in Sweden',
      'Snowmobiles and tracked vehicles are generally banned from public carriageways (except when crossing a road or in strictly limited unavoidable stretches), and must yield to all road traffic when crossing — yet in winter forests, car drivers must still slow down where snowmobile trails cross behind high snowbanks',
      'Snowmobiles have higher priority on public roads than ambulances',
      'An automatic Category B licence lets you ride a snowmobile along public motorways',
    ],
    e: 'Off-road snowmobiles crossing a public road must yield to all traffic on the road (like Utfartsregeln), but because winter snowbanks hide emerging snowmobiles, slow down at trail-crossing warning signs.',
  },
  q671: {
    p: '[Scenario] At 10:00 on Tuesday in town, you park behind a red car that is parked 12 metres past the outer edge of a crossroads, placing your car roughly 15–20 metres from the junction. However, 6 metres behind the rear of your car is a pedestrian crossing (meaning you have already driven past the crossing, and the crossing is behind your rear bumper). Is parking here legal?',
    o: [
      'Illegal, because you are less than 10 metres from a pedestrian crossing',
      'Legal! Check both rules separately: more than 10 metres from the junction edge (15–20 m > 10 m), and the 10-metre no-parking zone applies BEFORE (ahead of) a pedestrian crossing, not after it, so parking 6 metres past the crossing does not block oncoming drivers\' view of pedestrians',
      'Illegal — parking within 10 metres on either side of any pedestrian crossing is banned',
      'You are only allowed to park 2 metres in front of the red car',
    ],
    e: 'Apply both checks independently: 10 m clearance from the junction edge AND the asymmetric pedestrian-crossing rule (10 m banned before the crossing, permitted immediately after it).',
  },
  q672: {
    p: 'What is the rule regarding stopping and parking on bridges (Bro), viaducts (Viadukt), and inside tunnels (Tunnel) in Sweden?',
    o: [
      'You may park for up to 1 hour on a bridge to watch the sunset if your hazard lights are on',
      'Law directly prohibits voluntary stopping (Stanna) or parking (Parkera) inside tunnels as well as on bridges and viaducts unless specific parking bays are marked there',
      'Overnight parking is permitted inside tunnels if you stay close to the right wall',
      'Bridges only prohibit parking in winter, not summer',
    ],
    e: 'Tunnels and ordinary bridges lack emergency space and rescue access; Trafikförordningen strictly bans voluntary stopping or parking inside tunnels and on bridges/viaducts.',
  },
  q673: {
    p: '[Scenario] Along a residential street where free roadside parking is allowed, you pause for about 1 minute outside an apartment building entrance without switching off the engine so your elderly grandmother can slowly get out and walk inside while you help open the door. Does this count as "Stanna" or "Parkera", and what if that spot happens to be in front of a garage driveway (Utfart)?',
    o: [
      'Stopping for even 1 minute to drop off an elderly passenger in front of a driveway is strictly illegal',
      'Stopping briefly with the vehicle attended to let passengers embark/disembark counts as "Stanna" (stopping)! You are allowed to stop briefly (Stanna) to pick up or drop off passengers even in front of a driveway or bus stop as long as you do not obstruct exiting traffic or buses — though parking (Parkera) there is banned',
      'Any stop exceeding 10 seconds automatically counts as Parkera',
      'You must drive inside the building\'s private garage to let your grandmother out',
    ],
    e: 'Understand the exact Swedish definitions: "Stanna" covers active boarding/alighting or immediate loading/unloading, whereas "Parkera" is leaving a vehicle stationary beyond those immediate tasks.',
  },
  q674: {
    p: 'On a street with no yellow lines and no "No Parking" sign, you park your car exactly 8 metres from the nearest outer edge of a T-junction side alley. Can you be fined?',
    o: [
      'No, because neither yellow lines nor a No Parking sign are present',
      'Yes! Even without any sign posted, the 10-metre no-stopping/no-parking rule at intersections (including T-junctions) is a general statutory law across all of Sweden — parking at 8 metres is illegal and will be ticketed',
      'At a T-junction you only need to leave 5 metres clear',
      'The 10-metre junction rule stops applying after 18:00',
    ],
    e: 'Never assume the absence of a sign means parking is allowed: 10 m before/in junctions, 10 m before crossings, 30 m at rail crossings, priority carriageways, driveways, and pavements are universal no-sign bans.',
  },
  q675: {
    p: '[Scenario] On the 15th of January (an odd-numbered date), a street enforces date parking (Datumparkering) specifically between 00:00 and 16:00. At 17:30, with no other restriction signs posted, you park on the odd-numbered house side (outside number 5) until 22:00. Is this legal?',
    o: [
      'Illegal — on an odd date you may not park on the odd-numbered side for the entire 24 hours',
      'Legal! The restriction plate specifies 00:00–16:00, so 17:30–22:00 falls outside the active ban hours (just remember that if you stay past midnight 00:00 into the 16th — an even date — the even-numbered side becomes banned during the new day\'s hours)',
      'In January, parking on either side is banned on all dates',
      'After 17:30 you must switch sides every hour',
    ],
    e: 'Always check the supplementary time plate! Many residential streets apply Datumparkering only during snow-clearing hours (e.g. 00–08 or 00–16), and if parking overnight remember the date flips at midnight.',
  },
  q676: {
    p: 'A parking sign reads "P 2 tim, P-skiva, 8–18". You arrive and park at 18:10 and plan to leave the car untouched until 09:30 the next morning. What time should you set on your parking disc (P-skiva)?',
    o: [
      'Set it to 18:30, which means you can only stay until 08:30 the next morning',
      'When parking outside the regulated hours (at 18:10) and staying into the next morning\'s regulated period, set the P-skiva directly to the start of the next regulated period — 08:00 — giving you the full 2 hours from 08:00 until 10:00',
      'No P-skiva is needed when arriving outside regulated hours even if staying until 09:30',
      'Set it to 00:00',
    ],
    e: 'Practical Swedish P-skiva rule: if you park after controlled hours end (18:10) and will still be parked when controlled hours resume next morning, set the disc to 08:00 (not 18:30) so your 2-hour allowance runs 08:00–10:00.',
  },
  q677: {
    p: 'In an empty, free outdoor car park with painted white bays, your rear left wheel rests across the painted line into the adjacent empty bay. Is this legal since the car park is nearly empty?',
    o: [
      'Yes, taking part of a second bay in an empty car park is completely legal',
      'Illegal! Where parking bays are marked out (Parkeringsrutor), the entire vehicle must be positioned inside a single marked bay — straddling two bays can earn a parking fine',
      'It is allowed if you buy two parking tickets',
      'SUVs are legally allowed to straddle two spaces',
    ],
    e: 'Under Trafikförordningen Chapter 3 Section 49, every parked vehicle must fit entirely within one marked parking bay (Inom markerad uppställningsplats).',
  },
  q678: {
    p: 'Along a two-way street where parallel roadside parking is permitted, may you park facing oncoming traffic on the left-hand side of the road?',
    o: [
      'Yes, as long as the car is neatly aligned close to the kerb',
      'Strictly prohibited! On a two-way street you must stop and park on the right-hand side facing with the direction of traffic (left-side parking is only permitted on one-way streets, also facing with the one-way traffic flow)',
      'Allowed on the left side at night, right side only during daytime',
      'Pure electric automatic cars are allowed to park facing against traffic on the left',
    ],
    e: 'Key rule: on two-way streets park on the right facing traffic flow; on one-way streets you may park on either left or right, still facing traffic flow.',
  },
  q679: {
    p: '[Scenario] In light drizzle on a 90 km/h two-way road, you plan to overtake a lorry travelling at 70 km/h. Suddenly the normal sparse dashed centre line changes into long closely spaced warning lines (Varningslinje) leading toward a gentle crest. The solid line has not started yet — should you accelerate and start the overtake now?',
    o: [
      'Yes, as long as the wheels haven\'t touched the solid line yet',
      'Do not start overtaking! A Varningslinje specifically warns that a solid no-overtaking line or restricted sight zone is imminent — seeing it means abandoning any plan to initiate a new overtake',
      'Accelerate to 130 km/h to get past before the solid line begins',
      'Warning lines only warn of wildlife and do not restrict overtaking',
    ],
    e: 'Seeing a Varningslinje (M2) tells you not to start a new overtake, preventing you from being caught beside another vehicle when the line turns solid or a vehicle crests the hill.',
  },
  q680: {
    p: 'When is it legally permitted on a motorway (Motorväg) to pass a slower vehicle on its right side?',
    o: [
      'Anytime — on a 110 km/h motorway you may freely overtake a 95 km/h car in the left lane using the right lane',
      'Passing on the right is prohibited on roads with speed limits above 70 km/h except during heavy congestion where slow-moving queues run side by side in multiple lanes (Köbildning), or on multi-lane sections at ≤ 70 km/h / separate lane arrows leading to different exit destinations',
      'Automatic cars may overtake on either side on any motorway',
      'Allowed whenever your speed exceeds the left-lane vehicle by at least 20 km/h',
    ],
    e: 'Remember the 70 km/h dividing line: at ≤ 70 km/h multi-lane traffic may pass in adjacent lanes; above 70 km/h passing on the right is illegal except in parallel slow queues (Köbildning) or diverging lane-signposted queues.',
  },
  q681: {
    p: 'Why must drivers never blindly rely on the "AUTO" headlight setting during daytime snowstorms, heavy rain, or fog when ambient daylight is still fairly bright?',
    o: [
      'The AUTO sensor turns on high beams in rain and snow and blinds traffic ahead',
      'Most AUTO light sensors only measure ambient brightness rather than precipitation or fog! In bright daytime fog or snow, the car often stays on front daytime running lights (DRL) only — leaving all rear tail lights completely dark! Manually switch to dipped beam (Halvljus) so rear lights turn on',
      'AUTO mode drains the battery rapidly in rain',
      'Swedish traffic law bans automatic headlight systems',
    ],
    e: 'During bright daytime fog and heavy snow in Sweden, countless cars set to AUTO travel with unlit rear tail lights — manually select dipped beam (Halvljus) whenever visibility drops.',
  },
  q682: {
    p: '[Scenario] On an unlit rural road on an autumn night, you dip your high beams to dipped beam at ~250 m for an oncoming car. At 100 m the other driver still has not dipped their blinding high beams. Should you switch your own high beams back on in retaliation?',
    o: [
      'Yes, turn your high beams back on to teach them a lesson',
      'Never! Two blinded drivers passing at 80 km/h risk a fatal head-on crash. You may give a brief flash if distance still permits, then keep dipped beams on, ease off speed, and fix your gaze onto the right-hand white road edge line until safely past — never stare directly at the oncoming glare',
      'Turn off all your exterior lights completely while passing',
      'Steer left towards the oncoming car to force them to dim their lights',
    ],
    e: 'Never retaliate with high beams ("two blind drivers"). Slow down, keep dipped beam on, look along the right roadside line to preserve night vision, then restore high beams the instant you pass.',
  },
  q683: {
    p: 'Which combination of exterior vehicle lights is legally permitted to be lit at the same time while driving?',
    o: [
      'Dipped headlights (Halvljus) + Front fog lights (Dimljus fram)',
      'Dipped headlights (Halvljus) + Daytime running lights (Varselljus / DRL)',
      'High beams (Helljus) + properly wired auxiliary high-beam bars/spots (Extraljus) on unlit dark roads with no oncoming or close ahead traffic',
      'Front fog lights (Dimljus fram) + High beams (Helljus) in bright urban daylight',
    ],
    e: 'High beams (Helljus) + synchronised auxiliary high beams (Extraljus) in dark, traffic-free conditions is legal; combining dipped beams with front fog lights or with DRL is illegal.',
  },
  q684: {
    p: 'How do you distinguish the legal force of a circular red-bordered yellow sign showing "80" (C31) versus a blue square sign showing "60" (E11 Rekommenderad lägre hastighet)?',
    o: [
      'The blue square sign (E11) indicates a recommended lower speed, whereas the circular red-bordered sign (C31) sets the legally binding maximum speed limit',
      'Both set legally binding maximum speed limits',
      'The blue square sign carries heavier speeding fines than the red-bordered circle',
      'The red-bordered circle is only an advisory speed',
    ],
    e: 'Shape and colour cue: red-bordered circle = mandatory prohibition/limit (Förbudsmärke); blue square = information/recommendation (Anvisningsmärke).',
  },
  q685: {
    p: 'Under a blue "P" parking sign, two time plates are stacked: "8–18" and "(8–15)", with no red numbers anywhere. How does this apply on Sundays and public holidays (Sön- och helgdag)?',
    o: [
      'Sundays follow the same 8–15 restriction',
      'Because there are no red digits on the supplementary plates, Sundays and public holidays are exempt from those weekday/Saturday time restrictions (ordinary general parking rules apply unless another 24-hour fee plate says otherwise)',
      'Parking is strictly banned 24 hours on Sundays',
      'Sundays are reserved for automatic cars only',
    ],
    e: 'Absence of red numbers means the restriction does not apply on Sundays and red public holidays; likewise, absence of bracketed numbers means it does not apply on Saturdays or days before public holidays.',
  },
  q686: {
    p: '[Scenario] Suppose today is Thursday, and tomorrow (Friday) is Christmas Eve (Julafton) or Good Friday (Långfredagen, a Swedish public holiday). At 16:00 this Thursday you park under a sign reading: "P 1 tim / 8–18 / (8–15) / [red] 8–12". Which rule applies right now at 16:00 on Thursday?',
    o: [
      'Thursday uses the unbracketed black digits 8–18, so you must display a P-skiva for max 1 hour',
      'Because tomorrow is an official red holiday, today Thursday legally counts as "day before Sunday or public holiday" (Dag före sön- och helgdag), so the bracketed black digits (8–15) apply! Since it is already 16:00 (past 15:00), the 1-hour limit is no longer active today (note tomorrow red 08:00–12:00 will apply)',
      'Thursday uses the red digits 8–12',
      'During holiday weeks all time limits are suspended',
    ],
    e: 'Always check the calendar! The day immediately before any red public holiday (even a Tuesday, Wednesday, or Thursday) uses the bracketed black figures.',
  },
  q687: {
    p: 'You spot a circular yellow sign with a red border depicting a black lorry (C6) or tractor (C8) inside the circle. You are driving a 2,200 kg Category B automatic passenger car. May you drive past this sign?',
    o: [
      'No — every circular red-bordered sign bans all motor cars',
      'Yes! When a circular prohibition sign depicts a specific vehicle class such as a heavy lorry (C6, >3.5 t) or tractor (C8), only that vehicle category is prohibited — an ordinary passenger car (Personbil ≤ 3.5 t) is allowed through',
      'Only pure electric passenger cars may pass, not petrol cars',
      'Only permitted on Sundays',
    ],
    e: 'Read the icon inside the red-bordered circle: blank (C2) = all vehicles banned; car+motorbike (C4) = motor vehicles banned; lorry only (C6) = heavy trucks (>3.5 t) only; tractor only (C8) = tractors/Class II motor equipment only.',
  },
  q688: {
    p: 'What does a circular yellow sign with a red border showing "10 m" with two inward-pointing arrows / vehicle-length symbol (C19) restrict?',
    o: [
      'No parking within 10 metres of a junction',
      'Prohibits vehicles — or vehicle-plus-trailer combinations — whose total length exceeds 10 metres (common on narrow winding old-town streets)',
      'Minimum following distance of 10 metres between cars',
      'Minimum driving speed of 10 km/h',
    ],
    e: 'C19 restricts total vehicle (or combination) length (Begränsad fordonslängd). By contrast, C24 (two vehicles with e.g. "50 m" between them) restricts minimum following distance.',
  },
  q689: {
    p: 'A circular red-bordered yellow sign shows "3,5 m" with small black arrows at the top and bottom pointing inward (C18). When could this affect a Category B passenger-car driver?',
    o: [
      'It limits maximum speed to 3.5 km/h',
      'It sets a maximum height limit (Begränsad fordonshöjd) of 3.5 metres — including roof boxes, upright roof-mounted bicycles, or tall camper vans!',
      'It limits maximum vehicle width to 3.5 metres',
      'It indicates a car park 3.5 metres ahead',
    ],
    e: 'Top-and-bottom inward arrows mean height restriction (C18). Always factor in roof boxes and upright roof-rack bicycles before entering low bridges or underground garages.',
  },
  q690: {
    p: 'What is the practical difference between warning sign A8 (double wavy bumps, Ojämn väg) and A9 (single hump, Farthinder)?',
    o: [
      'Both indicate motorway rest areas ahead',
      'A8 (two waves) warns of an uneven or damaged road surface ahead (such as frost heaves / Tjälskador) requiring lower speed for stability; A9 (single hump) warns of an artificial speed bump or raised table (Farthinder) installed to slow traffic',
      'A8 warns of a swimming pool ahead',
      'A9 means you may accelerate over a jump',
    ],
    e: 'In spring thaw across northern/central Sweden, A8 is frequently paired with a "Tjälskador" supplementary plate warning of frost-heaved tarmac.',
  },
  q691: {
    p: '[Scenario] You turn onto an urban 50 km/h street marked with the blue square upward-arrow sign (E16, one-way street / Enkelriktad trafik). 100 metres down the street there is an empty kerbside space on the LEFT side with no parking-ban signs. May you park on the left side here?',
    o: [
      'No — in Sweden you may only ever park on the right-hand side',
      'Yes! One-way streets (Enkelriktad gata) are explicitly permitted for left-side parking (facing forward in the one-way direction), provided you do not breach the 10-metre junction/crossing zones or local signs',
      'You may park on the left facing against the one-way flow',
      'Only pure electric vehicles may park on the left side of a one-way street',
    ],
    e: 'One-way streets permit parking on both left and right sides (always facing with traffic flow); remember the 10-metre before-crossing rule still applies on both sides.',
  },
  q692: {
    p: 'A blue square dead-end / no-through-road sign (E17, white T with a red bar) shows a small white pedestrian/cyclist symbol extending beyond the red bar. What does it indicate?',
    o: [
      'Motor vehicles can squeeze through along the narrow path to the next street',
      'It is a dead end for motor vehicles, but pedestrians and cyclists can continue through via a connecting footpath/cycleway to the road beyond',
      'Pedestrians and cyclists are strictly banned from entering the street',
      'There is a free car wash ahead',
    ],
    e: 'Very common in Swedish residential estates: cars cannot drive through, but you must still expect pedestrians and cyclists emerging from the far end.',
  },
  q693: {
    p: 'What is the legal standing of white painted road symbols and words on Swedish carriageways (such as "BUS", "STOP", "P", or wheelchair symbols)?',
    o: [
      'Painted road words are purely advisory unless accompanied by a roadside post',
      'White road-surface markings and symbols (M-series) are official traffic signs with full legally binding regulatory or prohibitive force',
      'Only yellow painted words are legally binding',
      'Once half-covered by winter snow they have no legal effect',
    ],
    e: 'Under Vägmärkesförordningen, road markings (Vägmarkeringar) carry full statutory force.',
  },
  q694: {
    p: '[Scenario] Driving in town, you want to turn left across oncoming traffic directly into a petrol station on the opposite side of the road. Oncoming cars are streaming past while cars queue behind you. While stopped waiting for a gap, what must you do?',
    o: [
      'Turn your front wheels half a turn to the left so you can shoot across faster',
      'Signal left early so drivers behind can slow or pass safely on the right, position near the centre line keeping your front wheels completely straight (so a rear-end shunt won\'t push you into oncoming traffic!), and turn only after confirming oncoming traffic and pavement pedestrians are clear',
      'Brake hard abruptly without signalling',
      'Stop on the pavement for 3 minutes then reverse diagonally into the station',
    ],
    e: 'Follow the four left-turn waiting steps: signal early, hug the centre line without crossing it, keep front wheels straight, and check oncoming lanes plus the opposite pavement/cycleway.',
  },
  q695: {
    p: 'At an unsignalised junction, an octagonal STOP sign has a supplementary plate below reading "Flervägsstopp" (All-way stop). What does this mean?',
    o: [
      'Only your approach must stop; the other three directions do not stop',
      'Every road entering this intersection has a STOP sign! Every driver from every direction must stop completely (0 km/h) at their stop line, then proceed in order of arrival (or cooperate using the right-hand rule if arriving simultaneously)',
      'Left turns are banned at this intersection',
      'Signals turn green automatically at night',
    ],
    e: 'At a Flervägsstopp (4-way stop), all approaches stop completely: first to stop goes first, and simultaneous arrivals use mutual cooperation / the right-hand rule.',
  },
  q696: {
    p: 'On a narrow country road just wide enough for one car, you see a blue square sign with a white letter "M" (E18, Mötesplats). What is its purpose, and may you park there?',
    o: [
      'It marks a Metro (Tunnelbana) station entrance',
      'It marks an official passing place (Mötesplats) where cars pull aside to let oncoming vehicles pass on narrow roads — you must NEVER park (Parkera) in an M passing place',
      'It marks a McDonald\'s rest area',
      'It designates an overtaking zone for passing heavy lorries',
    ],
    e: 'E18 Mötesplats (blue M sign) is strictly for meeting oncoming traffic — parking there is prohibited because it blocks the lifeline for narrow-road passing.',
  },
  q697: {
    p: '[Scenario] On a single-track rural road, a blue "M" passing place appears on your LEFT side just as an oncoming lorry approaches unable to squeeze past. May you pull into the passing place on your left to wait?',
    o: [
      'No — it is strictly illegal to enter an M passing place on the left side of the road',
      'Yes! When the M passing place is on the left side and pulling into it allows safe meeting (especially letting a large lorry keep straight), you may cautiously pull in, wait, and check front and rear carefully before rejoining',
      'You must reverse 2 km back to the last right-side passing place',
      'Honk for the lorry to drive into the roadside ditch',
    ],
    e: 'Passing places are often built on only one side every few hundred metres; pulling smoothly into a left-side M bay so a long heavy vehicle can stay straight is smart, cooperative driving.',
  },
  q698: {
    p: 'In Sweden, when is the ONLY situation where you are legally allowed to drive at night using front position lights + front fog lights instead of dipped headlights?',
    o: [
      'On any clear summer night if you prefer the look',
      'At night you almost always must use dipped or high beams; the sole legal exception allowing front fog lights (+ position lights) to replace dipped beams in darkness is in extremely thick fog or heavy driving snow where dipped beams reflect back severely and dazzle you — never on clear nights or light rain!',
      'Anytime in city driving at night',
      'Whenever driving below 40 km/h at night',
    ],
    e: 'Strict exam distinction: front fog lights may replace dipped beams in daylight, whereas in darkness they may only replace dipped beams in severe fog or heavy snow (and never combined with dipped beams).',
  },
  q699: {
    p: 'On a motorway (Motorväg), you see blue "SOS" / "Nöduppställningsplats" emergency lay-bys. Are you allowed to stop on the motorway hard shoulder or an SOS emergency bay for a rest or to reply to a text message?',
    o: [
      'Yes, resting on the motorway hard shoulder for 20 minutes to check your phone is fine',
      'Strictly prohibited! Stopping on a motorway — including its hard shoulder and SOS emergency bays — is illegal except for genuine mechanical breakdowns or medical emergencies. To rest, check your phone, or swap drivers, take an exit or enter an official service/rest area (Rastplats)',
      'Allowed as long as your hazard warning lights are flashing',
      'Allowed for up to 3 minutes to take photos',
    ],
    e: 'Stopping along a motorway hard shoulder is both illegal and extremely dangerous; always wait for an official Rastplats or leave via an exit.',
  },
  q700: {
    p: 'What applies if you park blocking a yellow-marked kerbside hydrant or a sign reading "Brandpost / Räddningsväg" (fire access route)?',
    o: [
      'Safe to park there as long as there is no active fire',
      'Rescue routes (Räddningsväg) and fire hydrants are strictly no-parking zones 24/7 — your car risks immediate towing and heavy fines, and in a fire firefighters may push the vehicle aside or break windows to run hoses through',
      'Only restricted during daytime; overnight parking is allowed',
      'Allowed if a driver remains seated inside the car',
    ],
    e: 'Fire lanes and hydrants (Brandpost) are life-saving access points and must never be obstructed 24/7.',
  },
  q701: {
    p: '[Scenario] In moderate rain at a signalised urban junction, you get a green light and begin turning right. At the crossing immediately to your right, an elderly pedestrian carrying an umbrella has a green pedestrian signal and steps onto the zebra crossing. Who has absolute priority?',
    o: [
      'You have a green light too, so accelerate and turn past before they cross',
      'The pedestrian has absolute priority! Whenever turning right or left at a junction, you must stop and yield to pedestrians crossing the intersecting road — whether their pedestrian light is green or the crossing is unsignalised',
      'Honk lightly so the pedestrian walks faster',
      'Swing 30 cm in front of the pedestrian to complete the turn',
    ],
    e: 'In Swedish cities, green signals for turning cars routinely coincide with green pedestrian lights on the cross street — turning traffic must always yield to pedestrians (3 kap. 60 §).',
  },
  q702: {
    p: 'How does the scope of a white rectangular zone sign containing a circular "40" sign and the word "ZON" differ from a standalone circular "40" speed sign on a post?',
    o: [
      'They cover the exact same distance and both end at the next junction',
      'A 40 ZON area sign (E20) applies across the entire network of streets inside the zone — continuing past every turn and intersection even without repeat signs — until you pass an "End of 40 zone" grey-slashed sign',
      'The ZON sign only applies on weekday mornings',
      'The ZON sign only restricts heavy lorries to 40 km/h',
    ],
    e: 'Area signs (Zonmärke / Områdesmärke) remain in force throughout every street inside the zone until explicitly cancelled by the grey end-of-zone sign.',
  },
  q703: {
    p: 'When you pass a green motorway sign (E1) or blue expressway sign (E3) crossed out with a red diagonal bar (E2 Motorväg upphör / E4 Motortrafikled upphör), what road changes must you prepare for?',
    o: [
      'Start of a motorway toll zone',
      'The motorway or expressway is ending! Expect oncoming two-way traffic without central barriers, at-grade junctions, traffic lights, roundabouts, lower speed limits, and vulnerable road users — reduce speed early',
      'Reversing on the road becomes allowed from this point',
      'The speed limit automatically increases to 130 km/h',
    ],
    e: 'Motorväg upphör (E2) warns that the separated high-speed environment is ending (often followed by an A24 two-way traffic warning sign). Slow down proactively to avoid speed blindness.',
  },
  q704: {
    p: 'How does a yellow red-bordered triangular warning sign showing two arrows merging from the right (A30, merging traffic warning) differ from a give-way sign (B1)?',
    o: [
      'Warning sign A30 forces mainline motorway drivers to come to a complete stop',
      'Triangle A30 merely warns of an upcoming merge/weaving zone (Varning för sammanvävning) so you watch blind spots and cooperate; only the inverted triangle B1 establishes a formal legal duty to give way',
      'It bans all passenger cars ahead',
      'It marks the end of the motorway',
    ],
    e: 'Triangular A-series warning signs alert you to hazards and foster anticipation, whereas B-series priority/give-way signs and C-series prohibitory signs impose specific legal commands.',
  },
  q705: {
    p: 'When may an adult ride an electric scooter (Elsparkcykel, max 20–25 km/h) or Class II moped on a public pavement (Gångbana)?',
    o: [
      'Anytime alongside pedestrians at up to 25 km/h',
      'Strictly prohibited! Standard e-scooters (up to 20 km/h) are classified legally as bicycles (Cykel) and must use cycle paths or the right side of the carriageway — never pavements, never carrying passengers, and subject to the 0.2‰ drink-driving law',
      'Allowed on pavements during weekend evenings',
      'Allowed on pavements only when raining',
    ],
    e: 'In Sweden, e-scooters (≤ 20 km/h = bicycle) are banned from pavements, banned from carrying two riders, and governed by drink-driving and parking rules. Car drivers must still stay alert for violators darting off pavements.',
  },
  q706: {
    p: '[Scenario] Driving normally along a 50 km/h two-way street, a car parked in a parallel roadside bay flashes its left indicator ready to pull out into your lane. Who has legal priority?',
    o: [
      'Once the parked car turns on its left indicator, through traffic must stop and let it pull out',
      'You driving in the traffic lane have priority! Any vehicle moving off from a parked position into a driving lane must yield to traffic already moving along the road (friendly courtesy space is helpful when safe, but they must not force their way out)',
      'Under the right-hand rule, you must yield to the car pulling out from the right',
      'Parked cars pulling out have priority on roads at or below 50 km/h (note: that privilege applies only to buses leaving a bus stop, never private cars!)',
    ],
    e: 'Classic exam contrast: on roads ≤ 50 km/h, you must yield to a bus signalling to pull out of a bus stop — whereas a private car pulling out from a parking bay must yield to you.',
  },
  q707: {
    p: 'On an ordinary two-lane, two-way road with no extra plates, you see two parallel continuous solid white centre lines (Dubbel heldragen linje). What does this mean?',
    o: [
      'Only traffic on the right side is prohibited from overtaking',
      'Traffic in BOTH directions is strictly prohibited from crossing or straddling the double solid lines to overtake or make U-turns',
      'The space between the two white lines is a motorcycle lane',
      'You may briefly cross the lines to pass a tractor',
    ],
    e: 'Double solid lines (M10) are used in high-risk zones such as blind crests, bridges, and tunnel approaches and strictly forbid crossing from either direction.',
  },
  q708: {
    p: '[Scenario] At a busy traffic-light junction, you accidentally cross the stop line onto the pedestrian crossing or rail tracks just as the light turns red, and cars ahead block you from clearing the intersection while other vehicles may have pulled up behind you. Should you put the automatic transmission in R and reverse a long distance back behind the stop line?',
    o: [
      'As long as you don\'t see anyone behind right away, reversing 20 metres back at a busy signalised junction is fine',
      'Reversing in intersections is extremely hazardous (cyclists, pedestrians, or following cars easily enter your blind zone). Never enter an intersection unless the exit is clear; once stuck, never reverse blindly over a long distance — at most a tiny inching adjustment only if 3 mirrors + shoulder checks confirm 100% clearance',
      'You may reverse quickly at traffic lights anytime',
      'Switch off the engine and leave the car locked in the intersection',
    ],
    e: 'The true prevention is never crossing the stop line until your exit beyond the junction is clear; blind reversing at intersections is a major cause of pedestrian/cyclist collisions.',
  },
  q709: {
    p: 'On a Swedish roadside you see a blue square sign showing a white hospital bed with a red cross (H5 Sjukhus) or a white spanner/wrench (H15 Verkstad). Which sign category do these belong to?',
    o: [
      'Mandatory signs (Påbudsmärken)',
      'Information / service-facility signs (Upplysningsmärken / Servicemärken)',
      'Prohibitory signs (Förbudsmärken)',
      'Priority/give-way signs (Väjningspliktsmärken)',
    ],
    e: 'Knowing H-series service signs (Sjukhus hospital, Drivmedel fuel, Verkstad repair workshop, Turistbyrå tourist office) helps you find help quickly.',
  },
  q710: {
    p: '[Scenario] In heavy snow, you approach a roundabout planning to turn right at the first exit. Inside the roundabout, a snowplough/gritter with flashing amber beacons is slowly circling and clearing snow. Must you yield to this working snowplough?',
    o: [
      'No need to yield because it is working slowly',
      'Yes, you must yield! Even when it is a slow road-maintenance vehicle, once inside the roundabout you owe full statutory priority to every vehicle already circling — plus leave generous extra clearance for the wide protruding snowplough blade',
      'You may slip in ahead of it as long as your daytime running lights are on',
      'Honk so the snowplough stops and lets you go first',
    ],
    e: 'Roundabout priority applies to all vehicles inside the circle (snowploughs, tractors, bicycles), and a snowplough\'s blade extends well beyond its right bodywork.',
  },
  q711: {
    p: 'When two vehicles approach a narrow stretch of country road where only one car can pass, with NO B6/B7 meeting-priority signs and no obstacles blocking either lane, who must give way?',
    o: [
      'The lighter-coloured car must always reverse',
      'The law sets no rigid single winner; both drivers must slow down and cooperate mutually — typically whichever vehicle is closer to a wider pull-out, smaller and easier to manoeuvre, or safer to reverse/yield cooperates so both pass safely',
      'A heavy lorry must always reverse 500 metres',
      'The right-hand rule decides',
    ],
    e: 'Under Trafikförordningen Chapter 3 Section 30, on unmarked narrow roads both drivers share mutual responsibility to negotiate safe passing (a nimble passenger car yielding space to a heavy lorry or bus is good sense).',
  },
  q712: {
    p: 'Regarding timing when turning on and turning off your left/right indicator (Blinkers), what is best practice?',
    o: [
      'Wait until the steering wheel is already halfway turned before blinking twice',
      'Signal early enough (i god tid) before braking for a lane change or turn — after passing any earlier side street you are NOT turning into — and verify the indicator cancels automatically (or switch it off manually after minor lane shifts so you do not mislead following traffic)',
      'Switch on the indicator 1 kilometre early and leave it flashing past three junctions',
      'Leave the indicator flashing until the next junction after completing your turn',
    ],
    e: 'Signalling too late gives no warning; signalling too early before an intermediate side road misleads drivers waiting there. Signal right after passing the preceding side road, and make sure it cancels afterwards.',
  },
  q713: {
    p: 'What is the legal difference between a dashed white edge line (Streckad kantlinje, M4) alongside a rural road shoulder and a continuous solid white edge line (Heldragen kantlinje, M10) on a motorway?',
    o: [
      'No difference — both strictly forbid crossing',
      'On an ordinary rural road, a dashed edge line marks the boundary to the hard shoulder, which you may cross temporarily when safe and visible to let traffic overtake or pull aside; on a motorway, a solid white edge line forbids driving onto the emergency hard shoulder except in genuine emergencies/breakdowns',
      'A rural dashed edge line is an extra lane for high-speed overtaking',
      'A motorway solid edge line may be crossed anytime to make a U-turn',
    ],
    e: 'Visual check: dashed edge line on ordinary rural roads = usable shoulder when safe and clear; continuous solid edge line on motorways/expressways = emergency shoulder only.',
  },
  q714: {
    p: '[Scenario] At roadworks in town, the permanent traffic-light heads are covered with black plastic bags (out of service), while a portable temporary traffic signal beside the barriers is showing green. An uncovered permanent give-way triangle sits under the bagged pole. How should you proceed?',
    o: [
      'Portable traffic lights carry no legal weight — obey the uncovered give-way triangle and stop',
      'Covered permanent equipment is temporarily suspended; the active portable temporary traffic signal (Tillfällig trafiksignal) governs the junction with full legal authority! Proceed cautiously on green while watching workers and narrowed lanes',
      'You must stop for 5 seconds as at a STOP sign',
      'Roadwork signals only apply to construction lorries',
    ],
    e: 'Covered signs or signals (Övertäckt märke/signal) are legally inactive; portable roadwork traffic signals have full statutory authority over permanent priority signs.',
  },
  q715: {
    p: 'In a commercial area bay marked "Lastplats / Lastzon" (loading zone), you stay seated in the driver\'s seat for 10 minutes waiting while a friend shops inside (no heavy goods are being loaded/unloaded and no one is actively getting in or out). Is this legal?',
    o: [
      'Yes — staying in the driver\'s seat does not count as illegal parking for 10 minutes',
      'Illegal! A Lastplats is strictly reserved for active loading/unloading of goods (or immediate passenger boarding/alighting); waiting in the car while someone shops counts as illegal parking (Parkera)',
      'The restriction applies only to lorries, not private passenger cars',
      'Waiting up to 15 minutes is legal if your hazard lights are flashing',
    ],
    e: 'Lastplats / Lastzon allows only active loading/unloading (På- och avlastning) or brief passenger boarding (Stanna); waiting for a shopper is Parkera and incurs a fine.',
  },
  q716: {
    p: 'Before driving past blue square sign E7 (Tunnel) into a long tunnel, which checks and adjustments should you make?',
    o: [
      'Switch off all headlights and flash your high beams',
      'Remove sunglasses, verify dipped headlights (Halvljus) and red tail lights are on (never rely on front-only DRL!), tune your radio to receive emergency traffic alerts (P4 RDS), check green emergency exit signs, and increase following distance',
      'Shift the automatic transmission into N to coast through the tunnel',
      'Switch on the rear fog light immediately on entering',
    ],
    e: 'Key actions for sign E7 (Tunnel): remove sunglasses before entry, ensure dipped beams plus rear lights are lit, and maintain extra following distance — rear-end crashes or fires inside tunnels are catastrophic.',
  },
  q717: {
    p: 'Why are identical speed limit or prohibitory signs (such as two symmetrical "60" signs) often erected on BOTH the left and right sides of multi-lane roads or key speed-reduction points in Sweden?',
    o: [
      'You must add both numbers together and drive at 120 km/h',
      'Purely to boost visibility on multi-lane roads so a driver overtaking in the left lane does not miss the right-hand sign when blocked by a tall semi-trailer lorry — both signs carry the exact same legal meaning',
      'The left sign governs only the left lane and the right sign only the right lane',
      'It warns that the road closes completely 60 metres ahead',
    ],
    e: 'Double-sided signage (Dubbelsidig skyltning) ensures overtaking drivers whose right-hand view is blocked by high-sided lorries still clearly see speed limits and prohibitions.',
  },
  q718: {
    p: 'When driving a passenger car (≤ 3,500 kg) on Swedish roads, in which scenario is it completely unacceptable to leave your vehicle stopped in a live motorway driving lane after a collision?',
    o: [
      'After a sudden tyre blowout when you still manage to roll slowly onto the hard shoulder',
      'After a minor bumper scrape with no injuries where both vehicles can still move — stopping in a live 110 km/h motorway lane to argue or wait risks a catastrophic secondary rear-end crash! Take quick photos only if safe and move immediately to a safe exit or emergency bay before exchanging details',
      'When severe injuries leave occupants unconscious and vehicles immobilised',
      'When a car suffers total power loss on a shoulderless bridge and cannot be pushed',
    ],
    e: 'Leaving drivable cars standing in a live motorway lane after a minor scrape invites lethal high-speed rear-end collisions. Clear the live lane immediately if safe and drivable.',
  },
  q719: {
    p: '[Scenario] In heavy rain, you approach an unsignalised rural junction with a give-way sign (Väjningsplikt). Looking left along the main road, an 80 km/h lorry is roughly 200 metres away and the right side is clear. What is the key legal criterion deciding whether you may pull out to turn right?',
    o: [
      'Never pull out unless the road is completely empty for 1 full kilometre',
      'The decisive test is whether you can merge and accelerate smoothly without forcing the main-road lorry to brake hard or swerve! While 200 m (~9 s at 80 km/h) can suffice on dry tarmac with crisp acceleration, on wet slippery tarmac with slower traction or any doubt about distance, wait patiently for the lorry to pass',
      'As long as your car physically fits onto the road, braking is the lorry\'s responsibility',
      'Turn on hazard lights and turn right to compel the lorry to yield',
    ],
    e: 'The statutory definition of Väjningsplikt (3 kap. 5 §) is yielding without creating danger or forcing priority vehicles to brake or change course abruptly (Utan fara eller hinder) — leave larger gaps in rain/snow.',
  },
  q720: {
    p: 'Which category of vehicle or combination is strictly prohibited by law from entering a Swedish motorway (Motorväg)?',
    o: [
      'A 3,200 kg gross-weight pure electric automatic SUV',
      'A passenger car towing a heavy unbraked trailer whose weight restricts the combination to 40 km/h, vehicles designed for max speed below 40 km/h (such as A-traktor, tractors, Moped Class I/II), bicycles, and pedestrians',
      'A Category B learner car displaying the green Övningskörning plate with an approved supervisor',
      'Long-distance coaches permitted up to 100 km/h',
    ],
    e: 'Watch the combined rule: if towing an unbraked trailer heavier than half the car\'s kerb weight lowers your legal max speed to 40 km/h, that combination is ALSO banned from motorways! (Learner drivers with approved supervisors in ≥ 40 km/h cars are allowed on motorways.)',
  },
  q721: {
    p: 'If an alert, focused driver has a reaction time of 1 second, roughly what is the reaction distance at 60 km/h? And if night-time drowsiness stretches reaction time to 2 seconds, what does the reaction distance become?',
    o: [
      '1 second ≈ 12 metres; 2 seconds ≈ 24 metres',
      '1 second ≈ 18 metres (6 × 3); 2 seconds ≈ 36 metres (doubled)',
      '1 second ≈ 30 metres; 2 seconds ≈ 60 metres',
      '1 second ≈ 18 metres; 2 seconds remains 18 metres',
    ],
    e: 'Quick calculation at 60 km/h (drop last digit × 3): 6 × 3 = 18 m/s (exact: 60 ÷ 3.6 ≈ 16.7 m/s). Doubling reaction time to 2 seconds linearly doubles reaction distance to roughly 36 metres.',
  },
  q722: {
    p: 'On good, dry asphalt, if you triple your speed from 40 km/h to 120 km/h (3× faster), by what factor does your braking distance (Bromssträcka) increase?',
    o: [
      '3 times',
      '6 times',
      '9 times (3²)',
      '12 times',
    ],
    e: 'Whether tripling speed from 30 to 90 or 40 to 120 km/h, braking distance increases by the square of the speed factor: 3² = 9 times.',
  },
  q723: {
    p: '[Scenario] On a wet 90 km/h road, the car ahead passes a roadside marker post and you count "1001, 1002" and reach halfway through "1003" (~2.5 seconds) as your front bumper passes that same post. Why is this gap highly risky for a rear-end collision in rain?',
    o: [
      'Because the law only requires keeping a 1-second gap',
      'On wet, slippery tarmac, grip drops and braking distance multiplies — leaving only 2.5 seconds (or even 3 s) barely covers reaction plus stopping if the car ahead brakes hard or you glance away. In rain, snow, or ice, increase following gaps to at least 4–5 seconds',
      'In rain, ABS makes braking distances shorter than in dry weather',
      '2.5 seconds equals 500 metres, which is already plenty',
    ],
    e: 'Use at least the 3-second rule (Tresekundersregeln) on dry roads, and extend to 4–5+ seconds in rain, snow, ice, or fog.',
  },
  q724: {
    p: 'Comparing emergency braking on the exact same dry surface from 70 km/h versus 90 km/h, roughly how much longer is the braking distance at 90 km/h than at 70 km/h?',
    o: [
      'Only about 5% longer',
      'Over 65% longer! ((90/70)² = 81/49 ≈ 1.65 — meaning speed is under 30% higher, yet braking distance jumps by roughly 65%!)',
      'Exactly 20% longer',
      'Braking distance stays identical',
    ],
    e: 'Raising speed by 28.6% (70 → 90 km/h) increases kinetic energy and braking distance by (9/7)² − 1 ≈ 65% — which is why Swedish enforcement treats even moderate speeding seriously.',
  },
  q725: {
    p: '[Scenario] On a misty morning with the thermometer reading +1°C, you drive onto a bridge spanning a strait. The car ahead suddenly flashes its brake lights and its tail twitches slightly sideways. You feel nothing unusual yet — what immediate preventive action should you take?',
    o: [
      'Change quickly into the left lane and accelerate past that car',
      'Recognise that a slight twitch at +1°C on a bridge strongly signals transparent black ice! Smoothly lift off the accelerator to slow down naturally without sudden braking or sharp steering, widen your gap, and keep steady straight across the bridge',
      'Come to a dead stop in the middle lane of the bridge',
      'Floor the accelerator to spin ice away from the front tyres',
    ],
    e: 'Watching vehicles ahead is a free early ice sensor: seeing tail lights flicker or a rear end twitch at near-freezing temperatures means easing off smoothly right away.',
  },
  q726: {
    p: 'Why is the first 10–15 minutes of a light afternoon shower onto hot, sun-baked summer asphalt often far slipperier than hours of steady heavy rain?',
    o: [
      'Summer tyre rubber instantaneously shrinks from thermal shock',
      'Oil residues, dust, and rubber particles built up during dry spells mix with the first light raindrops to form a greasy film (Sommarhalka) until heavier rainfall washes it away after 10–15 minutes',
      'Sunlight reflecting off raindrops freezes the road surface',
      'Early rain temporarily disables ABS',
    ],
    e: 'First rain after dry heat (Sommarhalka) often produces fine white surface foam — reduce speed early and lengthen your following distance.',
  },
  q727: {
    p: '[Scenario] At dusk on a forest road marked with wildlife sign A19 and "↑ 5 km ↓", a small roe deer darts across 60 metres ahead into the woods. You brake smoothly and let it cross safely. What secondary hazard is easiest to overlook right before accelerating back up?',
    o: [
      'The same deer will definitely backpedal straight back onto the road',
      'Roe deer (Rådjur) and other deer nearly always travel in groups! Within 2–5 seconds of the first crossing, a second or third deer often leaps out from the same side — never accelerate hard immediately after one crosses',
      'Hunters in the woods will run onto the road to stop cars',
      'The road freezes over right after wildlife crosses',
    ],
    e: 'Seeing one deer means assuming a second or third is about to bolt out right behind it. Maintain reduced speed while scanning both forest edges for several hundred metres.',
  },
  q728: {
    p: 'If you hit one of which group of animals — even if the animal runs off injured into the forest and your car has zero damage — are you legally required to stop, set out the warning triangle, call 112, and mark the spot (Anmälningsplikt)?',
    o: [
      'Fox, hare, and badger (Grävling)',
      'Moose (Älg), roe deer (Rådjur), wild boar (Vildsvin), red deer, fallow deer, bear, wolf, lynx, wolverine, otter, eagle, mouflon (plus reindeer / Ren)',
      'Squirrel, hedgehog, and crow',
      'You only need to call 112 if the animal dies on the tarmac',
    ],
    e: 'Under Section 40 of the Hunting Ordinance (Jaktförordningen 40 §) plus reindeer regulations, hitting any of these listed species requires mandatory reporting to 112 regardless of injury or escape; driving off is a hit-and-run offence (Smitning).',
  },
  q729: {
    p: '[Scenario] Driving through a 30 km/h residential street lined with parallel parked cars on the right, you notice the left rear door of a parked car ahead move slightly and a wisp of exhaust smoke (or brake lights turn on). What risk must you anticipate?',
    o: [
      'That car is broken down and cannot possibly move',
      'Someone has just got in and may swing a door open, or just put it in gear and pull out without checking mirrors! Lift off the accelerator, cover the brake, stay ready to stop, and leave at least a full open-door width of lateral space to the left',
      'Speed up to get past it within 1 second',
      'Hold down the horn until the parked driver turns off the engine',
    ],
    e: 'Signs of "live" parked cars (lit tail lights, exhaust vapour, angled front wheels, silhouettes, or twitching doors) warn that a door may open or the car may pull out — always leave at least one door-width of buffer.',
  },
  q730: {
    p: 'On an unlit country road at night on dipped headlights, roughly how far away can a driver spot a pedestrian wearing a reflector (Reflex) compared with a pedestrian wearing an ordinary light-coloured coat with no reflector?',
    o: [
      'Light-coloured coat ≈ 150 m; reflector ≈ 30 m',
      'Light-coloured coat ≈ 60 m; approved reflector ≈ 125 m (up to 450 m on high beams — whereas dark clothing is visible only at ~20–30 m!)',
      'Both are visible at about 25 m',
      'Light-coloured coats are completely invisible at night',
    ],
    e: 'Remember the three benchmark night-visibility distances on dipped beam: dark clothes 20–30 m, light clothes ~60 m, reflector ~125 m.',
  },
  q731: {
    p: '[Scenario] In pouring rain at night on an urban arterial road, a pedestrian holding an umbrella steps onto the right-hand crossing while an e-bike rider in dark rain gear approaches quickly along the parallel cycle path behind your right flank. You intend to turn right here — what is essential?',
    o: [
      'Check only the right wing mirror; if no bike shows there, turn right promptly',
      'Signal right and slow early, stop to yield to the crossing pedestrian, and before turning across the cycle lane turn your head right to check your blind spot and look around the A-pillar so you do not cut off the fast e-bike',
      'Flash high beams at the pedestrian so they step back',
      'Accelerate around the corner and wait across the zebra stripes',
    ],
    e: 'Rain glare, wiper sweep, A-pillar obstruction, right blind spots, and fast 25 km/h e-bikes combine dangerously — only low speed plus a proper shoulder check keeps the turn safe.',
  },
  q732: {
    p: 'Why do Swedish authorities strongly recommend keeping young children in rear-facing child car seats (Bakåtvänd bilbarnstol) until at least age 4–5 before switching to forward-facing?',
    o: [
      'Because children under 4 dislike looking forward out of the windscreen',
      'A young child\'s head accounts for 20%–25% of body weight while neck muscles and vertebrae remain fragile; in a frontal crash, a rear-facing seat spreads impact forces evenly across the entire back and head rather than violently snapping the neck as in premature forward-facing seats',
      'Forward-facing seats are illegal for everyone under 10',
      'Purely to prevent motion sickness',
    ],
    e: 'Sweden\'s world-leading child-safety principle: big head, fragile neck. Rear-facing seats turn fatal neck-stretching forces into even back support.',
  },
  q733: {
    p: 'Suppose a 10-year-old child is 132 cm tall (under 135 cm) and sits in the rear seat using only the regular adult seat belt without a booster cushion (Bälteskudde). Is this legal, and what is the hazard?',
    o: [
      'Once a child turns 10, height no longer matters and no booster is required',
      'Illegal and dangerous! Anyone shorter than 135 cm must legally use an approved child restraint (such as a Bälteskudde or Bältesstol); otherwise the lap belt rides up into the soft abdomen and the shoulder belt cuts across the neck',
      'A booster cushion is only legally required on motorways',
      'Legal as long as the child holds the belt down with one hand',
    ],
    e: 'Swedish law uses a strict height threshold (< 135 cm), not age alone — even a 10- or 11-year-old measuring 132 cm must still use a booster seat or cushion.',
  },
  q734: {
    p: '[Scenario] In moderate rain at 95 km/h on a 100 km/h road, your wheels hit water-filled ruts. Suddenly the steering feels weightless like floating on water and the rev counter spikes — aquaplaning (Vattenplaning)! Which TWO panic reactions must you strictly avoid?',
    o: [
      'Easing off the accelerator and holding the steering wheel straight',
      'NEVER slam on the brakes and NEVER saw or jerk the steering wheel! Turning the wheel while floating causes a violent spin the instant tyres regain tarmac grip; instead lift smoothly off the accelerator, hold the steering steady, and let drag slow you until grip returns',
      'Switching on hazard lights to warn drivers behind',
      'Waiting a couple of seconds until speed drops below 70 km/h',
    ],
    e: 'Four rules for recovering from aquaplaning (Vattenplaning): lift off throttle, steer straight, do NOT slam brakes, do NOT jerk the wheel.',
  },
  q735: {
    p: 'Which two factors most commonly trigger sudden rear-wheel skidding (Överstyrning / Sladd) in a passenger car on a slippery bend?',
    o: [
      'Fitting newer deep-tread tyres on the front axle and worn shallow tyres on the rear axle, combined with entering a bend too fast or braking hard mid-corner (shifting weight forward and unloading rear-tyre grip)',
      'Fitting the two best tyres on the rear axle',
      'Braking gently before the bend and maintaining steady light throttle through the curve',
      'Using winter tyres carrying the 3PMSF snowflake symbol',
    ],
    e: 'Putting worse tyres on the rear axle plus shifting weight onto the front wheels by braking inside a bend creates classic oversteer tail-slides.',
  },
  q736: {
    p: 'Why must drivers slow down early and prepare to stop whenever spotting a pedestrian walking along a street or rural lane carrying a white cane (Vit käpp), even far from any pedestrian crossing?',
    o: [
      'A white cane identifies plain-clothes police officers on patrol',
      'A white cane signals blindness or severe visual impairment; you cannot rely on eye contact, and near-silent EVs are especially hard for blind pedestrians to hear — give wide margin and low speed so you never strike or startle them',
      'A white cane is merely an ordinary walking stick for elderly hikers',
      'Blind pedestrians are legally barred from walking along roads',
    ],
    e: 'International cane markings: solid white cane = blind/severely visually impaired; white cane with red bands = deafblind (neither sees nor hears your car or horn!).',
  },
  q737: {
    p: '[Scenario] High winds have blown half a large tree branch into your lane on a straight stretch of forest road. You signal left, slow down, steer safely past it across the dashed line, and see clear road ahead. Beyond continuing your journey, what civic safety step should you take?',
    o: [
      'Ignore it and drive off — drivers behind will dodge it themselves',
      'Stop only if a wide, safe roadside spot is available ahead (never in a bend!), and call Trafikverket\'s road-fault hotline (or 112 if it poses an immediate fatal high-speed hazard) to report the location so crews clear it promptly; only move tiny debris yourself if speed and sightlines make it 100% safe',
      'Reverse 1 km dragging the branch behind your car',
      'Film a social-media clip and drive on without reporting it',
    ],
    e: 'Reporting dangerous road debris (fallen trees, spilled cargo, metal blocks) to 112 or Trafikverket (0771-921 921) protects every driver arriving after dark.',
  },
  q738: {
    p: 'If your automatic car is fitted with Electronic Stability Control (ESC / Antisladdsystem), does it allow you to take an icy bend faster without sliding off the road than a car without ESC?',
    o: [
      'Yes — ESC lets you grip through an icy hairpin at 90 km/h',
      'No! ESC can brake individual wheels to correct minor yaw skids, but it can never create grip beyond the physical friction limit between tyres and ice — enter an icy bend above its physical limit and the car still slides off',
      'ESC automatically halves your stopping distance',
      'You should hold the button to turn ESC off in winter for more fun',
    ],
    e: 'Electronics cannot break Newton\'s laws of physics. Never disable ESC during normal driving (at most brief traction-control reduction is occasionally used only to rock free from deep snow at crawl speed).',
  },
  q739: {
    p: '[Scenario] Driving your electric SUV at 80 km/h on a rural road, you see a car far ahead brake suddenly and activate its four-way hazard lights right in the straight carriageway. You cannot see what caused it. What connected sequence of actions should you take right away?',
    o: [
      'Swerve immediately into the oncoming lane at 80 km/h to pass and look',
      'Brake firmly and smoothly to stop safely with plenty of margin behind the stopped car, turn on your own hazard warning lights to alert traffic behind you (especially heavy lorries!), and check your mirrors for rear-end space',
      'Pull right up 50 cm behind its rear bumper',
      'Keep 80 km/h until 20 metres away, then brake hard',
    ],
    e: 'Chain-reaction pileup prevention: spot sudden braking + hazard lights ahead → brake early leaving stopping space AND switch on your own hazard lights to warn drivers behind.',
  },
  q740: {
    p: 'At a serious crash scene, when is it justified to move an unconscious occupant who may have neck or spinal injuries out of a wrecked car before paramedics arrive?',
    o: [
      'Immediately pull all injured occupants out onto the tarmac after every collision',
      'Do not move suspected spinal-injury casualties unnecessarily; ONLY pull them out immediately (supporting the neck as best possible) if extreme life-threatening danger exists — such as fire, heavy smoke, risk of explosion, submerging water, or unavoidable secondary high-speed impact (L – Livsfarligt läge first)',
      'Move them straight away simply so traffic can flow past faster',
      'Remove all their heavy winter coats first while waiting for the ambulance',
    ],
    e: 'L-ABC priority 1: protect life in immediate lethal danger (fire/drowning/imminent secondary crash) even with spinal risk; otherwise leave them undisturbed, check/open airways, and await ambulance spinal immobilisation.',
  },
  q741: {
    p: 'Why do so many collisions occur directly alongside workers inside signed roadworks zones (Varning för vägarbete, A20)?',
    o: [
      'Because road workers deliberately step out into traffic',
      'Drivers ignore temporary 30 or 50 km/h roadwork limits, fail to anticipate sudden construction machinery movements, loose gravel skids, and narrow shifted lanes — strictly obeying roadwork limits protects workers standing half a metre from traffic',
      'Because concrete roadwork surfaces have twice the grip of asphalt',
      'Because traffic signals at roadworks have no legal force',
    ],
    e: 'Trafikverket emphasises "Sänk farten vid vägarbete" because maintenance crews work just centimetres away from live traffic lanes.',
  },
  q742: {
    p: '[Scenario] Driving at 70 km/h along a winding forest road, an oncoming car cuts the corner across the centre line directly into your lane, leaving just half a second before impact. Which steering direction is safest?',
    o: [
      'Steer left into the empty oncoming lane to dodge around it',
      'Brake with maximum force to cut impact speed while steering toward YOUR OWN right-hand verge/bank — never steer left into the oncoming lane, where the other driver\'s reflex will likely steer right back into you for a high-speed head-on crash',
      'Close your eyes and let go of the steering wheel',
      'Shift abruptly into Reverse',
    ],
    e: 'Golden rule to avoid head-on collisions: Sänk farten och håll till höger (brake hard and keep right — never steer into the oncoming lane).',
  },
  q743: {
    p: 'What is "brake fade" (Bromsfading / Överhettade bromsar), when is it most likely to occur, and how do you prevent it in an automatic car?',
    o: [
      'It occurs when starting a car at −30°C in northern Sweden',
      'It happens on long steep mountain/valley descents if you ride the foot brake continuously for kilometres — overheating discs and boiling brake fluid until braking power collapses! In an automatic car, select B, L, or manual low gears for engine/regenerative braking and apply firm intermittent foot braking only as needed',
      'It occurs during stop-and-go city congestion',
      'It is caused by fitting brand-new winter tyres',
    ],
    e: 'Never "ride" the foot brake down long steep hills. Engage B/L/low gear for engine braking or regen, and use short firm brake pulses separated by cool-off intervals.',
  },
  q744: {
    p: 'When driving an automatic car fitted with modern Level-2 assistance systems (Lane Keeping Assist, Adaptive Cruise Control, AEB), which belief is dangerously mistaken?',
    o: [
      'Understanding sensor/weather limits and keeping hands on the wheel ready to intervene',
      'Assuming ACC + Lane Keeping equals self-driving "Autopilot" so you can check your phone or close your eyes — under Swedish law, the driver remains 100% legally responsible at all times',
      'Switching off cruise control manually in snow, ice, or heavy rain',
      'Still turning your head to check blind spots before turning or changing lanes',
    ],
    e: 'All standard production passenger cars sold today are Level-2 assistance only; taking hands off the wheel or looking at a phone remains unlawful and leaves full legal liability on the driver.',
  },
  q745: {
    p: '[Scenario] In rain on a two-way city street, a white car ahead slows to a stop on the right and its front-left door cracks half open without anyone stepping out yet. At the same instant, a young boy on a bicycle is wobbling along the right pavement nearby. How should you pass?',
    o: [
      'Slow only to 50 km/h and squeeze 20 cm past the half-open door',
      'Slow down drastically — ready to stop completely — monitor oncoming traffic so you can leave generous open-door clearance to the left while staying laser-focused on the wobbling child cyclist who could swerve into the road at any second',
      'Hold the horn down so the white car closes its door',
      'Swerve into the left lane and accelerate past at 70 km/h',
    ],
    e: 'Compounded hazards (door likely to swing wide + wobbling child cyclist + wet tarmac) demand slowing right down for the worst combined scenario.',
  },
  q746: {
    p: 'On a freezing winter morning, is it legal to drive if your windscreen is scraped clear, yet your right wing mirror is iced over and the rear window is completely buried in snow?',
    o: [
      'Yes — as long as the windscreen is clear, icy side windows and wing mirrors do not matter',
      'Strictly illegal! Before moving off you must clear ice, frost, and mist from the windscreen, both front side windows, and BOTH wing mirrors (Fri sikt). If the rear window is blocked by snow or cargo, clear external mirrors on both sides are doubly mandatory',
      'Legal as long as you turn the cabin heater on to melt it while driving',
      'Clearing only a small patch directly in front of the driver is enough',
    ],
    e: 'Police enforce winter "Fri sikt" rules strictly: driving with only a small "peephole" scraped clear (Titthålskörning) leads to heavy fines and possible licence review.',
  },
  q747: {
    p: 'When driving at night on dipped headlights, which clothing colour disappears into dark wet asphalt fastest and is hardest for drivers to spot?',
    o: [
      'Fluorescent yellow-green',
      'Pure white',
      'Dark black, navy blue, or dark brown',
      'Bright orange',
    ],
    e: 'Dark black/navy/grey clothing has virtually zero contrast against wet black tarmac, often becoming visible only ~20–30 metres away on dipped beam.',
  },
  q748: {
    p: '[Scenario] On a snowy rural road, you spot a deep slush-filled pothole (Potthål) only 20 metres ahead with oncoming traffic preventing you from swerving around it. To reduce the chance of a tyre blowout or bent rim, how should you manage the brake pedal at impact?',
    o: [
      'Keep pressing the brake pedal hard to the floor all the way through the hole',
      'Brake firmly BEFORE reaching the pothole to shed speed, then release the brake pedal for the split second your wheels roll into the pothole — letting the front suspension decompress and ride over the edge instead of slamming nose-heavy into it',
      'Accelerate hard right before the hole to fly over it',
      'Swerve left into oncoming traffic to avoid it',
    ],
    e: 'Classic suspension-saving technique: brake before the pothole (or speed bump / Gupp), then release the brake just as the tyres drop in so the suspension has travel to absorb the shock.',
  },
  q749: {
    p: 'Why is riding in the front passenger seat with your feet propped up on the dashboard (Instrumentbräda) potentially fatal or crippling even in a moderate collision?',
    o: [
      'Because shoe odours contaminate the cabin air filter',
      'The front passenger airbag sits directly inside the dashboard and fires rearward/downward at ~300 km/h — slamming raised legs straight back into your own face, skull, pelvis, and spine',
      'It only blocks your view of the right wing mirror',
      'It merely creases the leather trim slightly',
    ],
    e: 'Remind every front passenger to keep both feet flat on the floor and avoid overly reclined backrests (which cause "submarining" under the lap belt in a crash).',
  },
  q750: {
    p: '[Scenario] Driving an automatic car towing a trailer across a windy viaduct, crosswinds start making the trailer sway back and forth (Släpvagnspendling). Should you stamp on the accelerator to "pull it straight", or brake violently — and what is the right action?',
    o: [
      'Floor the accelerator to pull the trailer straight',
      'Do NOT accelerate and do NOT saw at the steering wheel (which amplifies resonance)! Hold the wheel steady, ease smoothly off the accelerator — or apply brief firm steady braking to drop below the sway speed (modern TSA trailer-stability systems also assist) — then pull over safely and shift heavy cargo slightly forward',
      'Shift immediately into Neutral (N)',
      'Open all doors to increase air drag',
    ],
    e: 'Never accelerate out of trailer oscillation (sway grows exponentially with speed!). Steady steering + easing off / firm controlled speed reduction kills the resonance, then rebalance trailer load forward.',
  },
  q751: {
    p: 'Why must you NOT use standard cruise control (Farthållare) in heavy fog, torrential rain, snowstorms, or icy conditions?',
    o: [
      'Cruise control automatically turns headlights off in fog',
      'Cruise control dulls speed perception and takes your foot off immediate pedal readiness; worse, if tyres aquaplane or hit black ice, the computer keeps applying throttle and can spin the drive wheels into an instant skid',
      'Swedish law bans cruise control on all motorways',
      'Cruise control overheats the brake pads instantly',
    ],
    e: 'Use Farthållare only on dry roads with clear visibility and smooth traffic; keep direct right-foot control in rain, snow, ice, or fog.',
  },
  q752: {
    p: 'If the accelerator pedal suddenly jams at full throttle while driving at motorway speed (for example trapped under a slipped floor mat), what is the quickest, safest emergency sequence?',
    o: [
      'Immediately pull out the key or switch ignition completely off to lock the steering',
      'Keep both hands gripping the steering wheel, press the brake pedal down firmly with full force (brakes overpower the engine), push the automatic gear selector straight into Neutral (N) — which is safe while moving and disconnects engine drive! — then brake smoothly onto the hard shoulder',
      'Reach down under the steering column with both hands to pull the pedal free while looking away',
      'Jam the selector directly into P or R while driving',
    ],
    e: 'Life-saving automatic emergency drill: hold course + stand on the brake + shift straight into N (cuts power immediately). Never switch off ignition completely while moving (you lose power steering and risk steering lock!).',
  },
  q753: {
    p: '[Scenario] Just exiting a sharp left bend on a forest road, you see a broken-down lorry on the verge with hazard lights flashing and its driver in a hi-vis vest waving — with no warning triangle set out yet. How should you drive past?',
    o: [
      'Since the lorry is on the verge, carry on past at 80 km/h',
      'Slow down right away to a speed where you can stop easily, signal left if oncoming lanes are clear, give wide lateral berth around the lorry (watching closely for fallen debris, wildlife, or people stepping out), and stop safely if appropriate to check if 112 help is needed',
      'Sound two long blasts on your horn to stop the driver waving',
      'Squeeze closely past the lorry\'s right rear corner',
    ],
    e: 'Passing a breakdown requires low speed and generous clearance for people moving around the vehicle before a warning triangle is in place.',
  },
  q754: {
    p: 'What is the true relationship between frontal airbags (Krockkudde) and 3-point seat belts (Bilbälte)? What happens if someone deliberately drives unbuckled relying on the airbag?',
    o: [
      'With modern airbags, seat belts are no longer necessary',
      'An airbag is only a Supplemental Restraint System (SRS) supporting the seat belt! Without a seat belt, crash momentum flings the unrestrained body straight into the exploding ~300 km/h airbag, causing lethal neck or head trauma instead of cushioning',
      'Unbuckled occupants trigger a gentler, slower airbag deployment',
      'The two systems work completely independently',
    ],
    e: 'SRS stands for Supplemental Restraint System — always secondary to wearing a properly fitted seat belt.',
  },
  q755: {
    p: 'Why should you keep an extra generous gap and overtake especially carefully around tankers or lorries displaying an orange rectangular plate with black numbers (Farligt gods-skylt)?',
    o: [
      'The orange numbered plate indicates a milk tanker',
      'The orange rectangular ADR plate marks dangerous goods (flammable, toxic, or explosive cargo such as petrol or chemicals)! High centres of gravity increase rollover risk on bends, and collisions carry severe fire, toxic spill, or blast hazards',
      'Such lorries are capped at 20 km/h everywhere',
      'Dangerous-goods lorries have no brakes',
    ],
    e: 'Orange ADR hazard plates display hazard ID above (e.g. 33 = highly flammable liquid) and UN substance code below (e.g. 1203 = petrol). Keep extra space and patience.',
  },
  q756: {
    p: '[Scenario] On a rainy shopping trip with a 3-year-old toddler and an elderly parent, you park in an underground car park next to another SUV. Who should exit first to prevent the toddler from darting into reversing car-park traffic?',
    o: [
      'Let the 3-year-old open the rear door and run ahead first',
      'An adult checks the aisle for moving/reversing cars, steps out first, stands beside the child\'s door, and only then unbuckles the child seat and holds the child\'s hand firmly (also keep rear child locks / Barnlås engaged so toddlers cannot fling doors open themselves!)',
      'Have the grandmother wait inside while the toddler runs to the mall entrance alone',
      'Honk so every car in the car park stops moving',
    ],
    e: 'Car parks have high blind-spot reversing risks for small children. Use rear Barnlås child locks and always exit adult-first before unbuckling toddlers.',
  },
  q757: {
    p: 'At night or in winter spray, your wipers smear rain across the outside of the windscreen into a blinding hazy film instead of wiping clean. Which component most likely needs replacing?',
    o: [
      'Headlight bulbs',
      'Worn, hardened, or contaminated wiper blades (Torkarblad)! Smearing film turns oncoming headlights into an opaque curtain of glare — clean or replace the wiper blades promptly',
      'Tyre valve caps',
      'Automatic transmission fluid',
    ],
    e: 'Nordic rain and road-salt grit degrade wiper rubber quickly (annual replacement is good practice) — streaky wipers destroy night vision against oncoming headlights.',
  },
  q758: {
    p: 'Besides poor wiping, what hidden safety hazard arises if wet autumn leaves pile up in the plenum trough beneath the windscreen wipers?',
    o: [
      'Leaves make cabin heating smell pleasant',
      'Soggy leaves clog the water drains, causing rainwater to back up into the cabin heater blower or short circuits — suddenly fogging up the entire inside of the windscreen while driving! Clear leaf debris during regular checks',
      'Leaves make the engine burn fuel faster',
      'Leaves jam the automatic gear lever',
    ],
    e: 'A quick autumn check clearing leaves from the windscreen base keeps demister airflow dry and prevents sudden interior misting.',
  },
  q759: {
    p: '[Scenario] On a bright sunny winter afternoon with dazzling snow glare, you wear polarised sunglasses while approaching an 800-metre dimly lit motorway tunnel. What should you do in the last 100 metres before entering the tunnel portal?',
    o: [
      'Keep the dark sunglasses on throughout the tunnel',
      'Safely remove your sunglasses before entering, make sure dipped headlights (Halvljus) plus tail lights are switched on, and ease off slightly to give your eyes a moment to adjust to the sudden "black-hole" darkness inside the entrance',
      'Switch on high beams inside the tunnel right away',
      'Sound your horn continuously into the tunnel',
    ],
    e: 'Going from bright snow glare into a dark tunnel causes temporary light-to-dark adaptation blindness ("black-hole effect") — take off sunglasses early and verify dipped beams.',
  },
  q760: {
    p: 'Driving at night with high beams along a divided motorway with a central barrier, you meet an oncoming car — or a tall heavy lorry — on the opposite carriageway. When must you still dip your headlights?',
    o: [
      'Never — a central motorway barrier eliminates any need to dip high beams',
      'Whenever the central barrier fails to shield your beam from oncoming drivers\' eyes! Because heavy lorry cabs sit ~1 metre above low barriers and guardrails, you MUST still dip to Halvljus for oncoming lorries (and wherever anti-glare screens are absent)',
      'High beams are banned everywhere on motorways at night',
      'Switch off only the left-side high beam',
    ],
    e: 'Key night motorway rule: high lorry cabs (2.5–3 m high) sit above standard central crash barriers, so you still must dip high beams unless tall anti-glare fencing blocks the light.',
  },
  q761: {
    p: 'When stopping to assist after a breakdown and setting out a warning triangle, which action is dangerously WRONG?',
    o: [
      'Wearing a high-visibility vest and walking carefully along the roadside facing oncoming traffic',
      'Placing the triangle upright far enough behind the car (approx. 50–100+ m depending on speed, or before a bend/crest if broken down just beyond it)',
      'Standing inside the live motorway carriageway with your back to speeding traffic while assembling the triangle, or placing it just 2 metres behind the bumper',
      'Checking safety and turning on hazard warning lights plus parking lights',
    ],
    e: 'Assemble the warning triangle inside the car first, put on a hi-vis vest, exit on the safe kerb/barrier side, and walk well back facing traffic — never stand in a live lane with your back turned.',
  },
  q762: {
    p: '[Scenario] On a snowy 60 km/h road with snow covering the kerbs, you see an elderly pedestrian ahead holding an extendable retractable dog leash while their dog trots out toward the middle of your lane. What is the right judgment?',
    o: [
      'Since the owner is holding the leash, accelerate past assuming they will pull the dog back',
      'Retractable leads (Flexikoppel) often jam in snow/ice, thin black cords are nearly invisible, and a sudden tug can pull the elderly owner down or let the dog dart under your wheels — slow right down and stop to let both clear safely',
      'Honk twice to scare the dog back',
      'Swerve into the left lane and speed past',
    ],
    e: 'Never gamble on retractable dog leashes stopping a pet near the road — slow down early and yield safely.',
  },
  q763: {
    p: 'Can Brake Assist (BA) and Autonomous Emergency Braking (AEB) replace the driver pressing the brake pedal?',
    o: [
      'Yes — AEB fully replaces driver braking in modern cars',
      'No! AEB is strictly a last-resort backup safety net (and often fails or brakes too late when sensors are caked in snow/slush, at night against dark objects, for crossing cyclists, or on sheer ice). Drivers must always stay alert and brake early themselves',
      'AEB only operates while reversing',
      'Once AEB activates, the car is written off',
    ],
    e: 'Driver assistance is only a fallback safety net — never hand over braking responsibility to AEB.',
  },
  q764: {
    p: 'What does Trafikverket\'s principle "Visibility buys time, time buys safety" (Sikt ger tid, tid ger säkerhet) mean for rural and forest driving?',
    o: [
      'Drivers with good eyesight may safely drive 150 km/h',
      'Looking 200+ metres ahead, keeping glass/mirrors spotless, and using high beams correctly gives you extra seconds to spot hazards early, allowing gentle smooth braking instead of panic stops or skids',
      'Always wearing a watch on your left wrist',
      'It only applies to long-haul lorry drivers',
    ],
    e: 'Core Trafikverket philosophy for both theory and practical tests: Tidig upptäckt och god handlingsberedskap (early detection + early readiness).',
  },
  q765: {
    p: '[Scenario] Driving in heavy snow inside a two-lane roundabout, you signal right to exit and suddenly spot a pedestrian slipping and nearly falling on the snow-covered zebra crossing just outside the exit, while another car follows closely behind you inside the circle. What must you do?',
    o: [
      'Accelerate past the slipping pedestrian out of fear the car behind will hit you',
      'Yielding to pedestrians on the crossing always comes first! Signal early, apply smooth progressive braking to stop safely short of the crossing (avoiding sliding onto the pedestrian), and flash hazard lights briefly if needed to warn the following car',
      'Honk at the pedestrian to get up quickly',
      'Reverse back inside the roundabout at the exit',
    ],
    e: 'A pedestrian falling on snow in front of a roundabout exit is extreme danger: smooth early braking plus hazard-light warning protects both the pedestrian and prevents a rear-end shunt.',
  },
  q766: {
    p: 'What should a new driver do if they experience starburst glare or blurred vision around oncoming headlights at dusk or night (mild night myopia or astigmatism)?',
    o: [
      'Wear dark sunglasses at night to eliminate headlight glare',
      'Visit an optician (Optiker) to check for uncorrected astigmatism (Brytningsfel) or night myopia and wear anti-reflective prescription glasses; also lower speed or avoid demanding night drives until vision is corrected',
      'Leave high beams on permanently so you can see clearly',
      'Keep the interior dome light switched on while driving',
    ],
    e: 'Uncorrected mild astigmatism often goes unnoticed by day yet causes blinding halos in wet night traffic — proper glasses plus clean inside/outside windscreen surfaces dramatically improve night vision.',
  },
  q767: {
    p: 'On a frosty −10°C morning before a rush to the airport, what is the lawful, safe, and glass-safe procedure for clearing an iced-over car?',
    o: [
      'Scrape a phone-sized peephole in front of the driver and let the heater thaw the rest en route',
      'Start 5–10 minutes early (or preheat an EV/PHEV remotely), use a proper snow brush and plastic ice scraper (Isskrapa) to completely clear the windscreen, rear window, all front side windows, both wing mirrors, roof snow, and lights BEFORE setting off (without idling a petrol/diesel engine > 1 minute while scraping)',
      'Pour boiling water from a kettle straight onto the −10°C windscreen',
      'Simply turn on the wipers to hack through thick frost',
    ],
    e: 'Classic winter triple rule: never pour hot water on frozen glass (thermal shatter!), never idle longer than 1 minute while scraping, and clear all vision windows, mirrors, lights, and roof snow before driving.',
  },
  q768: {
    p: '[Scenario] Driving on a clear sunny rural road, you spot a dense wall of white mist drifting off a lake across the road 300 metres ahead (a localised fog bank). With 150 metres left before entering the mist, what must you adjust right now?',
    o: [
      'Enter the fog at full speed first, then brake hard and turn on high beams inside it',
      'Brake smoothly to a safe visibility-appropriate speed BEFORE entering the fog bank, switch high beams down to dipped beam (or front fog + position lights in extreme whiteout, plus rear fog light only while visibility stays critically poor), and never enter blindly at highway speed',
      'Speed up to 120 km/h to burst through the mist in one second',
      'Switch off all exterior lights',
    ],
    e: 'Localised fog banks (Dimbankar) near lakes, marshes, and valleys often conceal stationary queues inside a 20 m visibility wall — always shed speed BEFORE entering the fog.',
  },
  q769: {
    p: 'If a cyclist or e-scooter rider rides at night with zero lights or reflectors, is the cyclist breaking the law — and what does that mean for a car driver\'s legal responsibility?',
    o: [
      'Because the cyclist broke lighting law, a car driver bears zero duty of care if hitting them',
      'Yes, riding unlit at night violates bicycle lighting laws; however, a car driver NEVER gains immunity — you remain fully obligated to scan carefully, lower speed where dark/tight, and do everything possible to avoid a collision',
      'You may honk and force unlit cyclists off the tarmac',
      'Swedish law allows bicycles to ride unlit in the dark',
    ],
    e: 'Another road user breaking rules never excuses a motorist from the overarching duty under Trafikförordningen 2 kap. 1 § to prevent collisions.',
  },
  q770: {
    p: 'Approaching a police car parked at the roadside with blue beacons flashing and two officers standing beside it (not signalling you to stop), how should you drive past?',
    o: [
      'Speed past quickly so you are not checked',
      'Slow down noticeably well ahead, check mirrors/oncoming lanes to move cleanly left for maximum lateral clearance while passing cautiously, and stay alert for any hand signals',
      'Brake hard right behind the police car to ask what happened',
      'Shine high beams onto the police car to inspect the scene',
    ],
    e: 'Slowing down and giving wide berth to roadside blue-light personnel (Blåljuspersonal) is a fundamental Swedish safety standard.',
  },
  q771: {
    p: 'If you pass your test for a Swedish Category B licence with code 78 (Villkor 78, automatic only), driving which of these vehicles on public roads constitutes unlawful driving (Olovlig körning)?',
    o: [
      'A 2,600 kg gross-weight pure electric automatic SUV',
      'A 2,400 kg plug-in hybrid estate with no clutch pedal',
      'A 1,400 kg 5-speed manual hatchback fitted with a clutch pedal',
      'A 3,200 kg automatic light goods van',
    ],
    e: 'Any vehicle fitted with a manual clutch pedal is strictly forbidden under Villkor 78; the other three clutchless vehicles up to 3,500 kg gross weight are completely legal.',
  },
  q772: {
    p: 'If a Villkor 78 automatic-licence holder later decides to remove code 78 (for non-medical reasons) so they can drive manual cars, what is required?',
    o: [
      'New medical exam + new Körkortstillstånd + retake Risk 1 & Risk 2 + retake theory + retake driving test',
      'Simply book and pass one practical driving test (Körprov) in a manual car at Trafikverket — no new learner permit, no risk courses, and no theory test retake required',
      'Pay an administrative fee at Transportstyrelsen to print a new card without 78',
      'Wait until the 2-year probation period ends before booking a manual test',
    ],
    e: 'You can book a manual practical driving test anytime (even during your 2-year Prövotid) without retaking the theory exam.',
  },
  q773: {
    p: '[Scenario] During private practice driving (Privat övningskörning) in an automatic car, your 50-year-old father (25 years of full unrestricted B-licence experience) sits beside you displaying the green plate. He never applied to Transportstyrelsen for supervisor approval (Handledare) because neighbours told him the supervisor course was abolished from August 2026. Is this legal?',
    o: [
      'Completely legal — since August 2026 no Transportstyrelsen application is required to supervise',
      'Serious offence (unlawful driving / Olovlig körning)! What ended on 1 August 2026 was the mandatory classroom supervisor course (Handledarkurs) — official Transportstyrelsen supervisor approval (Godkänd handledare) AND a valid learner permit (Körkortstillstånd) remain 100% mandatory!',
      'Legal because your father has driven for over 20 years',
      'Practising in an automatic car never requires Transportstyrelsen approval',
    ],
    e: 'Critical 2026 rule trap: removing the mandatory Handledarkurs did NOT remove the legal requirement for official Handledartillstånd approval and Körkortstillstånd!',
  },
  q774: {
    p: 'What are the official Swedish age thresholds for starting legal private Category B practice driving (Övningskörning) and for taking the official Trafikverket B theory and practical tests?',
    o: [
      '15 years to start practising; 17 years for the official B tests',
      '16 years to begin legal supervised practice driving (with valid Körkortstillstånd and approved supervisor); 18 years to take the official B theory test (Kunskapsprov) and practical test (Körprov)',
      'You must wait until 18 before practising on public roads at all',
      '16 years for the theory test; 18 years for the practical test',
    ],
    e: 'Two key ages: 16 to start practising B driving (with valid permit and approved Handledare), and 18 to sit the official B theory and driving exams (with Risk 1 & Risk 2 completed).',
  },
  q775: {
    p: '[Scenario] Driving a modern automatic hybrid downhill toward a bend, you accidentally shove the gear selector from D into P or R while still moving. Even though electronics may block it, what catastrophic damage or crash risk occurs if engaged while moving?',
    o: [
      'P automatically activates smooth downhill cruise control',
      'Engaging P while rolling snaps the gearbox parking pawl and locks the drive wheels violently; engaging R shears gearbox internals or spins drive wheels backward into total loss of control! For downhill speed control while moving, only use B / L / S or manual downshift (M−) plus foot brakes',
      'Selecting R while rolling is a recognised auxiliary downhill brake',
      'Selecting P while driving charges an EV battery rapidly',
    ],
    e: 'Only ever select P (Park) or R (Reverse) once the car is at a dead 0 km/h standstill with your foot firmly on the brake pedal.',
  },
  q776: {
    p: 'When charging a battery electric vehicle (Elbil) at a Swedish public DC fast charger, around what state of charge (SOC) does charging speed drop sharply — making it best for battery health and charger etiquette to unplug and move on?',
    o: [
      'DC fast charging stays at peak power all the way from 0% to 100%',
      'Around 80% SOC, battery management sharply tapers DC fast-charging power to protect lithium cells (charging 80%→100% can take almost as long as 20%→80%) — unplugging around 80% on trips protects the battery and frees the charger for queued drivers',
      'Always drain the battery completely to 0% before towing it to a charger',
      'EVs must never be plugged in during rain or snow',
    ],
    e: 'Good EV fast-charging etiquette and battery care: DC fast-charge to ~80%, use AC charging up to 80–90% daily (100% mainly just before long trips), and vacate charging bays promptly once finished.',
  },
  q777: {
    p: 'During Sweden\'s statutory winter-tyre period (1 December – 31 March), suppose on 10 February it has been +10°C for a week and every road and verge is bone-dry with zero snow, ice, slush, or frost (no Vinterväglag). Strictly under the wording of the law, are winter tyres required that exact dry day?',
    o: [
      'Yes — winter tyres are mandatory every single day 1 Dec–31 Mar regardless of weather',
      'The law mandates winter tyres from 1 Dec to 31 Mar "when winter road conditions (Vinterväglag) exist" — defined as snow, ice, slush, or frost on ANY part of the road or hard shoulder (Vägren)! Because localised frost can appear overnight anywhere in winter, switching back to summer tyres in February is unsafe in practice',
      'Vinterväglag only counts during active blizzards',
      'Frost on the hard shoulder does not count unless the centre lane is frozen',
    ],
    e: 'Police determine Vinterväglag on site: snow, ice, slush (Snömodd), or frost (Frost) anywhere on the roadway or hard shoulder (Vägren) counts as winter conditions.',
  },
  q778: {
    p: 'If your car is fitted with studded winter tyres (Dubbdäck) and you tow a trailer in winter road conditions, may the trailer use friction/studless winter tyres (Friktionsdäck) — and what about the reverse case?',
    o: [
      'Any mix is allowed — studded car + studless trailer is safest',
      'Studded car + studless trailer in winter conditions is strictly ILLEGAL! When a towing vehicle runs studded tyres in winter road conditions, the trailer MUST also fit studded tyres (otherwise the trailer has poorer ice grip and can jackknife into the car under braking!). Conversely, a studless-winter-tyre car may tow a trailer with either studless or studded tyres',
      'Trailers never require winter tyres',
      'Trailers ≤ 750 kg are always exempt from studded-tyre matching',
    ],
    e: 'Classic heavy-hitter rule: studded car + winter conditions → trailer MUST be studded! Studless car → trailer may be studless or studded (never let the trailer grip worse than the towing car!).',
  },
  q779: {
    p: 'When measuring tyre tread depth, which part of the tyre must you measure and which value determines legality?',
    o: [
      'Measure the single deepest groove and take the maximum',
      'Measure at the most worn spot across the main water-clearing tread grooves (Huvudmönster, usually inside the central ~3/4 of the tread where 1.6 mm TWI wear bars sit) — if ANY point in the main grooves falls below the legal minimum (3 mm winter / 1.6 mm summer), the tyre is illegal',
      'Measure only the front-left tyre',
      'Measure only the thickness of the tyre sidewall rubber',
    ],
    e: 'The weakest-spot rule applies: inspect the main drainage grooves around the whole circumference and check the moulded 1.6 mm Tread Wear Indicators (TWI).',
  },
  q780: {
    p: '[Scenario] You hitch a borrowed light trailer to your automatic car and plug in the electrics. Immediately your right indicator starts blinking twice as fast as normal, and checking the back reveals the trailer\'s right indicator is completely dead. Can you drive off anyway?',
    o: [
      'Rapid blinking simply means extra-bright trailer bulbs — safe to drive',
      'Rapid blinking (Snabb blinkning) is the built-in circuit fault warning indicating a blown bulb or poor pin contact! Driving with defective trailer lights is illegal — clean/reseat the 7- or 13-pin plug or replace the dead bulb before leaving',
      'As long as the car\'s own indicators work, a dead trailer indicator is legal',
      'Simply turn on hazard lights for the whole trip instead',
    ],
    e: 'Key Säkerhetskontroll diagnostic clue: double-speed indicator clicking signals an open circuit / blown bulb on that side due to lower electrical load.',
  },
  q781: {
    p: 'Your car\'s registration certificate (Registreringsbevis) lists: Tjänstevikt = 1,650 kg, Totalvikt = 2,200 kg, Max släpvagnsvikt = 1,500 kg. You hold an ordinary Category B licence (not B96 or BE). What is the maximum Totalvikt of a braked trailer you can legally tow with this car?',
    o: [
      '1,500 kg, because Max släpvagnsvikt says 1,500 kg',
      '1,300 kg! Although the car is mechanically rated for 1,500 kg, your ordinary Category B licence caps combined Totalvikt at 3,500 kg: 3,500 − 2,200 = 1,300 kg (towing a 1,500 kg Totalvikt trailer here requires B96 or BE)',
      '750 kg',
      '2,050 kg',
    ],
    e: 'Always satisfy BOTH limits simultaneously (take the lower of the two): licence cap (3,500 − car Totalvikt = 1,300 kg) vs vehicle tow rating (1,500 kg) → max legal trailer Totalvikt on B = 1,300 kg.',
  },
  q782: {
    p: 'If you fit a towbar-mounted bicycle rack (Cykelhållare på dragkrok) carrying two bikes, what rules govern vertical towball load (Kultryck), number plate, and tail-light visibility?',
    o: [
      'As long as the rack clamps tightly onto the ball, covering lights and the plate is legal',
      'Combined weight (rack + bikes) must not exceed the car\'s max vertical ball load (Max kultryck, typically 50–75 kg); if bikes obscure any tail light, brake light, indicator, or rear plate, you must use a rack with full repeater lights and an official Extra registreringsskylt ordered from Transportstyrelsen',
      'You may write your registration number on cardboard with a marker pen',
      'Turning on hazard lights legally substitutes for obscured brake lights',
    ],
    e: 'Hand-drawn cardboard plates are illegal — always order an official reflective Extra registreringsskylt from Transportstyrelsen for towbar racks that cover your rear plate.',
  },
  q783: {
    p: 'How can you quickly verify a vehicle\'s roadworthiness inspection deadline (Besiktningsperiod), tax/active status (Påställd), and max towing limits in Sweden?',
    o: [
      'You must queue in person at a police station',
      'Enter the 6-character registration number free anytime on Transportstyrelsen\'s website (Fordonsuppgifter) or official Mina fordon app for instant public vehicle data',
      'Only by calling the original car dealership',
      'Check the round paper tax disc in the top-left corner of the windscreen (abolished in Sweden!)',
    ],
    e: 'Sweden abolished windscreen tax/inspection stickers (Skattemärke) back in 2010 — always check live status in seconds via Transportstyrelsen\'s Mina fordon app before buying or borrowing any car.',
  },
  q784: {
    p: 'Accelerating an automatic petrol car from 0 to 70 km/h along a straight road, which throttle technique best matches Eco-driving?',
    o: [
      'Creep up to 70 km/h as gently as possible taking 40 seconds',
      'Neither stamp full-throttle kickdown nor crawl forever in low gears: accelerate briskly yet smoothly with moderate throttle so the automatic gearbox shifts cleanly up into high gears, then ease slightly off the pedal to cruise',
      'Shift back and forth between D and N while accelerating',
      'Floor it to 100 km/h and brake hard back down to 70 km/h',
    ],
    e: 'Eco-driving principle: "Bestämd men mjuk acceleration" (decisive yet smooth acceleration) to reach efficient high cruising gears quickly rather than lugging in low gears.',
  },
  q785: {
    p: 'Regarding climate change, what is the natural greenhouse effect (Växthuseffekten), and why does burning fossil fuels in cars disrupt it?',
    o: [
      'The greenhouse effect is purely harmful — without it Earth would be +100°C',
      'The natural greenhouse effect keeps Earth habitable at around +15°C instead of −18°C; burning fossil petrol/diesel releases ancient carbon into the atmosphere as net extra CO₂, trapping excess heat (enhanced greenhouse effect) and driving global warming and glacier melt',
      'It occurs only in the sky above industrial cities',
      'Charging an EV on wind power adds the exact same fossil greenhouse emissions',
    ],
    e: 'Distinguish the beneficial natural greenhouse effect from the destructive human-driven enhanced greenhouse effect (Förstärkt växthuseffekt).',
  },
  q786: {
    p: 'What is ground-level ozone (Marknära ozon), and why are nitrogen oxides (NOx) and hydrocarbons (HC) from car exhaust especially problematic in sunny summer weather?',
    o: [
      'Ground-level ozone is the protective upper-atmosphere ozone layer — the more the better',
      'While high stratospheric ozone shields against UV radiation, vehicle emissions (NOx + HC) react under strong summer sunlight near the ground to form toxic ground-level ozone (Marknära ozon), which damages human lungs, crops, and forests',
      'Ground-level ozone forms only at −20°C in winter',
      'Catalytic converters spray ozone directly out of the tailpipe',
    ],
    e: 'High up = protective ozone; at street level (NOx + HC + sunlight) = toxic photochemical smog / ground-level ozone (Marknära ozon).',
  },
  q787: {
    p: '[Scenario] Driving in Södermalm, Stockholm, you reach Hornsgatan marked "Miljözon Klass 2" in a friend\'s borrowed 2010 Euro 4 petrol automatic car. You only want to drive 400 m west along Hornsgatan to pick someone up at the metro. Is this permitted?',
    o: [
      'Yes — all 2010 petrol cars comply with Miljözon Klass 2',
      'Illegal! Environmental Zone Class 2 requires petrol cars to meet at least Euro 5 (and diesel cars Euro 6)! Driving a Euro 4 petrol car along Hornsgatan (outside directly crossing an intersecting junction) incurs a fine',
      'Automatic cars are exempt from environmental zone rules',
      'After 19:00 any older car may drive freely through Klass 2',
    ],
    e: 'Remember the Miljözon Klass 2 thresholds: petrol ≥ Euro 5, diesel ≥ Euro 6 (2010 vehicles are typically Euro 4; verify any car\'s Euro class via Transportstyrelsen).',
  },
  q788: {
    p: 'Why does the real climate benefit of an electric or plug-in hybrid car depend heavily on the electricity mix (Elmix), and how does Sweden\'s grid perform?',
    o: [
      'No difference — all countries generate identical electricity',
      'Over 98% of Swedish grid electricity comes from ultra-low-carbon hydro, nuclear, and wind power, giving EVs in Sweden both zero tailpipe emissions and dramatically lower full-lifecycle greenhouse emissions than fossil-fuel cars',
      'Sweden\'s grid runs mainly on diesel generators',
      'EVs always emit more total carbon over their lifetime than petrol cars',
    ],
    e: 'Sweden\'s electricity mix (Vattenkraft hydro + Kärnkraft nuclear + Vindkraft wind) makes electric driving exceptionally effective at cutting lifecycle emissions.',
  },
  q789: {
    p: 'In Sweden\'s vehicle taxation system (Bonus-malus / Fordonsskatt), what primarily drives steep annual road tax (Malus) during the first three years on certain new petrol or diesel cars?',
    o: [
      'Whether the bodywork is painted red',
      'Official CO₂ emissions per kilometre (g/km) and fuel type — higher-CO₂ fossil cars pay significantly higher annual Malus road tax during their first three years to encourage low-emission and electric choices',
      'Higher top speed automatically doubles road tax',
      'Automatic cars always pay double the tax of manuals',
    ],
    e: 'Swedish Fordonsskatt scales heavily with official CO₂ output (g/km), penalising high-CO₂ fossil vehicles in years 1–3 via Malus.',
  },
  q790: {
    p: 'What are the typical legal penalties and licensing consequences when caught driving at the aggravated drink-driving threshold (Grovt rattfylleri: ≥ 1.0‰ blood / ≥ 0.50 mg/L breath)?',
    o: [
      'A 500 SEK on-the-spot fine and permission to drive home',
      'Typically a prison sentence (Fängelse, commonly 1 month or more, or strict probation/community service with heavy fines), plus licence revocation with a ban period (Spärrtid) around 24 months — early conditional return requires long-term alcohol-interlock (Alkolås) use and strict medical blood/urine testing',
      'Only a 7-day licence suspension',
      'No revocation if outside the 2-year probation period',
    ],
    e: 'Aggravated drink-driving (≥ 1.0‰, or lower if severely impaired and creating extreme hazard) is a serious crime carrying imprisonment and roughly 2 years of licence revocation.',
  },
  q791: {
    p: '[Scenario] At an evening barbecue, a friend drinks three 500 ml bottles of supermarket "Folköl" (3.5% ABV) and 1 hour later plans to drive home, claiming "supermarket beer isn\'t real alcohol like Systembolaget beer." Is driving safe and legal?',
    o: [
      'Safe — three 3.5% Folköl beers cannot exceed the 0.2‰ limit',
      'Extremely dangerous and very likely illegal! Three 500 ml 3.5% beers contain over 40 g of pure alcohol (~3–4 standard spirits measures), easily pushing blood alcohol to 0.5–0.8‰ — far above the 0.2‰ criminal limit!',
      'Eating barbecue meat prevents Folköl alcohol from entering the bloodstream',
      'Folköl counts legally as a soft drink, not alcohol',
    ],
    e: 'Swedish supermarket Folköl (2.8%–3.5%) contains plenty of real alcohol: 1.5 litres of 3.5% beer packs roughly four regular glasses of wine\'s worth of alcohol.',
  },
  q792: {
    p: 'After taking doctor-prescribed strong opioid painkillers (such as codeine / Kodein), you feel dizzy and sluggish. Stopped at a roadside check, your breath alcohol is 0.00, yet your pupils and coordination fail balance checks. How does Swedish law treat this?',
    o: [
      'Because a doctor prescribed the medicine, driving in any condition is 100% legal',
      'Even with a legitimate prescription, driving while clearly unfit or misusing controlled substances in a way that impairs safe driving can still result in prosecution for drug-driving / reckless driving (Drograttfylleri / Vårdslöshet i trafik) and licence revocation',
      'At most a polite verbal warning for next time',
      'Legal as long as you carry the hospital prescription in the glovebox',
    ],
    e: 'A doctor\'s prescription is never a free pass to drive while impaired: under Trafikförordningen 3 kap. 1 § and traffic criminal law, anyone unfit due to medication must stay off the road.',
  },
  q793: {
    p: '[Scenario] Newly licensed, you are driving two thrill-seeking friends on a winding 70 km/h forest road when a tuned sports car overtakes you. Your passengers tease you: "Floor it and catch them — show off this car\'s 0–100 time!" What is the right mindset?',
    o: [
      'Accept the dare and race the sports car through the bends',
      'Recognise group pressure (Grupptryck) and ego racing as major killers of young drivers! Laugh it off calmly, refuse to race, and remember your passengers\' lives rest on your steering wheel',
      'Speed briefly up to 100 km/h for two minutes to satisfy them',
      'Flash hazard lights to provoke the sports car ahead',
    ],
    e: 'A core theme of Sweden\'s mandatory Riskettan (Risk 1) course: resisting peer pressure and competitive racing (Kapplöpning) is vital to survival.',
  },
  q794: {
    p: 'Why is stopping at a rest area to drink a cup of coffee and immediately take a 15–20 minute "power nap" (Coffee Nap) far more effective against fatigue than drinking coffee and forcing yourself to keep driving non-stop?',
    o: [
      'Because coffee only absorbs into the bloodstream while lying down',
      'Caffeine takes roughly 15–20 minutes to reach the brain and block sleep receptors! A 15–20 minute light nap clears drowsiness adenosine just as the caffeine kicks in — without entering deep sleep inertia (Sömntröghet) — though severe fatigue still requires a proper night\'s sleep',
      'Napping for over 2 hours avoids waking up groggy better than 20 minutes',
      'Because rest-area rules cap stops at 20 minutes',
    ],
    e: 'Powernap science: 15–20 minutes avoids deep-sleep grogginess (30–60 min) while timing caffeine uptake perfectly. If utterly exhausted, find a hotel and sleep properly.',
  },
  q795: {
    p: 'What is "target fixation" (Blickfixering), and why must you avoid staring fixedly at a dramatic roadside crash or obstacle ahead?',
    o: [
      'Staring damages your retina',
      'Your hands tend to steer where your eyes lock ("Dit du tittar, dit styr du!") — staring at a crash wreck, roadside tree, or ditch subconsciously pulls your steering directly toward the very hazard you want to avoid!',
      'Traffic cameras fine drivers who stare at crashes',
      'Staring causes automatic cars to stall',
    ],
    e: 'Universal survival rule: keep your eyes focused on your safe escape path, never locked onto the obstacle you are trying to miss.',
  },
  q796: {
    p: '[Scenario] Driving home on a handsfree call with your phone mounted legally in a cradle, you pass your familiar local roundabout — and 3 minutes later realise with a shock you have zero memory of checking left, signalling, or what colour the traffic lights were! What caused this?',
    o: [
      'Your driving skill has reached autonomous autopilot perfection',
      'Classic cognitive distraction and inattentional blindness ("looked but failed to see")! Even with both hands on the wheel and eyes forward, intense mental effort spent on a phone call strips away hazard awareness — save complex discussions until parked safely',
      'There simply wasn\'t any other traffic in the roundabout',
      'Automatic gearshifts happen too quickly to remember',
    ],
    e: 'Handsfree calls still cause severe cognitive distraction (Kognitiv distraktion), leaving drivers looking at hazards without processing them.',
  },
  q797: {
    p: 'When does Sweden\'s 2-year probation period (Prövotid) begin, and if you pass an A (motorcycle) or C (lorry) test 1.5 years after getting your B licence, does your B probation extend?',
    o: [
      'Passing any new category restarts a fresh 2-year probation on your B licence',
      'The 2-year Prövotid runs once for 2 years starting from the date you first pass a driving test for a full driving licence (note: holding only an AM moped licence does not consume your B probation, so your first B/A1/A licence starts the single 2-year period)',
      'Probation begins for 2 years on the day you apply for Körkortstillstånd',
      'Every 10-year licence card renewal restarts a 2-year probation',
    ],
    e: 'Prövotid runs for 2 years from first qualifying for a non-AM full driving category (an earlier AM moped licence does not count toward it, whereas having held A1/A for ≥ 2 years already satisfies Prövotid).',
  },
  q798: {
    p: 'What truly defines a mature "defensive driving" style (Defensiv körning)?',
    o: [
      'Always driving at half everyone else\'s speed (e.g. 40 km/h on clear 90 km/h roads)',
      'Neither crawling needlessly to cause bottlenecks nor fighting aggressively for right of way — instead looking far ahead, assuming others may make mistakes (miss blind spots, jump red lights, forget indicators), maintaining generous buffers, and smoothly yielding priority when needed to prevent crashes',
      'Stopping for 5 seconds at every green traffic light',
      'Never checking mirrors and looking strictly straight ahead',
    ],
    e: 'Defensive driving (Defensiv körning) is NOT timid crawling (Feg körning) — unnecessarily crawling at 40 on an 80 km/h road provokes dangerous overtakes. True defensive driving is smooth, predictable, alert, and safety-buffered.',
  },
  q799: {
    p: '[Scenario] Two months after passing your automatic driving test, you misjudge lanes in an unfamiliar multi-lane roundabout and briefly cut across an angry driver\'s path. They blast their horn, roll down their window, yell abuse, and gesture aggressively. What is the safest response?',
    o: [
      'Wind down your window, gesture back, and brake-check them to argue',
      'Stay calm and refuse to engage! Make no eye-contact provocation, never brake-check or race, simply continue smoothly along a safe route (circle around if you need to correct your exit) and breathe calmly so road rage never escalates',
      'Accelerate after them and tailgate with high beams flashing',
      'Stop right in the middle of the roundabout to cry and phone someone',
    ],
    e: 'Against road rage (Vägvrede), non-escalation — no gestures back, no brake-checking, steady safe progress — is universally recommended by psychologists and police.',
  },
  q800: {
    p: 'Why are Villkor 78 automatic B licences increasingly popular in Sweden, and what legal rule must new automatic-licence holders never overlook afterwards?',
    o: [
      'Because automatic licences automatically upgrade to manual after one year',
      'Nearly all new battery electric and hybrid vehicles are automatic with no clutch pedal, allowing learners to focus purely on traffic anticipation and eco-driving — yet post-test you must NEVER borrow a friend\'s manual car "just for a few hundred metres", which is illegal Olovlig körning',
      'Automatic licences exempt drivers from the 2-year probation period',
      'Automatic cars never require winter tyres',
    ],
    e: 'Villkor 78 fits Sweden\'s electrified fleet well while allowing full focus on traffic scanning — just honour the legal boundary never to drive a manual car until passing a manual practical test.',
  },
  q801: {
    p: '[Scenario] Driving straight along a 50 km/h urban priority road (Huvudled), a delivery van approaches from a give-way side road on your right at 30 km/h clearly not slowing down (perhaps distracted on a phone). You have priority — what must you do?',
    o: [
      'Exercise your absolute priority-road right and crash into it so insurance pays',
      'Brake hard immediately and prepare to steer into any safe space (giving a short warning horn blast to alert the distracted driver) — preventing a real collision ALWAYS overrides having legal priority!',
      'Flash high beams to remind them to yield while keeping your foot on the gas',
      'Shift your automatic selector straight into P',
    ],
    e: 'Trafikförordningen Chapter 2 Section 1 in action: even with 100% legal right of way, you must take every feasible action to avoid colliding with someone making a mistake.',
  },
  q802: {
    p: 'Inside long road tunnels — especially single-lane two-way tunnels or multi-lane tunnels with solid lines — what rules apply regarding overtaking, lane changes, and reversing?',
    o: [
      'Tunnel lighting is great, so overtake freely at high speed',
      'Crossing solid lines or overtaking in single-lane two-way tunnels is strictly forbidden; even in multi-lane one-way tunnels keep steady lanes, avoid sudden lane changes, and never reverse, make U-turns, or stop unless forced by breakdown',
      'Overtaking along the left hard shoulder is permitted inside tunnels',
      'Electric cars may overtake against oncoming traffic inside tunnels',
    ],
    e: 'Inside tunnels, escape routes are narrow and any crash carries severe fire and smoke hazards — keep steady lane discipline and generous following gaps.',
  },
  q803: {
    p: 'Entering a district, you pass a white square sign labelled "Zon" containing the red-slashed "No Parking" sign (C35), with NO time plate underneath. Where and when is parking allowed inside this zone?',
    o: [
      'Free parking for 24 hours everywhere along kerbsides',
      'No parking (Förbud mot att parkera) applies 24/7 across all streets inside the zone unless a specific street or bay inside the zone displays an explicit "P" sign (brief active boarding/unloading — Stanna — remains permitted where safe)',
      'Parking is only banned Monday–Friday 08:00–18:00',
      'Stopping for even 5 seconds to pick up a passenger is completely banned',
    ],
    e: 'A zone no-parking sign (Områdesmärke för parkeringsförbud, E20) without a time plate applies 24/7 zone-wide until cancelled, except in bays explicitly signed "P".',
  },
  q804: {
    p: 'A police car pulls behind you flashing BOTH red and blue lights alternately (Rött och blått ljus samtidigt), instead of blue lights alone. What does this mean?',
    o: [
      'The police car is heading to refuel — ignore it',
      'Flashing red AND blue lights together (often paired with "STOPPA / STANNA" on the roof display) is a direct police command ordering YOU to pull over safely to the kerb and stop for inspection!',
      'It means speed up and move out of the area',
      'It warns of wild animals ahead',
    ],
    e: 'Swedish police signals: blue lights alone = emergency call, clear the way; alternating blue + red lights behind you = instruction to pull right and stop (stay seated with hands visible on the wheel).',
  },
  q805: {
    p: 'Even though vehicles designed below 40 km/h are barred from motorways, why must you still scan far ahead on a motorway instead of relaxing blindly on cruise control?',
    o: [
      'No need — slow vehicles can never appear on a motorway',
      'Slow maintenance vehicles, breakdowns, or mistakenly entered slow vehicles (A-traktor/cyclists) occasionally still appear in the right lane; scanning far ahead ensures smooth early lane changes or speed adjustments',
      'Sound your horn directly behind any slow vehicle to push it along',
      'Stop in the overtaking lane to watch it',
    ],
    e: 'A moving, far-reaching scan (Rörlig blick) catches unexpected hazards like breakdowns or maintenance trucks long before they become emergencies.',
  },
  q806: {
    p: '[Scenario] Driving out of a +15°C heated underground car park into −10°C winter air after snow, within 60 seconds your windscreen suddenly clouds over with opaque frost/condensation. Why did this happen, and what should you do?',
    o: [
      'Heated garages have air that is too dry',
      'Warm moist cabin air / residual moisture hit ice-cold glass in sub-zero air! Pull over safely at once (never drive blind for 2 km!), set climate to Max Defrost with A/C dehumidification on the windscreen, and resume only once every window is crystal clear',
      'Pour cold water over the outside of the glass immediately',
      'Keep driving blind for 2 km until the heater clears it',
    ],
    e: 'Sudden icing/fogging right after leaving a warm garage is common in winter — pull safely aside for one minute to demist completely rather than risking driving blind.',
  },
  q807: {
    p: 'After sliding on ice into a roadside snowbank and recovering back onto the road without hitting anyone, what must you check before resuming highway speed?',
    o: [
      'Nothing — drive straight back up to full speed right away',
      'Pull over safely first to inspect tyres, sidewalls, and inside the wheel rims/arches for packed snow and ice (which unbalance steering violently or foul brakes!), check beneath for fluid leaks, and verify lights and steering at low speed first',
      'Simply check the paintwork for scratches',
      'Immediately switch off the car\'s ESC system',
    ],
    e: 'Packed snow and ice trapped inside wheel rims causes violent steering vibration above 70 km/h and can damage brake hoses — always clear wheel arches and rims after hitting a snowbank.',
  },
  q808: {
    p: 'During humid autumn/winter weather around 0°C, when are bridges and flyovers especially prone not only to black ice but also to sudden frost formation (Rimfrost)?',
    o: [
      'At sunny midday around 13:00',
      'From late night until early morning before sunrise (00:00–08:00), because cold air flows both over and under an exposed bridge deck without warm ground soil underneath, causing damp air near rivers or straits to freeze directly onto the bridge tarmac',
      'Only when wind speeds exceed 20 m/s',
      'Bridges never freeze before ordinary roads because all bridges have electric heating wires',
    ],
    e: 'Bridges lack insulating soil warmth below the carriageway, making bridge decks the very first surfaces to ice or frost over.',
  },
  q809: {
    p: 'Driving on a motorway, the yellow Tyre Pressure Monitoring System warning light (TPMS, exclamation mark inside a flat tyre symbol) suddenly illuminates. What is the safest action?',
    o: [
      'Yellow lights can be ignored — drive another 300 km home first',
      'At least one tyre has low pressure or a slow puncture (risking a sudden blowout!). Ease down speed smoothly, pull into the next service area or petrol station safely to inspect all four tyres and check pressures, and repair/fit the spare before continuing at highway speed',
      'Brake violently to a halt in the fast lane',
      'Reset the TPMS alert in the infotainment menu and keep driving fast',
    ],
    e: 'Never reset TPMS without physically inspecting tyres and gauges — driving fast on an under-inflated tyre overheats the sidewall and triggers sudden blowouts.',
  },
  q810: {
    p: '[Scenario] You plan to borrow a camping trailer (registration Totalvikt 750 kg, unbraked). Your automatic car\'s registration reads: Tjänstevikt = 1,400 kg, Totalvikt = 1,950 kg. Loaded with furniture, the trailer\'s actual weight is 750 kg. Can you tow it on a motorway at 80 km/h?',
    o: [
      'Yes — any trailer ≤ 750 kg can always be towed at 80 km/h on motorways',
      'No — you cannot drive 80 km/h AND you are banned from the motorway! Half of your car\'s Tjänstevikt is 700 kg (1,400 ÷ 2). Since this unbraked trailer\'s actual/loaded weight (750 kg) exceeds half the car\'s Tjänstevikt (750 > 700), the legal top speed drops to 40 km/h — and combinations limited to 40 km/h are prohibited from motorways!',
      'Even completely empty (suppose 250 kg actual weight), it is permanently restricted to 40 km/h',
      'Category B always allows 100 km/h',
    ],
    e: 'Step-by-step calculation: 1,400 ÷ 2 = 700 kg. Loaded unbraked weight 750 kg > 700 kg → legal limit drops to 40 km/h → banned from motorways! (If completely empty at e.g. 250 kg ≤ 700 kg, the unbraked trailer may be towed at 80 km/h.)',
  },
  q811: {
    p: 'When driving a pure battery electric car (Elbil) daily, does aggressive hard acceleration and late heavy braking still harm the environment?',
    o: [
      'No — driving an EV aggressively produces zero environmental harm of any kind',
      'Yes! Hard acceleration and braking waste 20%–30% more electricity and greatly accelerate tyre rubber and brake wear — releasing microplastics and non-exhaust particulate matter (PM) into urban air and waterways. Eco-driving still matters in EVs!',
      'Aggressive braking in EVs creates zero tyre wear',
      'Driving faster in an EV uses less electricity',
    ],
    e: 'Non-exhaust particulates (tyre microplastics, brake dust, and road wear) remain significant even in zero-tailpipe EVs — smooth Eco-driving protects air and water alike.',
  },
  q812: {
    p: 'To help a petrol car\'s catalytic converter (Katalysator) reach operating cleaning temperature as fast as possible on a cold winter morning, what is the best practice?',
    o: [
      'Let the car idle stationary outside the garage for 8 minutes before driving',
      'Clear all glass/lights first, then start the engine and drive away smoothly right away in D without idling — gentle driving warms the engine and catalytic converter far faster than stationary idling',
      'Rev the cold engine in P straight to the 6,000 rpm redline',
      'Push the car 500 metres before starting the engine',
    ],
    e: 'At idle, exhaust flow is minimal and the catalyst takes far longer to reach ~300°C; clearing frost first and then driving smoothly minimizes cold-start toxic emissions.',
  },
  q813: {
    p: 'Even without taking alcohol, drugs, or drowsy medication, why must you avoid long-distance driving when suffering from severe flu, high fever (Feber), or intense migraine?',
    o: [
      'Traffic law only penalises alcohol; driving with fever has no legal consequence',
      'Fever, body pain, and malaise double reaction times, scatter attention, and impair judgement — falling directly under Trafikförordningen 3 kap. 1 §, which bans driving when unable to operate safely due to illness (Sjukdom)',
      'Fever causes the car\'s climate control to shut down',
      'Driving slowly at 70 km/h on a motorway makes it safe',
    ],
    e: 'Trafikförordningen Chapter 3 Section 1 lists four prohibited states on equal legal footing: illness (Sjukdom), extreme fatigue (Uttröttning), alcohol/drugs, or other impairments.',
  },
  q814: {
    p: '[Scenario] At 09:00 the morning after having several drinks the evening before, you feel unsure whether your blood alcohol concentration has fully cleared below 0.2‰, and you need to get to work 20 km away. What is the only responsible decision?',
    o: [
      'Drive anyway — sleeping overnight guarantees it has cleared',
      'Follow Sweden\'s zero-doubt rule ("Tvekar du – kör inte!"): if you have ANY doubt, leave the car parked and take a bus, train, bike, or taxi instead of gambling with lives and your licence',
      'Drink three strong black coffees and jog for 10 minutes before driving',
      'Take quiet back roads at 40 km/h to avoid police checks',
    ],
    e: 'Never guess "morning-after" alcohol clearance (Dagen efter) — nothing speeds up liver metabolism, so when in any doubt, take public transport.',
  },
  q815: {
    p: 'Which test-taking strategy is legally accurate for the official Trafikverket Category B computerised theory exam?',
    o: [
      'Never guess an uncertain question because wrong answers subtract 1 point',
      'There is NO penalty for wrong answers! Out of 70 questions (65 scored + 5 trial, 4 choices each), flag uncertain questions, review them before submitting within the 50 minutes, and be sure to answer ALL 70 questions with none left blank',
      'You only need 45 correct answers to pass',
      'Once you click an option you cannot go back to change it later',
    ],
    e: 'Exam mechanics: within the 50-minute window you can freely navigate back and modify flagged answers; wrong guesses carry zero penalty, and 52/65 scored questions passes.',
  },
  q816: {
    p: '[Scenario] In moderate rain on a 50 km/h urban two-way street, you prepare to stop at an unsignalised zebra crossing (sign B3) to let an elderly pedestrian cross. Checking your interior mirror, you see a taxi behind accelerating left as if trying to overtake you right at the crossing! How can you help prevent a crossing tragedy?',
    o: [
      'Accelerate past without letting the pedestrian cross so you won\'t be overtaken',
      'Tap the brake early to warn following traffic clearly and stop well short of the crossing (avoiding sudden panic stops), and if danger looms, sound a brief warning horn or signal carefully so the pedestrian notices the overtaking taxi rather than stepping blindly into its path',
      'Stop your car diagonally across both lanes to block the taxi',
      'Pull into the oncoming lane to block the taxi',
    ],
    e: 'High-level hazard awareness: never wave a pedestrian blindly across multi-lane or overtaking threats; brake smoothly early and stay ready to warn them if an impatient vehicle passes behind/beside you.',
  },
  q817: {
    p: 'On a rural road where the speed limit drops from 80 km/h to 50 km/h before a bend, at which exact point does the new 50 km/h legal limit take effect?',
    o: [
      'The moment the 50 sign becomes visible from afar',
      'Exactly as you cross the vertical plane of the 50 sign! Complete your deceleration smoothly BEFORE reaching the sign so you are at ≤ 50 km/h passing it (conversely, when a limit increases from 50 to 80, wait until you have passed the 80 sign before accelerating!)',
      'You get a 200-metre grace zone past the sign to keep driving 80 km/h',
      'Speed limits take effect only at the next intersection',
    ],
    e: 'Symmetric sign rule: decelerate BEFORE a lower-limit sign so you pass it at ≤ new limit; accelerate only AFTER passing a higher-limit sign.',
  },
  q818: {
    p: 'During heavy rain, a semi-trailer lorry ahead throws up blinding sheets of dense road spray (Vattendimma). Should you turn on high beams or back off?',
    o: [
      'Switch on high beams immediately to pierce the spray',
      'Never use high beams (they reflect back into your eyes)! Keep dipped headlights (Halvljus) on, ease off to drop at least 5+ seconds behind out of the heavy spray plume, and use the rear fog light only if visibility drops critically (switching it back off once clear)',
      'Switch to parking lights only and turn off wipers',
      'Drive 3 metres behind the lorry\'s tailgate to shelter in its slipstream',
    ],
    e: 'Behind a lorry in heavy spray, the simplest and most effective remedy is backing off a few seconds out of the spray zone so visibility opens up immediately.',
  },
  q819: {
    p: 'In a modern automatic car equipped with an Electronic Parking Brake (EPB, red "(P)" / "PARK" indicator), when you fasten your seat belt, close the driver\'s door, select D, and press the accelerator gently, what normally happens — and what catches drivers off guard?',
    o: [
      'The electric parking brake stays permanently locked until a tow truck arrives',
      'Most modern automatic cars feature Auto-release, smoothly disengaging the EPB as you press the gas — still verify the red (P) warning light turns off so you don\'t drag the brakes (if your driver door isn\'t shut firmly or your seat belt is unfastened, safety interlocks usually refuse auto-release!)',
      'You must shift into R first before EPB can disengage',
      'An electric parking brake has zero emergency braking effect if pulled while moving',
    ],
    e: 'Practical automatic tip: if the car refuses to release EPB automatically when you touch the accelerator, check whether the driver\'s door is slightly ajar or your seat belt is unbuckled.',
  },
  q820: {
    p: '[Scenario] Completing this Villkor 78 automatic B preparation: on your practical driving test or everyday trips, suppose roadworks force an unexpected diversion and you end up in the wrong lane approaching an unfamiliar multi-lane roundabout exit. What mindset best reflects Trafikverket\'s safety standard?',
    o: [
      'Cut violently across three solid lane lines at the last second to catch the sat-nav exit',
      'Stay calm and NEVER force an unsafe late lane change! Safety outweighs navigation a thousand times — simply continue cleanly along the permitted lane, exit safely, and use a roundabout or safe junction further ahead to turn back',
      'Stop dead in the middle of the roundabout to search Google Maps on your phone',
      'Close your eyes and follow the tail of the coach ahead',
    ],
    e: 'Golden Trafikverket examiner rule: taking a wrong turn safely costs zero faults — breaking traffic rules or cutting across lanes to chase the sat-nav fails the test! Drive calmly, predictably, and safely at all times.',
  },
};

